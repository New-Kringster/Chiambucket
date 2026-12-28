// With Playwright and Chromium installed, run against a local Next server:
// node --test scripts/check-homelab.cjs  (set BASE_URL for a different port)
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

test('homelab tour', async t => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  t.after(() => browser.close());
  for (const width of [390, 1440]) {
    await t.test(`${width}px`, async () => {
      const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
      await page.route('**/api/homelab-status', route =>
        route.fulfill({ json: { services: { 'photos.chiambucket.com': 'up' } } }));
      await page.goto(new URL('/homelab', process.env.BASE_URL || 'http://localhost:3000').href);

      for (const part of await page.locator('.hx-part').all()) {
        await part.click();
        // a click made before the page's scripts have started is repeated once they have
        await page.locator('.hx-machine h3').getByText(await part.textContent(), { exact: true }).waitFor();
      }
      await page.locator('#machines').getByRole('button', { name: 'Razer Blade 15', exact: true }).click();
      assert.equal(await page.locator('.hx-machine a').getAttribute('href'), '/waterslop#drumnet');

      assert.equal(await page.getByText(/Daily checks|My approval/).count(), 0);
      for (const [name, count] of [['unifi.jpg', 2], ['shebang.svg', 1]]) {
        const marks = page.locator(`img[src="/images/homelab/${name}"]`);
        assert.equal(await marks.count(), count);
        for (const mark of await marks.all()) {
          await mark.scrollIntoViewIfNeeded(); // they load when they are near
          await mark.evaluate(img => img.decode());
        }
      }
      await page.locator('.hx-sys').first().click();
      assert.match(await page.locator('.hx-net-card').innerText(), /NewMain/);

      const services = page.locator('.hx-tile');
      const total = await services.count();
      await page.getByRole('button', { name: 'Files', exact: true }).click();
      assert.ok(await services.count() < total);
      await services.filter({ hasText: 'Lychee' }).click();
      await page.locator('.hx-modal .hx-up').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('.hx-modal').waitFor({ state: 'hidden' });
      await page.getByRole('button', { name: 'All', exact: true }).click();
      assert.equal(await services.count(), total);
      assert.equal(await page.locator('.hx-tubs-p strong').textContent(),
        'Hand your agent an idea, and it returns with a link ready to share with the world.');
      assert.match(await page.locator('.hx-tubs-p').last().textContent(), /support the project by contributing ❤️$/);
      assert.match(await page.locator('.hx-tubs-status').textContent(), /still in development. An early preview will be available soon/);
      const source = page.locator('#tubs').getByRole('link', { name: 'View on GitHub' });
      assert.ok(await source.isDisabled());
      assert.equal(await source.getAttribute('href'), null);
      assert.equal(await source.evaluate(el => el.tabIndex), -1);
      assert.equal(await source.evaluate(el => getComputedStyle(el).color), 'rgb(133, 133, 133)');
      const before = page.url();
      await source.click({ force: true });
      assert.equal(page.url(), before);
      const sea = page.locator('.hx-sea');
      await sea.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('.hx-sea canvas').width > 300);
      await page.locator('.hx-sea:disabled').waitFor();
      const frame = () => sea.locator('canvas').evaluate(canvas => canvas.toDataURL());
      const still = await frame();
      await page.waitForTimeout(250);
      assert.ok(still === await frame(), 'reduced motion keeps the aquarium still');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await sea.click({ position: { x: 155, y: 120 } });
      await page.waitForTimeout(250);
      assert.ok(still !== await frame(), 'the aquarium resumes when motion is enabled');
      await page.close();
    });
  }
});
