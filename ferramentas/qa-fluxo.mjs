// Teste do fluxo completo: capa -> toque na porta -> rolagem (frente/volta) -> voltar à fachada. Desktop e Android emulado.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'fs';
const base = process.argv[2] || 'http://127.0.0.1:8811/';
const out = process.argv[3] || 'prints/fluxo';
const perfis = (process.argv[4] || 'desk,cel').split(',');
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const VP = {
  desk: { viewport: { width: 1280, height: 800 } },
  cel: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' },
  webview: { viewport: { width: 393, height: 851 }, deviceScaleFactor: 2.75, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 13; SM-A536E Build/TP1A.220624.014; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 WhatsApp/2.24' },
  celrm: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, reducedMotion: 'reduce', userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' },
  semgl: { viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true }
};
const rel = {};
for (const k of perfis) {
  const ctx = await browser.newContext(VP[k]);
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push('pageerror ' + e)); page.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  if (k === 'semgl') await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = function () { return null; }; });
  const t0 = Date.now();
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__qaReady || window.__qaFalha, null, { timeout: 180000 });
  const r = { carga_ms: Date.now() - t0, falha: await page.evaluate(() => window.__qaFalha || null) };
  if (k === 'semgl') { await page.screenshot({ path: `${out}/${k}-aviso.png` }); r.aviso = await page.evaluate(() => document.getElementById('falha').innerText.slice(0, 200)); rel[k] = { ...r, errs }; await ctx.close(); continue; }
  await page.waitForTimeout(2500);
  r.tier = await page.evaluate(() => window.__qaTier());
  await page.screenshot({ path: `${out}/${k}-1-capa.png` });
  const e0 = await page.evaluate(() => window.__qaEstado());
  r.porta = e0.porta;
  // toque/clique real no ponto de luz
  if (VP[k].hasTouch) await page.touchscreen.tap(e0.porta.x, e0.porta.y); else await page.mouse.click(e0.porta.x, e0.porta.y);
  await page.waitForTimeout(600);
  r.meio = await page.evaluate(() => window.__qaEstado());
  await page.screenshot({ path: `${out}/${k}-2-aproximando.png` });
  await page.waitForFunction(() => window.__qaEstado().modo === 'dentro', null, { timeout: 8000 });
  await page.waitForTimeout(400);
  r.chegada = await page.evaluate(() => window.__qaEstado());
  await page.screenshot({ path: `${out}/${k}-3-porta.png` });
  // rolagem real (roda do mouse ou gesto de toque) para frente e para trás
  const cdp = await ctx.newCDPSession(page);
  async function rolar(dy) {
    if (VP[k].hasTouch) {
      // arrasto real com o dedo (eventos de toque do navegador), em passos de 25 px
      const passos = Math.ceil(Math.abs(dy) / 25), y0 = dy > 0 ? 750 : 150;
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 200, y: y0 }] });
      for (let i = 1; i <= passos; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 200, y: y0 - Math.sign(dy) * i * 25 }] }); await page.waitForTimeout(16); }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
    else { for (let i = 0; i < Math.abs(dy) / 100; i++) { await page.mouse.wheel(0, Math.sign(dy) * 100); await page.waitForTimeout(16); } }
    await page.waitForTimeout(2500);
    return page.evaluate(() => window.__qaEstado());
  }
  r.frente1 = await rolar(600);
  r.frente2 = await rolar(600);
  r.tras = await rolar(-500);
  // posições de repouso exatas (rolagem programada) para os prints
  const H = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  r.repousos = [];
  for (const [i, q] of [[1, 0.29], [2, 0.62], [3, 0.98]]) {
    await page.evaluate(y => window.scrollTo(0, y), Math.round(H * q));
    await page.waitForTimeout(5000);
    const st = await page.evaluate(() => window.__qaEstado());
    r.repousos.push({ q, nome: st.nome, cam: st.cam });
    await page.screenshot({ path: `${out}/${k}-4-repouso${i}.png` });
  }
  r.fps = await page.evaluate(() => new Promise(res => setTimeout(() => res(window.__qaFps()), 2200)));
  r.tierFim = await page.evaluate(() => window.__qaTier());
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(2600);
  r.inicio = await page.evaluate(() => window.__qaEstado());
  // voltar à fachada pelo botão
  await page.evaluate(y => window.scrollTo(0, y), Math.round(H * 0.6)); await page.waitForTimeout(2200);
  const bb = await page.locator('#voltar').boundingBox();
  if (VP[k].hasTouch) await page.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); else await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
  await page.waitForTimeout(1600);
  r.voltou = await page.evaluate(() => ({ ...window.__qaEstado(), scrollY: window.scrollY }));
  await page.screenshot({ path: `${out}/${k}-5-voltou.png` });
  r.errs = errs;
  rel[k] = r;
  console.log(k, JSON.stringify(r));
  await ctx.close();
}
writeFileSync(`${out}/relatorio.json`, JSON.stringify(rel, null, 1));
await browser.close();
