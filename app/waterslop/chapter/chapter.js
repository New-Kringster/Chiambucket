import { sampleTimeline, stops, clamp, range, ledPulse } from "./timeline.js";
import { createGraph } from "./graph.js";
import { createScrollController, nextStop } from "./scroll-controller.js";
import { rotationInput } from "./interaction.js";
import { powerChips } from "./power-data.js";

// Wheel input over something that scrolls on its own, over an open dialog, or
// while the host page has locked scrolling stays native.
function nativeWheel(event) {
  const locked = (el) => getComputedStyle(el).overflowY === "hidden";
  if (locked(document.documentElement) || locked(document.body)) return true;
  for (let el = event.target; el instanceof Element; el = el.parentElement) {
    if (el === document.body || el === document.documentElement) break;
    if (el.matches("dialog[open], [aria-modal='true'], [data-native-scroll]"))
      return true;
    const { overflowY } = getComputedStyle(el);
    if (
      /auto|scroll|overlay/.test(overflowY) &&
      el.scrollHeight > el.clientHeight + 1 &&
      (event.deltaY < 0
        ? el.scrollTop > 0
        : el.scrollTop + el.clientHeight < el.scrollHeight - 1)
    )
      return true;
  }
  return false;
}

// Mounts the chapter into `root`, which must contain chapterMarkup().
// `assetBase` is the URL prefix for models and textures, ending in "/".
// `onCover(covered)` reports when the pinned stage fills the viewport, so a
// host can pause its own background rendering behind it.
// `ready` (Chiambucket) holds the 3D scene, and only that, until it resolves;
// `at` (Chiambucket) is the id of a stop to open on.
// Returns a function that removes every listener and releases the GPU.
/**
 * @param {HTMLElement} root
 * @param {{ assetBase: string, onCover?: (covered: boolean) => void, ready?: Promise<void>, at?: string }} options
 * @returns {() => void}
 */
export function mountChapter(root, { assetBase, onCover = () => {}, ready = Promise.resolve(), at = '' }) {
  const listening = new AbortController(),
    signal = listening.signal;
  const $ = (s) => root.querySelector(s),
    story = $("#story"),
    stage = $(".stage");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let scene,
    disposed = false,
    frame = 0,
    dirty = true,
    last = -1,
    active = -1,
    selectedRef = null,
    pinnedRef = null,
    graphRotation = { yaw: 0, pitch: 0, touched: false },
    modelRotation = { yaw: 0, pitch: 0 },
    lastTime = 0,
    autoTurn = 0,
    storyTop = 0,
    storyLength = 1,
    lastBlueprint = -1;

  // Cache the chapter's position; reading layout every frame would force reflow.
  function measure() {
    storyTop = story.getBoundingClientRect().top + scrollY;
    storyLength = Math.max(1, story.offsetHeight - innerHeight);
    dirty = true;
  }
  measure();
  const measurer = new ResizeObserver(measure);
  measurer.observe(document.body);
  measurer.observe(story);

  const graph = createGraph($("#comparison canvas"));
  rotationInput(
    $("#comparison canvas"),
    (value) => {
      graphRotation = value;
      dirty = true;
    },
    { yawDirection: -1, signal },
  );
  rotationInput(
    $("#model-interaction"),
    (value) => {
      modelRotation = value;
      dirty = true;
    },
    { signal },
  );
  const rawProgress = () => (scrollY - storyTop) / storyLength;
  const progress = () => clamp(rawProgress());
  const target = (p) => storyTop + p * storyLength;

  // Chiambucket: the page scrolls natively and the chapter's animation follows
  // the scroll position through a critically damped spring, so it speeds up
  // with the scroll, eases out after it, and stays smooth through a jerky wheel
  // or a fast fling. A jump (a contents link, the scrollbar) lands at once
  // rather than fast-forwarding through everything in between. Reduced motion
  // follows the scroll exactly.
  const FOLLOW = 11; // rad/s: higher follows the scroll more tightly
  const JUMP = 0.12; // a change in one frame larger than this lands at once
  let shown = null,
    shownVelocity = 0,
    followTarget = 0,
    followTime = 0;
  function follow(time) {
    const goal = progress();
    if (shown === null || motion.matches || Math.abs(goal - followTarget) > JUMP) {
      shown = goal;
      shownVelocity = 0;
    } else {
      const dt = clamp((time - followTime) / 1000, 0, 0.05),
        offset = shown - goal,
        decay = Math.exp(-FOLLOW * dt),
        k = (shownVelocity + FOLLOW * offset) * dt;
      shown = goal + (offset + k) * decay;
      shownVelocity = (shownVelocity - FOLLOW * k) * decay;
      if (Math.abs(shown - goal) < 0.00002 && Math.abs(shownVelocity) < 0.0005) {
        shown = goal;
        shownVelocity = 0;
      }
    }
    followTarget = goal;
    followTime = time;
    return shown;
  }
  const controller = createScrollController({
    read: rawProgress,
    write: (p) => window.scrollTo({ top: target(p), behavior: "instant" }),
    reduced: () => motion.matches,
    // The whole page scrolls smoothly, not only the chapter.
    bounds: () => [
      -storyTop / storyLength,
      (document.documentElement.scrollHeight - innerHeight - storyTop) /
        storyLength,
    ],
    tolerance: () => 1.5 / storyLength,
    wheelDelta: (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return null;
      if (nativeWheel(event)) return null;
      const pixels =
        event.deltaY *
        (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
      return pixels / storyLength;
    },
    onChange: (mode) => (stage.dataset.motion = mode),
    // Chiambucket: the wheel, touch and keys scroll the page natively; nothing
    // steps, plays on by itself or snaps. The controller only glides to a stop
    // for Next and the contents links, and any input takes over from that.
    wheelDelta: () => null,
    takeWheel: false,
    autoplay: false,
    snap: false,
  });
  function navigate(id, immediate = false) {
    const s = stops.find((s) => s.id === id);
    if (!s) return;
    controller.goTo(s.p, { immediate });
    dirty = true;
  }
  $("#next-frame").addEventListener(
    "click",
    () => {
      const next = nextStop(progress());
      if (next) {
        history.pushState(null, "", "#" + next.id);
        navigate(next.id);
      } else {
        controller.cancel();
        $("#reading").open = true;
        $("#reading").scrollIntoView({
          behavior: motion.matches ? "instant" : "smooth",
        });
      }
    },
    { signal },
  );
  function opacity(el, v) {
    el.style.opacity = v;
    el.style.visibility = v < 0.002 ? "hidden" : "visible";
    el.inert = v < 0.1;
  }
  const schematicUrl = (chip) =>
    new URL(assetBase + chip.schematic, document.baseURI).href;
  function selectChip(ref) {
    selectedRef = ref;
    dirty = true;
    stage.dataset.selectedChip = ref || "all";
    const chip = powerChips.find((c) => c.id === ref);
    $(".chip-detail").hidden = !chip;
    for (const b of root.querySelectorAll(".power-grid button"))
      b.setAttribute("aria-pressed", String(b.dataset.ref === ref));
    if (chip) {
      $("#chip-description").textContent = chip.description;
      $("#chip-schematic").src = schematicUrl(chip);
      $("#chip-schematic").alt = `KiCad schematic for ${chip.id}, ${chip.name}`;
      $("#schematic-link").href = schematicUrl(chip);
      $("#schematic-link").setAttribute(
        "aria-label",
        `Open ${chip.name} schematic at full size`,
      );
    }
  }
  for (const b of root.querySelectorAll(".power-grid button")) {
    b.addEventListener("pointerenter", () => selectChip(b.dataset.ref), {
      signal,
    });
    b.addEventListener("focus", () => selectChip(b.dataset.ref), { signal });
    b.addEventListener(
      "click",
      () => {
        pinnedRef = pinnedRef === b.dataset.ref ? null : b.dataset.ref;
        selectChip(pinnedRef);
      },
      { signal },
    );
  }
  $(".power-grid").addEventListener(
    "pointerleave",
    () => selectChip(pinnedRef),
    { signal },
  );
  $(".power-grid").addEventListener(
    "focusout",
    (e) => {
      if (!$(".power-grid").contains(e.relatedTarget)) selectChip(pinnedRef);
    },
    { signal },
  );
  for (const a of root.querySelectorAll('a[href^="#"]'))
    a.addEventListener(
      "click",
      (e) => {
        const id = a.hash.slice(1);
        if (stops.some((s) => s.id === id)) {
          e.preventDefault();
          history.pushState(null, "", "#" + id);
          navigate(id);
        } else if (id === "reading") $("#reading").open = true;
      },
      { signal },
    );

  // Chiambucket: the page has sections called power, camera and enclosure too.
  // An address with one of those names means the section, which the browser
  // scrolls to by itself; the chapter's own links still reach its stops.
  const onHash = (_, immediate = false) => {
    const id = location.hash.slice(1),
      there = id && document.getElementById(id);
    if (!there || root.contains(there)) navigate(id, immediate);
  };
  let covered = false;
  const onScroll = () => {
    dirty = true;
    const p = rawProgress();
    if (covered !== (p >= 0 && p <= 1)) onCover((covered = !covered));
  };
  window.addEventListener("popstate", onHash, { signal });
  window.addEventListener("hashchange", onHash, { signal });
  window.addEventListener("scroll", onScroll, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  motion.addEventListener("change", () => (dirty = true), { signal });

  // ── Chiambucket addition: the capture overlay (markup.js .capture) ──
  // The beats come from timeline.js; the lens position from the scene, so the
  // field of view and the iris open from the lens itself.
  const CAPTURE_COPY = [
    ["Mounted", "Pointed at the meter", "The adapter holds the reader about 4 cm from the meter face, close enough that the 160° lens fills the frame with the dial."],
    ["Through the lens", "What the camera sees", "The OV2640 sees the register in greyscale at 800 × 600. Inside the adapter it is dark until the LEDs pulse."],
    ["Capture", "One photo", "The LEDs light the meter for the exposure and the reader keeps one frame. That frame is all DrumNet gets."],
  ];
  let capturePhase = -1;
  function capture(b, lens) {
    const st = stage.style;
    st.setProperty("--cap", b.c.toFixed(4));
    for (const k of ["aim", "beam", "iris", "lit", "flash", "settle"])
      st.setProperty(`--cap-${k}`, b[k].toFixed(4));
    if (lens) {
      const host = $("#scene").getBoundingClientRect(),
        box = stage.getBoundingClientRect();
      st.setProperty("--lens-x", `${(host.left - box.left + lens.x).toFixed(1)}px`);
      st.setProperty("--lens-y", `${(host.top - box.top + lens.y).toFixed(1)}px`);
    }
    stage.dataset.capture = b.c > 0 ? (b.settle >= 1 ? "done" : "on") : "off";
    const phase = b.c <= 0 ? -1 : b.iris < 0.5 ? 0 : b.lit < 0.5 ? 1 : 2;
    if (phase !== capturePhase) {
      capturePhase = phase;
      if (phase >= 0) {
        const [eyebrow, title, body] = CAPTURE_COPY[phase];
        $("#capture-eyebrow").textContent = eyebrow;
        $("#capture-title").textContent = title;
        $("#capture-body").textContent = body;
      }
    }
    opacity($(".capture-copy"), b.aim * (1 - b.settle));
  }

  function update(time) {
    frame = requestAnimationFrame(update);
    if (document.hidden) {
      lastTime = time;
      return;
    }
    controller.tick(time);
    const p = follow(time),
      s = sampleTimeline(p),
      showGraph = s.focus > 0.1 && s.componentIndex === 0,
      showLights = s.focus > 0.1 && s.component.id === "leds";
    if (
      !dirty &&
      Math.abs(p - last) < 0.000001 &&
      !showGraph &&
      !(showLights && !motion.matches) &&
      !controller.active
    ) {
      lastTime = time;
      return;
    }
    dirty = false;
    last = p;
    if (active !== s.componentIndex) {
      active = s.componentIndex;
      pinnedRef = null;
      selectChip(null);
      const c = s.component;
      $("#component-eyebrow").textContent = c.eyebrow;
      $("#component-title").textContent = c.title;
      $("#component-body").textContent = c.body;
      $(".component-copy").dataset.part = c.id;
      $("#comparison").hidden = active !== 0;
      $("#power-inspector").hidden = c.id !== "power";
    }
    opacity($(".hero-copy"), s.hero);
    $(".hero-copy").style.transform =
      `translateX(${motion.matches ? 0 : (1 - range(s.p, 0, 0.048)) * -180 - range(s.p, 0.105, 0.14) * 80}px)`;
    opacity($(".chapter"), s.chapter);
    $(".chapter").style.transform =
      `translateY(${motion.matches ? 0 : (1 - range(s.p, 0, 0.045)) * -75}px)`;
    opacity($(".halo"), Math.max(s.hero, s.finish) * 0.7);
    opacity($(".blueprint"), s.blueprint);
    // Behind iOS Safari's floating toolbar the page shows the story's own
    // background, so it follows the blueprint colour too.
    if (s.blueprint !== lastBlueprint)
      story.style.setProperty(
        "--ws-blueprint",
        (lastBlueprint = s.blueprint).toFixed(3),
      );
    opacity($(".component-copy"), s.copy * s.focus);
    opacity($(".final-copy"), s.finish * (1 - s.capture.hold));
    const next = nextStop(p);
    $("#next-frame").setAttribute(
      "aria-label",
      next ? `Next: ${next.label}` : "Next: component notes",
    );
    $("#model-interaction").hidden = s.finish < 0.999 || s.capture.c > 0;
    if (showGraph) {
      if (!motion.matches && !graphRotation.touched)
        autoTurn += Math.min((time - lastTime) / 1000, 0.04) * 0.055;
      graph(autoTurn + graphRotation.yaw, graphRotation.pitch);
    }
    lastTime = time;
    const info = scene?.render(s, motion.matches, {
      selectedRef,
      rotation: modelRotation,
      ledIntensity: s.capture.flash > 0
        ? s.capture.flash
        : showLights
          ? ledPulse(time / 1000, motion.matches) * s.copy
          : 0,
    });
    capture(s.capture, info?.lens);
    stage.dataset.tour = String(s.focus > 0.1);
    stage.dataset.progress = p.toFixed(5);
    stage.dataset.component = s.component.id;
    stage.dataset.ready = String(Boolean(scene));
    stage.dataset.highlighted = info?.highlighted?.join(",") || "";
    stage.dataset.ledIntensity = (info?.ledIntensity || 0).toFixed(3);
  }

  // The controller does its own smoothing. A host's `scroll-behavior: smooth`
  // would turn each per-frame scroll into a native animation on engines that
  // ignore `behavior: "instant"`.
  const html = document.documentElement,
    hostScrollBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  // Text, navigation and scrolling run while the 3D scene loads.
  if (at) navigate(at, true);
  else onHash(null, true);
  onScroll();
  controller.start();
  frame = requestAnimationFrame(update);

  (async () => {
    try {
      await ready;
      if (disposed) return;
      const { createScene } = await import("./scene.js");
      const created = await createScene(
        $("#scene"),
        (text) => ($(".load-status").textContent = text),
        { assetBase },
      );
      if (disposed) {
        created.dispose();
        return;
      }
      scene = created;
      measure();
      created.complete.catch(console.error).then(() => {
        if (!disposed) $(".load-status").hidden = true;
      });
    } catch (e) {
      if (disposed) return;
      console.error(e);
      // Without the scene the page scrolls natively and shows the notes.
      cancelAnimationFrame(frame);
      controller.destroy();
      root.classList.add("no-webgl");
      measure();
      $(".load-status").textContent =
        "3D could not load. Component notes are available below.";
      $("#reading").open = true;
      opacity($(".hero-copy"), 1);
    }
  })();
  document.fonts?.ready.then(() => (dirty = true));

  return function destroy() {
    disposed = true;
    cancelAnimationFrame(frame);
    controller.destroy();
    measurer.disconnect();
    listening.abort();
    html.style.scrollBehavior = hostScrollBehavior;
    if (covered) onCover(false);
    scene?.dispose();
    scene = null;
  };
}
