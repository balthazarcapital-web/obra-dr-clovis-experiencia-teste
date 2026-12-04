// QA v2-m5 (subsolos sinalizados + altura livre no modo livre; inclui v2-m4/m3/m2): tour pelos 4 pavimentos por clique (Próximo/Anterior + troca de pavimento), seletor no tour, modo livre no 2º pav., bytes transferidos, 0 erros
import { chromium, devices } from 'playwright-core';
const URL = process.argv[2] || 'http://127.0.0.1:8849/';
const SHOT = process.argv[3] || '/tmp/qa-m2';
const SO = (process.argv[4] || 'desktop,android').split(',');
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const perfis = { desktop: { viewport: { width: 1366, height: 768 } }, android: devices['Pixel 7'] };
const out = {};
for (const nome of SO) {
  const ctx = await browser.newContext(perfis[nome]); const page = await ctx.newPage();
  const erros = [], bytes = {};
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push('pageerror ' + e.message));
  page.on('requestfailed', r => erros.push('reqfail ' + r.url()));
  page.on('requestfinished', async (q) => { try { const z = await q.sizes(); const u = q.url().split('?')[0].split('/').slice(-2).join('/'); bytes[u] = z.responseBodySize + z.responseHeadersSize; } catch (_) {} });
  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__qaReady === true, null, { timeout: 240000 });
  const r = { carga_s: (Date.now() - t0) / 1000, versao: await page.evaluate(() => window.__qaVersao), passos: [] };
  r.bytesIniciais = { ...bytes };
  const E = async (tag) => { const e = await page.evaluate(() => window.__qaEstado()); r.passos.push({ tag, modo: e.modo, andar: e.tourAndar, no: e.no, nome: e.nome, cam: e.cam.map(v => +v.toFixed(2)), luzes: e.luzes }); return e; };
  const shot = (t) => page.screenshot({ path: `${SHOT}-${nome}-${t}.jpg`, type: 'jpeg', quality: 62 });
  const esperaTour = () => page.waitForFunction(() => window.__qaEstado().modo === 'tour', null, { timeout: 120000 });
  await page.waitForTimeout(1200); await shot('01capa');
  await page.click('#btnExplorar'); await page.waitForFunction(() => window.__qaEstado().modo === 'maquete', null, { timeout: 20000 });
  await page.waitForTimeout(2500); await shot('02maquete');
  await page.click('[data-nivel="pav2"]'); await page.waitForTimeout(6000); await shot('03maquete-pav2');
  await page.click('[data-nivel="terreo"]'); await page.waitForTimeout(1500);
  await page.click('#btnEntrar'); await esperaTour(); await page.waitForTimeout(1200); await E('t1'); await shot('10-terreo-1');
  // percorre tudo só com "Próximo"
  let n = 1;
  for (;;) {
    const dis = await page.evaluate(() => document.getElementById('btnProx').disabled); if (dis) break;
    await page.click('#btnProx'); await page.waitForTimeout(500); await esperaTour(); await page.waitForTimeout(1500);
    const e = await E('prox' + (++n)); await shot(`${10 + n}-${e.tourAndar}-${e.no + 1}`);
    if (n > 30) break;
  }
  r.totalNos = n;
  // anterior volta do primeiro do ss2 para o último do ss1
  await page.click('#btnAnt'); await esperaTour(); await page.waitForTimeout(800); await E('anterior');
  await page.click('#btnAnt'); await esperaTour(); await E('anterior2');
  await page.click('#btnAnt'); await esperaTour(); await E('anterior3-troca');
  // seletor de pavimento dentro do tour
  await page.click('[data-nivel="pav2"]'); await page.waitForTimeout(600); await esperaTour(); await E('seletor-pav2');
  await page.click('#btnMapa'); await page.waitForTimeout(700); await shot('60mapa-pav2'); await page.click('#btnMapa');
  // modo livre no 2º pavimento: anda para dentro do consultório até bater nos móveis
  await page.click('#btnLivre'); await page.waitForTimeout(800);
  r.livre = await page.evaluate(() => { window.__qaTeleporte(17.5, 5.16, -6.7); window.__qaYaw(Math.atan2(-(15.9 - 17.5), -(-8.9 + 6.7))); return window.__qaPassos(120, 1, 0); });
  await shot('70livre-pav2');
  // térreo: colisão com os móveis novos (anda 4 s em linha reta contra cada peça; tem de parar antes, fora do footprint + 0,2 m)
  r.colisaoTerreo = await page.evaluate(() => {
    const yawP = (px, pz, lx, lz) => Math.atan2(-(lx - px), -(lz - pz));
    const T = [['maca procedimentos', 27.2, -11.4, 26.2, -9.9, [25.875, 26.525, 8.975, 10.825]], ['maca ultrassom', 24.3, -11.3, 24.66, -9.45, [24.335, 24.985, 8.525, 10.375]],
      ['portas elevador', 21.45, -5.0, 21.45, -1.0, [20.70, 22.20, 1.70, 1.93]], ['ripado/patamar escada', 19.2, -5.2, 19.2, -2.0, [17.90, 20.54, 2.84, 4.345]],
      ['maca consultorio 02', 24.1, -14.5, 24.49, -16.04, [24.168, 24.818, 15.115, 16.965]], ['esteira ergometrico', 20.2, -11.6, 18.55, -9.45, [18.15, 18.95, 8.5, 10.4]]];
    return T.map(([nm, x, z, lx, lz, f]) => { window.__qaTeleporte(x, 1.48, z); window.__qaYaw(yawP(x, z, lx, lz)); const L = window.__qaPassos(120, 1, 0); const px = L.pos[0], pz = -L.pos[2];
      const dx = Math.max(f[0] - px, 0, px - f[1]), dz = Math.max(f[2] - pz, 0, pz - f[3]); return { nm, pos: [+px.toFixed(2), +pz.toFixed(2)], distPeca: +Math.hypot(dx, dz).toFixed(2), ok: Math.hypot(dx, dz) >= 0.2, andou: +Math.hypot(px - x, pz + z).toFixed(2), nome: L.nome }; });
  });
  await shot('72livre-terreo');
  // altura livre (sob o patamar da escada do térreo) e subsolos: escada sem passagem por baixo, portas do elevador
  r.alturaLivre = await page.evaluate(() => ({ soPatamarTerreo: window.__qaTetoBaixo(19.2, -3.6, 1.48), hallTerreo: window.__qaTetoBaixo(21.5, -6.0, 1.48), garagemSS1: window.__qaTetoBaixo(16.0, -8.6, -1.12) }));
  r.colisaoSubsolos = await page.evaluate(() => {
    const yawP = (px, pz, lx, lz) => Math.atan2(-(lx - px), -(lz - pz));
    const T = [['escada ss1 (sob o lance)', 19.2, -1.12, -5.6, 19.2, -1.0], ['portas elevador ss1', 21.45, -1.12, -5.6, 21.45, -1.0], ['escada ss2 (sob o lance)', 19.2, -3.72, -5.6, 19.2, -1.0], ['portas elevador ss2', 21.45, -3.72, -5.6, 21.45, -1.0]];
    return T.map(([nm, x, pes, z, lx, lz]) => { window.__qaTeleporte(x, pes, z); window.__qaYaw(yawP(x, z, lx, lz)); const L = window.__qaPassos(150, 1, 0); return { nm, pos: [+L.pos[0].toFixed(2), +(-L.pos[2]).toFixed(2)], pes: L.pes, andar: L.andar, nome: L.nome }; });
  });
  await shot('73livre-ss');
  // clique no piso (clique real no centro da tela olhando para baixo) e caminhada automática até um ponto
  r.cliquePiso = await page.evaluate(() => { window.__qaTeleporte(17.5, 5.16, -6.7); window.__qaYaw(Math.atan2(-(16.9 - 17.5), -(-7.6 + 6.7))); window.__qaPitch(-0.75); return true; });
  const vp = page.viewportSize(); await page.mouse.click(Math.round(vp.width / 2), Math.round(vp.height * 0.62)); await page.waitForTimeout(400);
  r.cliquePiso = await page.evaluate(() => window.__qaLivre());
  await page.waitForTimeout(2500); await shot('71clique-piso');
  r.andarAte = await page.evaluate(() => { window.__qaTeleporte(17.5, 5.16, -6.7); return window.__qaAndarAte(16.9, -7.4); });
  await page.click('#btnLivreVoltar'); await page.waitForTimeout(900); await E('voltouTour');
  await page.click('#btnSair'); await page.waitForFunction(() => window.__qaEstado().modo === 'maquete', null, { timeout: 60000 }); await E('saiu');
  r.fps = await page.evaluate(() => window.__qaFps());
  r.interiores = await page.evaluate(() => window.__qaEstado().interiores);
  r.bytesTotais = bytes; r.erros = erros; out[nome] = r; await ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
