const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.resolve(__dirname, '../dist/soft-artel/browser');
const base = 'https://app.test/';
const types = {
  js: 'application/javascript',
  css: 'text/css',
  html: 'text/html',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  json: 'application/json',
  png: 'image/png',
  jpg: 'image/jpeg',
  woff2: 'font/woff2',
};

async function check(p) {
  const errors = [];
  p.setDefaultTimeout(10000);
  p.on('pageerror', (err) => errors.push(err.message));
  // Route all requests in memory, including the SPA fallback. No external API required.
  await p.route('**/*', async (r) => {
    const u = new URL(r.request().url());
    if (u.href.startsWith(base)) {
      let file = path.resolve(root, u.pathname.slice(new URL(base).pathname.length) || 'index.html');
      if (!file.startsWith(root + path.sep)) return r.abort();
      if (!fs.existsSync(file) && !path.extname(file)) file = path.join(root, 'index.html');
      if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
        errors.push(u.pathname);
        return r.abort();
      }
      return r.fulfill({
        path: file,
        contentType: types[path.extname(file).slice(1)] || 'application/octet-stream',
      });
    }
    return r.fulfill({ status: 404, body: '' });
  });
  await p.goto(base);
  const q = (selector) => p.locator(selector);
  await q('.expansion-panel app-task').first().waitFor();
  const tasks = q('.expansion-panel app-task'),
    selects = q('mat-select');
  assert.equal(await tasks.count(), 10);
  await selects.first().click();
  await p.getByRole('option', { name: 'figma' }).click();
  await p.waitForTimeout(400);
  assert.equal(await tasks.count(), 8);
  await selects.last().click();
  await p.getByRole('option', { name: 'Дизайн' }).click();
  await p.waitForTimeout(300);
  assert.ok((await tasks.count()) <= 1);
  await selects.last().click();
  await p.getByRole('option', { name: 'Все задачи' }).click();
  await selects.first().click();
  await p.getByRole('option', { name: 'Все продукты' }).click();
  await p.waitForTimeout(400);
  assert.equal(await tasks.count(), 10);
  await q('.expansion-panel__header').click();
  await tasks.first().waitFor({ state: "hidden" });
  await q('.expansion-panel__header').click();
  await tasks.first().waitFor({ state: "visible" });
  assert.equal(await q('.in-work app-task').count(), 1);
  assert.equal(await q('.in-pause app-task').count(), 7);
  await p.setViewportSize({ width: 375, height: 790 });
  await p.waitForTimeout(350);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 375);
  assert.deepEqual(errors, []);
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  try {
    const page = await browser.newPage({
      viewport: { width: 1360, height: 910 },
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    await check(page);
    console.log('Production smoke test passed');
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
