// QA rápido do site de teste com interiores: desktop + Android emulado + sem WebGL
import { chromium, devices } from 'playwright-core';
const URL = process.argv[2] || 'http://127.0.0.1:8849/';
const SHOT = process.argv[3] || '/tmp/qa-int';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const perfis = { desktop: { viewport: { width: 1366, height: 768 } }, android: devices['Pixel 7'] };
const out = {};
for (const [nome, ctxOpt] of Object.entries(perfis)) {
  const ctx = await browser.newContext(ctxOpt); const page = await ctx.newPage();
  const erros = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push('pageerror ' + e.message));
  page.on('requestfailed', r => erros.push('reqfail ' + r.url()));
  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__qaReady === true, null, { timeout: 240000 });
  const r = { carga_s: (Date.now() - t0) / 1000, versao: await page.evaluate(() => window.__qaVersao), interiores: await page.evaluate(() => window.__qaInteriores()), paradas: [] };
  await page.evaluate(() => window.__qaEntrar());
  await page.waitForFunction(() => window.__qaEstado().modo === 'dentro', null, { timeout: 30000 });
  for (const q of [0.31, 0.64, 1.0]) {
    await page.evaluate((q) => { const m = document.documentElement.scrollHeight - innerHeight; window.scrollTo(0, m * q); }, q);
    await page.waitForFunction((q) => Math.abs(window.__qaEstado().progVis - q) < 0.004, q, { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2500);
    const e = await page.evaluate(() => ({ ...window.__qaEstado(), fps: window.__qaFps(), tier: window.__qaTier().tier }));
    await page.screenshot({ path: `${SHOT}-${nome}-${q}.jpg`, type: 'jpeg', quality: 70 });
    r.paradas.push({ q, nome: e.nome, cam: e.cam, fps: e.fps, tier: e.tier });
  }
  r.erros = erros; out[nome] = r; await ctx.close();
}
{ // sem WebGL: o aviso precisa aparecer
  const ctx = await browser.newContext({ viewport: { width: 1000, height: 700 } }); const page = await ctx.newPage();
  await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/i.test(t) ? null : g.call(this, t, ...a); }; });
  await page.goto(URL, { waitUntil: 'load' }); await page.waitForTimeout(3000);
  out.semWebGL = await page.evaluate(() => { const f = document.getElementById('falha'); const s = f && getComputedStyle(f); return { visivel: !!f && s.display !== 'none' && s.visibility !== 'hidden' && f.offsetHeight > 0, texto: f ? f.innerText.slice(0, 120) : null }; });
  await page.screenshot({ path: `${SHOT}-semwebgl.jpg`, type: 'jpeg', quality: 60 });
  await ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
