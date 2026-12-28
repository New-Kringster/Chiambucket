// Run with Playwright against a running Next server or a deployed BASE_URL.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const sections = { 'project-june': '#Livestr', beadreader: '#together', pantry: '#try', 'scroll-ruler': '#try' };
const checks = {
  'project-june': async page => {
    const video = page.locator('.pj-frame video');
    await video.scrollIntoViewIfNeeded();
    await video.evaluate(v => { v.currentTime = 3; });
    await page.waitForFunction(() => document.querySelector('.pj-frame video').readyState >= 2);
    // phones play the phone copies of a clip (.m.mp4 or .m.av1.mp4)
    const plays = name => page.waitForFunction(n => {
      const v = document.querySelector('.pj-frame video');
      return new RegExp(n + '(\\.m(\\.av1)?)?\\.mp4$').test(v.currentSrc) && v.readyState >= 2;
    }, name);
    const angle = page.locator('.pj-angles button');
    await angle.first().click();
    await plays('rover-left-day');
    assert.equal(await video.evaluate(v => v.paused), true);
    assert.ok(Math.abs(await video.evaluate(v => v.currentTime) - 3) < .1);
    await video.evaluate(v => v.play());
    await angle.last().click();
    await plays('rover-right-day');
    await page.waitForFunction(() => {
      const v = document.querySelector('.pj-frame video');
      return v.currentTime >= 3 && !v.paused;
    });
    await page.locator('.pj-run button').last().click();
    await plays('rover-right-night');
    await page.locator('.pj-cl summary').first().click();
    assert.equal(await page.locator('.pj-cl dd').first().innerText(), '3 km/h');
    await page.locator('.pj-cl summary').last().click();
    await page.locator('.pj-path button').first().click();
    assert.match(await page.locator('.pj-cl details p').innerText(), /Bluetooth/);
  },
  beadreader: async page => {
    for (const id of ['together', 'gate']) {
      const image = page.locator('#' + id + ' img');
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(img => img.decode());
    }
    assert.equal(await page.locator('#gate dt').count(), 3);
    assert.equal(await page.locator('#together button, #gate button').count(), 0);
  },
  pantry: async page => {
    const product = page.locator('.pxs-item').first();
    await product.click();
    await page.locator('.pxs-picker button').first().click();
    await page.locator('.pxs-cta.is-green').click();
    assert.equal(await page.locator('.pxs-card').count(), 5);
    await product.click();
    await page.locator('.pxs-sheet.is-detail').waitFor();
    assert.equal(await page.locator('.pxs-days.is-detail').innerText(), '8 Days');
    const reset = page.locator('.pxs-reset');
    await reset.click();
    await product.click();
    await reset.click();
    // Wait beyond the simulated scanner flash, which may finish after reset.
    await page.waitForTimeout(950);
    assert.equal(await page.locator('.pxs-card').count(), 4);
  },
  'scroll-ruler': async page => {
    const wheel = page.locator('.srx-puck');
    await page.locator('.srx').scrollIntoViewIfNeeded();
    const track = await page.locator('.srx-track').boundingBox();
    const rect = await wheel.boundingBox();
    const x = rect.x + rect.width / 2, y = rect.y + rect.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + track.width * 2/3, y, { steps: 10 });
    await page.mouse.up();
    assert.match(await page.locator('.srx-live').innerText(), /49 steps/);
    await page.locator('.srx-btn').click();
    await wheel.press('ArrowRight');
    assert.match(await page.locator('.srx-live').innerText(), /0\.2 centimetres/);
    await page.locator('.srx-reset').click();
    assert.match(await page.locator('.srx-live').innerText(), /Calibrating: 0 steps/);
  },
};

test('project articles', async t => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  for (const width of [390, 1360]) {
    for (const [route, check] of Object.entries(checks)) {
      await t.test(`${route} at ${width}px`, async t => {
        const page = await browser.newPage({ viewport: { width, height: 880 }, reducedMotion: 'reduce' });
        t.after(() => page.close());
        page.setDefaultTimeout(12000);
        const hash = sections[route];
        await page.goto(new URL('/' + route + hash, process.env.BASE_URL || 'http://localhost:3000').href,
          { waitUntil: 'domcontentloaded', timeout: 30000 });
        // Direct links should survive layout changes as earlier images load.
        await page.locator(hash + '.is-visible').waitFor();
        await page.evaluate(() => document.fonts.ready);
        const jump = page.locator('.project-cover .pc-jump');
        assert.equal(await jump.getAttribute('href'), hash);
        // Check the original deep link, then follow the same link from the cover.
        const headingInView = hash => {
          const top = document.querySelector(hash + ' h2').getBoundingClientRect().top;
          return top >= 50 && top < 220;
        };
        await page.waitForFunction(headingInView, hash);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        // the cover's pictures wait until it is on screen when a link lands further down
        const images = page.locator('.pc-visual img');
        assert.ok(await images.count() > 0);
        await images.evaluateAll(images => Promise.all(images.map(image => image.decode())));
        assert.ok(await page.locator('.project-cover h1').evaluate(el => el.scrollWidth <= el.clientWidth));
        await jump.click();
        await page.waitForFunction(headingInView, hash);
        await check(page);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      });
    }
  }
});
