// QA do modo livre: troca tour/livre, WASD/joystick andam e colidem, seletor de pavimento, rampa SS2→SS1, 0 erros
import { chromium, devices } from 'playwright-core';
const URL = process.argv[2] || 'http://127.0.0.1:8849/';
const SHOT = process.argv[3] || '/tmp/qa-livre';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const perfis = { desktop: { viewport: { width: 1366, height: 768 } }, android: devices['Pixel 7'] };
const out = {};
const L = (page) => page.evaluate(() => window.__qaLivre());
for (const [nome, opt] of Object.entries(perfis)) {
  const ctx = await browser.newContext(opt); const page = await ctx.newPage();
  const erros = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push('pageerror ' + e.message));
  page.on('requestfailed', r => erros.push('reqfail ' + r.url()));
  await page.goto(URL, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.__qaReady === true, null, { timeout: 240000 });
  await page.evaluate(() => window.__qaEntrar());
  await page.waitForFunction(() => window.__qaEstado().modo === 'dentro', null, { timeout: 30000 });
  const r = { testes: {} };
  await page.click('#btnModo');
  await page.waitForFunction(() => window.__qaLivre().modo === 'livre', null, { timeout: 60000 });
  r.testes.entrou = await L(page);
  // andar: teclado (desktop) ou joystick arrastado (android)
  const segura = async (ms, yaw) => {
    if (yaw !== undefined) await page.evaluate((y) => window.__qaYaw(y), yaw);
    if (nome === 'desktop') { await page.keyboard.down('KeyW'); await page.waitForTimeout(ms); await page.keyboard.up('KeyW'); }
    else {
      const b = await page.locator('#joyBase').boundingBox();
      const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
      await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(cx, cy - b.height / 2, { steps: 4 });
      await page.waitForTimeout(ms); await page.mouse.up();
    }
    return L(page);
  };
  // 1) parede: recepção olhando para o oeste (vidro da fachada, x 14,44)
  await page.evaluate(() => window.__qaIrPara('recepcao'));
  r.testes.parede = await segura(5000, Math.PI / 2);
  // 2) móvel: da recepção para o norte, contra o balcão (frente em z −6,35)
  await page.evaluate(() => window.__qaIrPara('recepcao'));
  const a0 = await L(page);
  r.testes.balcao = await segura(5000, 0);
  r.testes.balcao.andou = +Math.hypot(r.testes.balcao.pos[0] - a0.pos[0], r.testes.balcao.pos[2] - a0.pos[2]).toFixed(2);
  // 3) seletor de pavimento (clique real nos botões)
  r.testes.pavs = {};
  for (const p of ['pav2', 'ss1', 'ss2', 'terreo']) {
    await page.click(`#livre [data-pav="${p}"]`); await page.waitForTimeout(900);
    const e = await L(page); r.testes.pavs[p] = { andar: e.andar, pes: e.pes, nome: e.nome };
    await page.screenshot({ path: `${SHOT}-${nome}-${p}.jpg`, type: 'jpeg', quality: 60 });
  }
  // 4) rampa interna SS2 → SS1 andando
  await page.evaluate(() => { window.__qaIrPara('garagem-ss2'); });
  await page.evaluate(() => { const c = window.__qaLivre(); return c; });
  await page.evaluate(() => window.__qaTeleporte && window.__qaTeleporte(14.0, -3.72, -14.75));
  r.testes.rampa = await segura(9000, -Math.PI / 2);
  // 6) lógica de movimento independente do FPS (passos de 1/30 s com o mesmo código do joystick)
  r.testes.passos = {};
  await page.evaluate(() => { window.__qaIrPara('recepcao'); window.__qaYaw(Math.PI / 2); });
  r.testes.passos.paredeOeste = await page.evaluate(() => window.__qaPassos(150, 1, 0));
  await page.evaluate(() => { window.__qaIrPara('recepcao'); window.__qaTeleporte(17.45, 1.48, -5.2); window.__qaYaw(0); });
  r.testes.passos.balcaoNorte = await page.evaluate(() => window.__qaPassos(150, 1, 0));
  await page.evaluate(() => { window.__qaIrPara('terreo-consult-indif-01'); window.__qaYaw(-Math.PI / 2); });
  r.testes.passos.macaC01 = await page.evaluate(() => window.__qaPassos(150, 1, 0));
  await page.evaluate(() => { window.__qaIrPara('garagem-ss2'); window.__qaTeleporte(14.0, -3.72, -14.75); window.__qaYaw(-Math.PI / 2); });
  r.testes.passos.rampaSS2paraSS1 = await page.evaluate(() => window.__qaPassos(600, 1, 0));
  await page.evaluate(() => { window.__qaIrPara('hall-vertical'); window.__qaYaw(Math.atan2(-(20.55 - 21.2), -(-2.25 + 4.66))); });
  r.testes.passos.escadaTerreo = await page.evaluate(() => window.__qaPassos(300, 1, 0));
  // 5) volta ao tour e à fachada
  await page.click('#btnModo'); await page.waitForTimeout(800);
  r.testes.voltouTour = await page.evaluate(() => window.__qaEstado().modo);
  await page.click('#btnModo'); await page.waitForTimeout(800);
  await page.click('#voltar'); await page.waitForTimeout(900);
  r.testes.voltouFachada = await page.evaluate(() => window.__qaEstado().modo);
  r.erros = erros; out[nome] = r; await ctx.close();
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
