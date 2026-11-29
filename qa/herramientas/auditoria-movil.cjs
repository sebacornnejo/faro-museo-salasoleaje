// Auditoría de oclusión para pantallas táctiles y de escritorio.
// Para cada pieza abre su panel y comprueba, con elementFromPoint, si el punto 3D de la pieza queda tapado por la interfaz
// y qué porcentaje de la pantalla sigue mostrando el 3D. También verifica que las opciones del menú de rumbo queden encima
// con la tarjeta de misión expandida y con un panel abierto.
//
// Uso (con el faro servido, p. ej. `python -m http.server 8000`):
//   node qa/herramientas/auditoria-movil.cjs
// Variables opcionales:
//   BASE=http://127.0.0.1:8000   FILE=/Sala%20del%20Oleaje%203D.dc.html
//   SIZES=390x700t,412x780t,360x640t,844x340t,1366x800   (la "t" indica pantalla táctil de teléfono)
//   PLAYWRIGHT=<ruta o nombre del módulo playwright-core>   CHROME=<ruta a un Chrome/Chromium>   V=1 (detalle por pieza)
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright-core');
const BASE = process.env.BASE || 'http://127.0.0.1:8000', FILE = process.env.FILE || '/Sala%20del%20Oleaje%203D.dc.html';
const comp = `(() => { const host=document.querySelector('#dc-root'); const root=host[Object.keys(host).find(k=>k.startsWith('__reactContainer$'))]; const st=[root.stateNode.current]; while(st.length){const f=st.pop(); if(f.stateNode&&f.stateNode.logic&&f.stateNode.logic.debugApi===window.__sala) return f.stateNode.logic; if(f.sibling) st.push(f.sibling); if(f.child) st.push(f.child);} return null; })()`;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--enable-gpu', '--ignore-gpu-blocklist'] });
  const sizes = (process.env.SIZES || '390x700t,412x780t,360x640t,844x340t,1366x800').split(',');
  const errs = [];
  for (const sz of sizes) {
    const touch = sz.endsWith('t'), [w, h] = sz.replace('t', '').split('x').map(Number);
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: touch, hasTouch: touch, deviceScaleFactor: touch ? 2.6 : 1 });
    await ctx.addInitScript(() => { try { localStorage.setItem('sala-oleaje-tut', 'ok'); } catch (e) {} });
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(sz + ' ' + e.message));
    await p.goto(BASE + FILE + '?debug=1&rumbo=altamar');
    await p.waitForFunction(() => window.__sala && window.__sala.state().signs.every(Boolean), null, { timeout: 90000 });
    await p.evaluate(() => { const d = document.querySelector('[data-oleaje-debug]'); if (d) d.hidden = true; });
    const rumbo = () => p.evaluate(async () => { const btn = document.querySelector('[data-rumbo-control] > button'); btn.click(); await new Promise(r => setTimeout(r, 450));
      const res = [...document.querySelectorAll('#rumbo-opciones button')].map(o => { const r = o.getBoundingClientRect(); return [[0.5, 0.5], [0.1, 0.5], [0.9, 0.5]].every(([fx, fy]) => { const e = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy); return e && o.contains(e); }); });
      document.querySelector('[data-rumbo-control] > button').click(); await new Promise(r => setTimeout(r, 300)); return res.filter(Boolean).length + '/' + res.length; });
    await p.evaluate(() => window.__sala.goRoom(4)); await p.waitForTimeout(900);
    const conTarjeta = await rumbo();
    await p.evaluate(() => window.__sala.open('4-1')); await p.waitForTimeout(1200);
    const conPanel = await rumbo();
    await p.evaluate(() => { const c = document.querySelector('aside button[aria-label="Cerrar"]'); if (c) c.click(); }); await p.waitForTimeout(500);
    const rows = [];
    for (const room of [1, 2, 3, 4, 5, 6, 7]) {
      await p.evaluate(r => window.__sala.goRoom(r), room); await p.waitForTimeout(1400);
      for (const id of await p.evaluate(() => window.__sala.state().visiblePieces)) {
        await p.evaluate(id => window.__sala.open(id), id); await p.waitForTimeout(1300);
        const r = await p.evaluate(`(() => { const C = ${comp}, c = C.chInfo('${id}'); if (!c || !c.a) return null; const v = C.anchorW(c).project(C.cam);
          const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight, canvas = C.R.domElement, pins = [...document.querySelectorAll('[data-piece]')];
          pins.forEach(e => e.style.visibility = 'hidden');
          const inView = v.z < 1 && x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight, el = inView ? document.elementFromPoint(x, y) : null;
          let free = 0, n = 0; for (let gx = 0.05; gx < 1; gx += 0.1) for (let gy = 0.05; gy < 1; gy += 0.1) { n++; const e = document.elementFromPoint(gx * innerWidth, gy * innerHeight); if (e === canvas || (e && e.contains(canvas))) free++; }
          pins.forEach(e => e.style.visibility = '');
          return { visible: inView && (el === canvas || (el && el.contains(canvas))), free: Math.round(free / n * 100) }; })()`);
        if (r) rows.push([id, r.visible, r.free]);
        await p.evaluate(() => { const c = document.querySelector('aside button[aria-label="Cerrar"]'); if (c) c.click(); }); await p.waitForTimeout(500);
      }
    }
    const vis = rows.filter(r => r[1]).length, avg = Math.round(rows.reduce((a, r) => a + r[2], 0) / Math.max(1, rows.length));
    console.log(sz, '· piezas con su animación visible:', vis + '/' + rows.length, '· 3D libre con panel:', avg + '%', '· menú de rumbo encima: con tarjeta', conTarjeta, 'con panel', conPanel);
    if (process.env.V) rows.forEach(r => console.log('   ', r[0], r[1] ? 'visible' : 'TAPADA', r[2] + '%'));
    await ctx.close();
  }
  if (errs.length) console.log('Errores de página:', errs.slice(0, 5));
  await b.close();
})();
