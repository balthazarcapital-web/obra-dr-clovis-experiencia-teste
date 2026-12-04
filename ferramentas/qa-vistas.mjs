// Capturas de câmeras específicas: node qa-vistas.mjs <url> <saida> <perfil> '[["nome",x,y,z,tx,ty,tz,fov],...]'
import { chromium } from 'playwright-core';
import { mkdirSync } from 'fs';
const [base, out, perfil, json] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const VP = { desk: { viewport: { width: 1280, height: 800 } }, cel: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' } };
const ctx = await browser.newContext(VP[perfil]);
const page = await ctx.newPage();
const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto(base, { waitUntil: 'load' });
await page.waitForFunction(() => window.__qaReady, null, { timeout: 180000 });
await page.waitForTimeout(1500);
for (const [nome, ...v] of JSON.parse(json)) {
  await page.evaluate(v => window.__qaCam(v.slice(0, 3), v.slice(3, 6), v[6]), v);
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${nome}.png` });
}
console.log('erros', errs);
await browser.close();
