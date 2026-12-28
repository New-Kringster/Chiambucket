/* Resolves when `el` comes within `screens` screens of the viewport, above or below. */
export function whenNear(el: Element, screens: number): Promise<void> {
  return new Promise((go) => {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      go();
    }, { rootMargin: `${Math.round(screens * 100)}% 0px` });
    io.observe(el);
  });
}
