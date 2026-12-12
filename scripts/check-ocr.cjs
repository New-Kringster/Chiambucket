// Run with Playwright against a running Next server or a deployed BASE_URL.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

test('OCR Reader article', async t => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  for (const width of [390, 1440]) {
    await t.test(`${width}px`, async t => {
      const page = await browser.newPage({
        viewport: { width, height: 844 },
        reducedMotion: width === 390 ? 'reduce' : 'no-preference',
      });
      t.after(() => page.close());
      await page.addInitScript(() => sessionStorage.setItem('ws-intro-seen', '1'));
      await page.goto(new URL('/waterslop', process.env.BASE_URL || 'http://localhost:3000').href,
        { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.documentElement.style.getPropertyValue('--ws-nav'));
      const digits = page.locator('.ws-drums button');
      assert.equal(await digits.count(), 6);
      const selected = page.locator('.ws-drums [aria-pressed=true]');
      assert.equal(await selected.locator('small').innerText(), '71.46%');
      const crop = page.locator('.ws-capture rect').last();
      const before = await crop.getAttribute('x');
      await digits.last().click();
      assert.equal(await selected.locator('span').innerText(), '7');
      assert.notEqual(await crop.getAttribute('x'), before);
      await digits.first().press('Enter');
      assert.equal(await selected.locator('span').innerText(), '0');

      assert.equal(await page.locator('.ws-contents a').count(), 12);
      const invalid = await page.locator('.ws-contents a, .ws-op-contents a, #ws-index a')
        .evaluateAll(links => links.filter(a => !a.hash || document.querySelectorAll(a.hash).length !== 1)
          .map(a => a.href));
      assert.deepEqual(invalid, []);
      await page.locator('.ws-contents a[href="#metersim"]').click();
      await page.locator('.ws-skip.on button').first().click({ position: { x: 63, y: 22 } }); // clear Next’s dev badge
      assert.equal(await page.locator('#ws-index [aria-current]').getAttribute('href'), '#metersim');
      await page.locator('#ws-index a[href="#conclusion"]').click();
      assert.equal(await page.locator('#ws-index').isVisible(), false);
      await page.waitForFunction(() => Math.abs(document.querySelector('#conclusion').getBoundingClientRect().top) < 5);
      await page.locator('#conclusion img').evaluate(img => img.decode());
      assert.ok(await page.locator('#conclusion .ws-op-title').evaluate(el =>
        el.getBoundingClientRect().bottom < innerHeight && el.getBoundingClientRect().top > 0));
      assert.equal(await page.locator('#cc-all .ws-score strong').innerText(), '808 of 1,440 readings correct');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    });
  }
});
