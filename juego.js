// Juego "Natalio ❤️ Karen". Agrega <script src="juego.js"></script> antes de </body>.
(function () {
  const css = document.createElement('style');
  css.textContent = `
  #gameOpen{position:absolute;left:50%;transform:translateX(-50%);z-index:60;white-space:nowrap;padding:12px 22px;
    bottom:calc(var(--safe-gap) + env(safe-area-inset-bottom,0px) + 62px);cursor:pointer;font-family:inherit}
  #game{position:fixed;inset:0;z-index:200;display:none;background:#1b1035;color:#fff;touch-action:none;user-select:none;
    font-family:'Cormorant Garamond',Georgia,serif}
  #game canvas{width:100%;height:100%;display:block}
  #gPanel{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;
    padding:20px;text-align:center;font-size:21px}
  #gPanel h2{font:48px 'Great Vibes',cursive;margin:0;text-shadow:0 0 12px #ff2a4f}
  #gPanel p{margin:0;max-width:320px}
  .gRow{display:flex;gap:16px}
  .gBtn{font:600 19px system-ui,sans-serif;color:#fff;background:#b3123a;border:2px solid #ff9db1;border-radius:18px;
    padding:10px 18px;cursor:pointer}
  .gRow canvas{width:110px!important;height:150px!important}
  #gClose{position:absolute;right:12px;top:calc(10px + env(safe-area-inset-top,0px));padding:4px 14px}`;
  document.head.appendChild(css);

  const open = document.createElement('button');
  open.id = 'gameOpen'; open.className = 'love-btn'; open.textContent = '🎮 Natalio ❤️ Karen';
  document.querySelector('.stage').appendChild(open);

  const root = document.createElement('div');
  root.id = 'game';
  root.innerHTML = '<canvas></canvas><div id="gPanel"></div><button class="gBtn" id="gClose" aria-label="Cerrar">✕</button>';
  document.body.appendChild(root);
  const cv = root.querySelector('canvas'), ctx = cv.getContext('2d'), panel = root.querySelector('#gPanel');

  // ----- Dibujo básico -----
  function shape(g, color, pts) {
    g.fillStyle = color; g.beginPath();
    pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
    g.fill();
  }
  function oval(g, color, x, y, rx, ry) {
    g.fillStyle = color; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
  }
  function box(g, color, x, y, w, h) { g.fillStyle = color; g.fillRect(x, y, w, h); }

  // Personajes basados en la foto. (0,0) = centro de los pies; altura aprox. 130
  function person(g, who) {
    const skin = '#c98e6b';
    if (who === 'Karen') {
      oval(g, '#6b4430', 0, -90, 21, 30);                          // cabello largo
      box(g, skin, -10, -20, 7, 16); box(g, skin, 3, -20, 7, 16);
      box(g, '#fff', -13, -8, 12, 8); box(g, '#fff', 1, -8, 12, 8); // tenis blancos
      shape(g, '#5d6e55', [[-13, -75], [13, -75], [22, -18], [-22, -18]]); // vestido verde
      [[-10,-30],[8,-40],[-4,-55],[14,-24],[3,-68],[-15,-22]].forEach(([x, y]) => {
        oval(g, '#e3a12b', x, y, 3, 3); oval(g, '#fff0e8', x + 5, y + 4, 2, 2);
      });
      box(g, skin, -19, -73, 6, 30); box(g, skin, 13, -73, 6, 30);
      box(g, '#161616', -24, -48, 10, 14);                         // bolsa
    } else {
      box(g, '#66563c', -15, -46, 13, 40); box(g, '#66563c', 2, -46, 13, 40); // pantalón cargo
      box(g, '#80745a', 10, -36, 8, 11);
      box(g, '#8a907f', -18, -9, 17, 9); box(g, '#8a907f', 1, -9, 17, 9);
      box(g, '#222', -18, -3, 17, 3); box(g, '#222', 1, -3, 17, 3);
      box(g, '#c3c8d0', -18, -80, 36, 37);                         // camisa gris
      shape(g, '#151515', [[-7, -80], [7, -80], [0, -58]]);
      box(g, '#c3c8d0', -26, -79, 9, 18); box(g, '#c3c8d0', 17, -79, 9, 18);
      box(g, skin, -25, -61, 7, 20); box(g, skin, 18, -61, 7, 20);
    }
    oval(g, skin, 0, -94, 14, 16);
    oval(g, '#2a1a12', -5, -96, 2, 2); oval(g, '#2a1a12', 5, -96, 2, 2);
    if (who === 'Karen') {
      box(g, '#b8324a', -5, -87, 10, 2.5);
      oval(g, '#e6d3a3', 0, -106, 28, 7); oval(g, '#e6d3a3', 0, -113, 15, 11); // sombrero
      box(g, '#3a2b20', -15, -111, 30, 3);
    } else {
      shape(g, '#2a1a12', [[-13, -91], [-6, -85], [6, -85], [13, -91], [9, -79], [0, -76], [-9, -79]]); // barba
      g.strokeStyle = '#111'; g.lineWidth = 1.5;
      g.strokeRect(-11, -100, 9, 7); g.strokeRect(2, -100, 9, 7); // lentes
      oval(g, '#141414', 0, -108, 15, 10); box(g, '#141414', -17, -107, 34, 5); // gorra
    }
  }

  function bird(x, y, t) {
    oval(ctx, '#2f8fff', x, y, 13, 9); oval(ctx, '#5fb0ff', x, y - 13, 7, 7);
    const f = Math.sin(t * 14) * 11;
    shape(ctx, '#1565d8', [[x - 6, y], [x - 22, y - f], [x - 2, y + 4]]);
    shape(ctx, '#1565d8', [[x + 6, y], [x + 22, y - f], [x + 2, y + 4]]);
    shape(ctx, '#ffb300', [[x - 3, y - 18], [x + 3, y - 18], [x, y - 25]]);
  }

  // El enemigo: "La Envidia", una sombra con cuernos
  function envy(x, y, t, hit) {
    const c = hit ? '#a066c8' : '#2b0a3d';
    ctx.shadowColor = '#7cff3a'; ctx.shadowBlur = 22;
    shape(ctx, c, [[x - 40, y - 18], [x - 48, y - 62], [x - 14, y - 36]]);
    shape(ctx, c, [[x + 40, y - 18], [x + 48, y - 62], [x + 14, y - 36]]);
    oval(ctx, c, x, y, 52, 42);
    for (let i = -2; i <= 2; i++) oval(ctx, c, x + i * 21, y + 35 + Math.sin(t * 5 + i) * 6, 9, 17);
    ctx.shadowBlur = 0;
    shape(ctx, '#b6ff3b', [[x - 32, y - 18], [x - 6, y - 4], [x - 28, y]]);
    shape(ctx, '#b6ff3b', [[x + 32, y - 18], [x + 6, y - 4], [x + 28, y]]);
    shape(ctx, '#ff3355', [[x - 24, y + 14], [x - 12, y + 24], [x, y + 14], [x + 12, y + 24], [x + 24, y + 14], [x, y + 32]]);
  }

  // ----- Juego -----
  const DURATION = 60;
  let W, H, who, s, raf, last, keys = {};

  function size() {
    const d = window.devicePixelRatio || 1;
    W = root.clientWidth; H = root.clientHeight;
    cv.width = W * d; cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }

  function menu() {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, W, H);
    panel.style.display = 'flex';
    panel.innerHTML = '<h2>Natalio ❤️ Karen</h2><p>Vence a La Envidia con corazones, flores y pajaritos azules. Elige tu personaje:</p><div class="gRow"></div><p>Desliza el dedo (o usa las flechas) para moverte y esquivar. El disparo es automático.</p>';
    ['Natalio', 'Karen'].forEach(name => {
      const b = document.createElement('button'), c = document.createElement('canvas');
      b.className = 'gBtn'; c.width = 220; c.height = 300;
      const g = c.getContext('2d');
      g.translate(110, 290); g.scale(2.2, 2.2); person(g, name);
      b.append(c, document.createElement('br'), name);
      b.onclick = () => start(name);
      panel.querySelector('.gRow').appendChild(b);
    });
  }

  function start(name) {
    who = name; panel.style.display = 'none'; keys = {};
    s = { x: W / 2, target: W / 2, score: 0, lives: 3, time: DURATION, t: 0, shots: [], bad: [],
          n: 0, fire: 0, drop: 1, safe: 0, hit: 0, ex: W / 2 };
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function end() {
    panel.style.display = 'flex';
    const msg = s.lives > 0 ? '¡El amor ganó!' : 'La Envidia resistió… ¡inténtalo otra vez!';
    panel.innerHTML = `<h2>${msg}</h2><p>${who}, tu puntuación es</p><h2>${s.score}</h2><button class="gBtn">Jugar de nuevo</button>`;
    panel.querySelector('button').onclick = menu;
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    s.t += dt; s.time -= dt; s.safe -= dt; s.hit -= dt;
    if (keys.ArrowLeft) s.target -= 420 * dt;
    if (keys.ArrowRight) s.target += 420 * dt;
    s.target = Math.max(28, Math.min(W - 28, s.target));
    s.x += (s.target - s.x) * Math.min(1, dt * 14);
    const py = H - 24, ey = 130;
    s.ex = W / 2 + Math.sin(s.t * 0.9) * Math.max(0, W / 2 - 65);

    if ((s.fire -= dt) <= 0) {
      s.fire = 0.28;
      s.shots.push({ x: s.x, y: py - 125, k: s.n++ % 3 });
    }
    if ((s.drop -= dt) <= 0) {
      s.drop = 0.35 + 0.65 * Math.max(0, s.time / DURATION); // cada vez más rápido
      const vy = 180 + s.t * 3, fall = (py - 60 - ey) / vy;
      const aim = Math.random() < 0.4 ? (s.x - s.ex) / fall : (Math.random() - 0.5) * 140;
      s.bad.push({ x: s.ex, y: ey + 30, vx: aim, vy });
    }

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#1b1035'); sky.addColorStop(1, '#e8748a');
    box(ctx, sky, 0, 0, W, H);
    box(ctx, '#5b5560', 0, H - 26, W, 26); // calle empedrada
    for (let x = 8; x < W; x += 24) oval(ctx, '#7d7782', x, H - 13, 10, 8);

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '26px system-ui';
    s.shots = s.shots.filter(p => {
      p.y -= 430 * dt;
      if (Math.abs(p.x - s.ex) < 55 && Math.abs(p.y - ey) < 40) { s.score += 10; s.hit = 0.08; return false; }
      const i = s.bad.findIndex(b => Math.hypot(b.x - p.x, b.y - p.y) < 24);
      if (i >= 0) { s.bad.splice(i, 1); s.score += 5; return false; }
      if (p.k === 2) bird(p.x, p.y, s.t);
      else { ctx.fillStyle = '#fff'; ctx.fillText(p.k ? '🌸' : '❤️', p.x, p.y); }
      return p.y > -20;
    });

    envy(s.ex, ey, s.t, s.hit > 0);

    s.bad = s.bad.filter(b => {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (s.safe <= 0 && Math.abs(b.x - s.x) < 24 && b.y > py - 115 && b.y < py) { s.lives--; s.safe = 1.5; return false; }
      ctx.fillStyle = '#fff'; ctx.fillText('💔', b.x, b.y);
      return b.y < H;
    });

    if (s.safe <= 0 || Math.floor(s.t * 10) % 2) {
      ctx.save(); ctx.translate(s.x, py); person(ctx, who); ctx.restore();
    }

    ctx.fillStyle = '#fff'; ctx.font = '600 18px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`Puntos: ${s.score}`, 14, 30);
    ctx.fillText(`${'❤️'.repeat(Math.max(0, s.lives))}  ⏱ ${Math.max(0, Math.ceil(s.time))}s`, 14, 56);

    if (s.lives <= 0 || s.time <= 0) return end();
    raf = requestAnimationFrame(tick);
  }

  // ----- Controles -----
  function point(e) { if (s) s.target = e.clientX; }
  cv.addEventListener('pointerdown', point);
  cv.addEventListener('pointermove', point);
  addEventListener('keydown', e => { keys[e.key] = true; });
  addEventListener('keyup', e => { keys[e.key] = false; });
  addEventListener('resize', () => { if (root.style.display === 'block') size(); });
  open.onclick = () => { root.style.display = 'block'; size(); menu(); };
  root.querySelector('#gClose').onclick = () => { cancelAnimationFrame(raf); root.style.display = 'none'; };
})();
