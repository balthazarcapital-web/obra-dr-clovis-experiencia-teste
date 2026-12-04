import { chromium } from 'playwright-core';
import { mkdirSync } from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8811/';
const out = process.argv[3] || 'prints/rascunho';
const tarefa = process.argv[4] || 'capa';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const VP = { desk: { viewport: { width: 1440, height: 900 } }, cel: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' } };
for (const k of (process.argv[5] || 'desk,cel').split(',')) {
  const ctx = await browser.newContext(VP[k]);
  const page = await ctx.newPage();
  if (process.env.CAPA) await page.addInitScript(c => { window.__qaCapa = JSON.parse(c); }, process.env.CAPA);
  const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  await page.goto(base + '?q=' + (k === 'desk' ? 2 : 2), { waitUntil: 'load' });
  await page.waitForFunction(() => window.__qaReady || window.__qaFalha, null, { timeout: 180000 });
  await page.waitForTimeout(1500);
  if (tarefa === 'capa') {
    await page.screenshot({ path: `${out}/capa-${k}.png` });
    console.log(k, JSON.stringify(await page.evaluate(() => window.__qaEstado())), errs);
  } else if (tarefa === 'olhar') {
    const pts = JSON.parse(process.argv[6]);
    for (const [nome, x, z] of pts) for (let a = 0; a < 8; a++) {
      const th = a * Math.PI / 4;
      await page.evaluate(([x, z, th]) => window.__qaCam([x, 3.13, z], [x + Math.cos(th), 3.11, z + Math.sin(th)], 62), [x, z, th]);
      await page.waitForTimeout(150);
      await page.screenshot({ path: `${out}/${nome}-${k}-${a}.png` });
    }
    console.log(k, errs);
  }
  await ctx.close();
}
await browser.close();
