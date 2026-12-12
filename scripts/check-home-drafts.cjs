// Run with Playwright and Chromium against this branch's preview or dev server.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.env.BASE_URL || 'http://localhost:3000';

test('homepage concepts', async t => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, args: ['--enable-unsafe-swiftshader'] });
  t.after(() => browser.close());
  for (const width of [390, 1440]) {
    for (const name of ['ridge', 'assembly', 'tuner']) {
      await t.test(name + ' ' + width, async t => {
        const page = await browser.newPage({ viewport: { width, height: 880 }, reducedMotion: 'reduce', hasTouch: width < 500 });
        t.after(() => page.close());
        page.setDefaultTimeout(16000);
        await page.goto(base + '/?draft=' + name, { waitUntil: 'domcontentloaded' });
        await page.locator('.draft h1').waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('.draft h1').count(), 1);
        assert.ok(await page.locator('.draft').evaluate(el => el.scrollWidth <= innerWidth));
        if (name === 'ridge') {
          await page.locator('.stills button').nth(1).click();
          await page.locator('.view-1 img').evaluate(img => img.decode());
          await page.locator('.film button').click();
          await page.waitForFunction(() => document.querySelector('.film video')?.currentTime > 0);
        } else if (name === 'assembly') {
          await page.locator('.track button').first().click();
          assert.equal(await page.locator('.track input').inputValue(), '0');
          await page.locator('.cad').press('ArrowRight');
          assert.equal(await page.locator('.cad').getAttribute('aria-valuenow'), '15');
          await page.locator('.home-view').click();
          assert.equal(await page.locator('.track input').inputValue(), '87');
          assert.equal(await page.locator('.cad').getAttribute('aria-valuenow'), '0');
        } else {
          const dial = page.locator('.graduations .dial');
          if (width < 500) await dial.tap();
          else await dial.click();
          assert.equal(await page.locator('.transport a').getAttribute('href'), '/project-june');
          await dial.press('ArrowRight');
          assert.equal(await page.locator('.transport a').getAttribute('href'), '/waterslop');
          await page.locator('.transport button').last().click();
          await page.waitForFunction(() => document.querySelector('.lcd video')?.currentTime > 0);
          await page.locator('.transport button').first().click();
          assert.equal(await page.locator('.lcd video').count(), 0);
        }
        await page.locator('.draft-nav a[href="#projects"]').click();
        const entries = page.locator('.index-list .entry');
        const count = await entries.count();
        await page.locator('.folio-heading button').last().click();
        assert.ok((await entries.count()) > 0 && (await entries.count()) < count);
        await page.locator('.folio-heading button').first().click();
        assert.equal(await entries.count(), count);
      });
    }
  }
});
