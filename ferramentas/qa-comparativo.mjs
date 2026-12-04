// Comparativo lado a lado, mesma câmera: visualizador original (site atual) x experiência nova.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'fs';
const ORIG = process.argv[2] || 'https://balthazarcapital-web.github.io/obra-dr-clovis-passeio/';
const NOVO = process.argv[3] || 'http://127.0.0.1:8811/';
const out = process.argv[4] || 'prints/comparativo';
mkdirSync(out, { recursive: true });
const C = [
  { nome: 'fachada', pos: [-8, 3.2, -5], tgt: [20, 8.2, -6.6], fov: 40, walk: false },
  { nome: 'recepcao', pos: [16, 3.13, -5.6], th: -0.35, fov: 68, walk: true },
  { nome: 'consultorio', pos: [30.4, 3.13, -4.85], th: 0.2, fov: 68, walk: true }
];
for (const c of C) if (c.walk) c.tgt = [c.pos[0] + Math.cos(c.th), c.pos[1] - 0.02, c.pos[2] + Math.sin(c.th)];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
async function abre(url) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e))); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__qaReady === true, null, { timeout: 180000 });
  await page.waitForTimeout(2000);
  return { page, errs };
}
const o = await abre(ORIG + '?v=' + Date.now());
await o.page.evaluate(() => { for (const id of ['btnRotulos', 'btnSemUI']) { const b = document.getElementById(id); if (b) b.click(); } });
for (const c of C) {
  if (c.walk) await o.page.evaluate(c => { window.__qaWalk('terreo'); window.__qaSetPos(...c.pos); window.__qaSetLook(-Math.PI / 2 - c.th, -0.02); }, c);
  else await o.page.evaluate(c => { window.__qaWalkStop(); window.__qaCam('obra', c.pos, c.tgt); }, c);
  await o.page.waitForTimeout(1500);
  await o.page.screenshot({ path: `${out}/${c.nome}-original.png` });
}
const n = await abre(NOVO + '?q=0');
for (const c of C) {
  await n.page.evaluate(c => window.__qaCam(c.pos, c.tgt, c.fov), c);
  await n.page.waitForTimeout(1500);
  await n.page.screenshot({ path: `${out}/${c.nome}-novo.png` });
}
console.log('erros original', o.errs, 'erros novo', n.errs);
await browser.close();
