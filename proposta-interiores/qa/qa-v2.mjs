// QA rápido da experiência v2: capa, maquete, entrada em zoom, tour por clique (Próximo/Anterior), saída, modo livre, 0 erros
import { chromium, devices } from 'playwright-core';
const URL = process.argv[2] || 'http://127.0.0.1:8849/';
const SHOT = process.argv[3] || '/tmp/qa-v2';
const SO = (process.argv[4] || 'desktop,android').split(',');
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const perfis = { desktop: { viewport: { width: 1366, height: 768 } }, android: devices['Pixel 7'] };
const out = {};
for (const nome of SO) {
  const ctx = await browser.newContext(perfis[nome]); const page = await ctx.newPage();
  const erros = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push('pageerror ' + e.message));
  page.on('requestfailed', r => erros.push('reqfail ' + r.url()));
  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__qaReady === true, null, { timeout: 240000 });
  const r = { carga_s: (Date.now() - t0) / 1000, versao: await page.evaluate(() => window.__qaVersao), passos: [] };
  const E = async (tag) => { const e = await page.evaluate(() => window.__qaEstado()); r.passos.push({ tag, modo: e.modo, andar: e.andar, no: e.no, nome: e.nome, cam: e.cam, corte: e.corte, fov: e.fov }); return e; };
  const shot = (t) => page.screenshot({ path: `${SHOT}-${nome}-${t}.jpg`, type: 'jpeg', quality: 65 });
  await page.waitForTimeout(1500); await shot('1capa'); await E('capa');
  await page.click('#btnExplorar'); await page.waitForFunction(() => window.__qaEstado().modo === 'maquete', null, { timeout: 20000 });
  await page.waitForTimeout(2500); await shot('2maquete'); await E('maquete');
  await page.click('[data-nivel="pav2"]'); await page.waitForTimeout(1500); await shot('2bmaquete-pav2'); await E('maquete-pav2');
  await page.click('[data-nivel="terreo"]'); await page.waitForTimeout(1500);
  await page.click('#btnEntrar'); await page.waitForTimeout(1800); await shot('3entrando'); await E('entrando');
  await page.waitForFunction(() => window.__qaEstado().modo === 'tour', null, { timeout: 60000 }); await page.waitForTimeout(1500); await shot('4no1'); await E('no1');
  for (let k = 2; k <= 4; k++) {
    await page.click('#btnProx'); await page.waitForTimeout(300); await E('movendo' + k);
    await page.waitForFunction(() => window.__qaEstado().modo === 'tour', null, { timeout: 90000 }); await page.waitForTimeout(2500); await shot('5no' + k); await E('no' + k);
  }
  await page.click('#btnAnt'); await page.waitForFunction(() => window.__qaEstado().modo === 'tour', null, { timeout: 90000 }); await E('anterior');
  await page.click('#btnMapa'); await page.waitForTimeout(600); await shot('6mapa'); await page.click('#btnMapa');
  await page.click('#btnLivre'); await page.waitForTimeout(800); const lv = await page.evaluate(() => window.__qaPassos(60, 1, 0)); r.livre = lv; await shot('7livre');
  await page.click('#btnLivreVoltar'); await page.waitForTimeout(800); await E('voltouTour');
  await page.click('#btnSair'); await page.waitForTimeout(1500); await shot('8saindo'); await page.waitForFunction(() => window.__qaEstado().modo === 'maquete', null, { timeout: 60000 }); await E('saiu');
  r.fps = await page.evaluate(() => window.__qaFps());
  r.erros = erros; out[nome] = r; await ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
