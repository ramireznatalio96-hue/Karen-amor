// Juego "Natalio ❤️ Karen". Agrega <script src="juego.js"></script> antes de </body>.
(function () {
  const css = document.createElement('style');
  css.textContent = `
  #gameOpen{position:absolute;left:50%;transform:translateX(-50%);z-index:60;white-space:nowrap;cursor:pointer;
    bottom:calc(var(--safe-gap) + env(safe-area-inset-bottom,0px) + 66px);width:min(92%,460px);padding:18px 12px;
    font:700 clamp(21px,6vw,27px) system-ui,sans-serif;border:2px solid #ffd1dc;
    background:linear-gradient(135deg,#ff5c7f,#d4003c 60%,#8e1a9b);animation:gPulse 1.4s ease-in-out infinite}
  @keyframes gPulse{0%,100%{transform:translateX(-50%) scale(1);box-shadow:0 0 12px #ff2a4f}
    50%{transform:translateX(-50%) scale(1.05);box-shadow:0 0 28px #ff5c7f}}
  @media (prefers-reduced-motion:reduce){#gameOpen{animation:none}}
  #game{position:fixed;inset:0;z-index:200;display:none;background:#1b1035;color:#fff;touch-action:none;user-select:none;
    font-family:'Cormorant Garamond',Georgia,serif}
  #game canvas{width:100%;height:100%;display:block}
  #gPanel{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:safe center;overflow-y:auto;touch-action:pan-y;gap:12px;
    padding:60px 16px 20px;text-align:center;font-size:19px}
  #gPanel h2{font:48px 'Great Vibes',cursive;margin:0;text-shadow:0 0 12px #ff2a4f}
  #gPanel p{margin:0;max-width:320px}
  .gRow{display:flex;gap:16px}
  .gBtn{font:600 19px system-ui,sans-serif;color:#fff;background:#b3123a;border:2px solid #ff9db1;border-radius:18px;
    padding:10px 18px;cursor:pointer}
  .gRow canvas{width:110px!important;height:150px!important}
  #gClose{position:absolute;right:12px;top:calc(10px + env(safe-area-inset-top,0px));padding:4px 14px}`;
  document.head.appendChild(css);

  const open = document.createElement('button');
  open.id = 'gameOpen'; open.className = 'love-btn'; open.textContent = '🎮 Jugar: Natalio ❤️ Karen';
  document.querySelector('.stage').appendChild(open);

  const root = document.createElement('div');
  root.id = 'game';
  root.innerHTML = '<canvas></canvas><div id="gPanel"></div><button class="gBtn" id="gClose" aria-label="Cerrar">✕</button>';
  document.body.appendChild(root);
  const mute = document.createElement('button');
  mute.className = 'gBtn'; mute.textContent = '⏸ Música';
  mute.style.cssText = 'position:absolute;right:66px;top:calc(10px + env(safe-area-inset-top,0px));padding:4px 12px;font-size:16px';
  root.appendChild(mute);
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
  function person(g, who, ph) {
    const throwing = ph !== undefined;
    const skin = '#c98e6b';
    if (who === 'Karen') {
      oval(g, '#6b4430', 0, -90, 21, 30);                          // cabello largo
      box(g, skin, -10, -20, 7, 16); box(g, skin, 3, -20, 7, 16);
      box(g, '#fff', -13, -8, 12, 8); box(g, '#fff', 1, -8, 12, 8); // tenis blancos
      shape(g, '#5d6e55', [[-13, -75], [13, -75], [22, -18], [-22, -18]]); // vestido verde
      [[-10,-30],[8,-40],[-4,-55],[14,-24],[3,-68],[-15,-22]].forEach(([x, y]) => {
        oval(g, '#e3a12b', x, y, 3, 3); oval(g, '#fff0e8', x + 5, y + 4, 2, 2);
      });
      box(g, skin, -19, -73, 6, 30); if (!throwing) box(g, skin, 13, -73, 6, 30);
      box(g, '#161616', -24, -48, 10, 14);                         // bolsa
    } else {
      box(g, '#66563c', -15, -46, 13, 40); box(g, '#66563c', 2, -46, 13, 40); // pantalón cargo
      box(g, '#80745a', 10, -36, 8, 11);
      box(g, '#8a907f', -18, -9, 17, 9); box(g, '#8a907f', 1, -9, 17, 9);
      box(g, '#222', -18, -3, 17, 3); box(g, '#222', 1, -3, 17, 3);
      box(g, '#c3c8d0', -18, -80, 36, 37);                         // camisa gris
      shape(g, '#151515', [[-7, -80], [7, -80], [0, -58]]);
      box(g, '#c3c8d0', -26, -79, 9, 18); if (!throwing) box(g, '#c3c8d0', 17, -79, 9, 18);
      box(g, skin, -25, -61, 7, 20); if (!throwing) box(g, skin, 18, -61, 7, 20);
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

  function arm(g, who, ph) {
    // baja para tomar impulso y sube para lanzar
    const k = ph < 0.6 ? 1 - ph / 0.6 : (ph - 0.6) / 0.4;
    g.save(); g.translate(17, -74); g.rotate(-0.6 - 2.1 * k);
    box(g, '#c98e6b', -3, 0, 7, 32);
    if (who === 'Natalio') box(g, '#c3c8d0', -4, -2, 9, 17);
    oval(g, '#c98e6b', 0, 33, 5, 5);
    if (ph > 0.6) { g.font = '15px system-ui'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('❤️', 0, 45); }
    g.restore();
  }

  function bird(x, y, t) {
    oval(ctx, '#2f8fff', x, y, 13, 9); oval(ctx, '#5fb0ff', x, y - 13, 7, 7);
    const f = Math.sin(t * 14) * 11;
    shape(ctx, '#1565d8', [[x - 6, y], [x - 22, y - f], [x - 2, y + 4]]);
    shape(ctx, '#1565d8', [[x + 6, y], [x + 22, y - f], [x + 2, y + 4]]);
    shape(ctx, '#ffb300', [[x - 3, y - 18], [x + 3, y - 18], [x, y - 25]]);
  }

  // Enemigos: ojos celosos, nubes de duda y serpientes de chisme
  function eye(x, y, r) {
    oval(ctx, '#fff', x, y, r, r * 0.65); oval(ctx, '#e00018', x, y, r * 0.45, r * 0.55); oval(ctx, '#000', x, y, r * 0.15, r * 0.45);
  }
  function foe(x, y, kind, t) {             // diablillos: celos, desconfianza y chisme
    const c = ['#c4101f', '#4b1266', '#8a0f4d'][kind], w = Math.sin(t * 10 + x / 30) * 5;
    shape(ctx, c, [[x - 16, y - 12], [x - 20, y - 32], [x - 5, y - 19]]);
    shape(ctx, c, [[x + 16, y - 12], [x + 20, y - 32], [x + 5, y - 19]]);
    shape(ctx, c, [[x - 14, y + 4], [x - 32, y - 6 + w], [x - 28, y + 12 + w]]);
    shape(ctx, c, [[x + 14, y + 4], [x + 32, y - 6 - w], [x + 28, y + 12 - w]]);
    oval(ctx, c, x - 9, y + 24 + w / 2, 6, 9); oval(ctx, c, x + 9, y + 24 - w / 2, 6, 9);
    oval(ctx, c, x, y, 20, 22);
    if (kind === 0) eye(x, y - 6, 12);
    else {
      oval(ctx, '#ffe066', x - 7, y - 7, 5, kind === 1 ? 2 : 5); oval(ctx, '#ffe066', x + 7, y - 7, 5, kind === 1 ? 2 : 5);
      oval(ctx, '#000', x - 7, y - 7, 2, 2); oval(ctx, '#000', x + 7, y - 7, 2, 2);
    }
    oval(ctx, '#14001c', x, y + 9, 10, kind === 2 ? 8 : 4);
    shape(ctx, '#fff', [[x - 7, y + 6], [x - 4, y + 12], [x - 1, y + 6]]);
    shape(ctx, '#fff', [[x + 1, y + 6], [x + 4, y + 12], [x + 7, y + 6]]);
  }

  function boss(x, y, t, hit) {             // el monstruo de los Celos
    const c = hit ? '#fff' : '#3d0a4f';
    for (let i = -3; i <= 3; i++) oval(ctx, c, x + i * 19, y + 32 + Math.sin(t * 5 + i) * 8, 8, 24);
    shape(ctx, c, [[x - 45, y - 20], [x - 62, y - 70], [x - 15, y - 40]]);
    shape(ctx, c, [[x + 45, y - 20], [x + 62, y - 70], [x + 15, y - 40]]);
    oval(ctx, c, x, y, 66, 46);
    eye(x - 24, y - 12, 18); eye(x + 24, y - 12, 18);
    shape(ctx, '#14001c', [[x - 34, y + 14], [x + 34, y + 14], [x, y + 36]]);
    shape(ctx, '#fff', [[x - 24, y + 14], [x - 16, y + 25], [x - 8, y + 14], [x, y + 25], [x + 8, y + 14], [x + 16, y + 25], [x + 24, y + 14]]);
  }

  // Campos vistos desde arriba y nubes en movimiento
  function ground(t) {
    const T = 90, off = (t * 40) % T, row0 = Math.floor(t * 40 / T);
    const cols = ['#3f5a45', '#4e6648', '#5c6b4c', '#35524a', '#6a6650'];
    for (let r = -1; r * T < H; r++)
      for (let c = 0; c * T < W; c++)
        box(ctx, cols[Math.abs((r - row0) * 7 + c * 3) % 5], c * T, r * T + off, T - 3, T - 3);
    for (let i = 0; i < 5; i++) {
      const x = (i * 173) % W, y = (i * 241 + t * 75) % (H + 200) - 100;
      [[0, 0, 50], [40, 12, 36], [-38, 10, 32]].forEach(([a, b, r]) => oval(ctx, 'rgba(235,240,250,0.16)', x + a, y + b, r, r * 0.6));
    }
  }

  // ----- Juego -----
  const LEVELS = { 'Fácil': { speed: 0.75, rate: 1.4, lives: 7 }, 'Normal': { speed: 1, rate: 1, lives: 5 }, 'Difícil': { speed: 1.3, rate: 0.7, lives: 3 } };
  let level = 'Normal', muted = false, records = {};
  try { records = JSON.parse(localStorage.getItem('nk-records')) || {}; } catch (e) {}
  const table = () => ['Natalio', 'Karen'].map(n => {
    const r = records[n] || {};
    return `<p><b>${n}</b>: ${r.games || 0} partidas<br>Récord: ${Object.keys(LEVELS).map(l => `${l} ${r[l] || 0}`).join(', ')}</p>`;
  }).join('');
  const DURATION = 120, PERIOD = 0.34, BOSS_HP = 150;
  // usa la misma canción de la página
  const song = typeof audio !== 'undefined' ? audio : new Audio('music.mp3');
  let wasPlaying = false;
  let W, H, who, s, raf, last, keys = {};

  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    W = root.clientWidth; H = root.clientHeight;
    cv.width = W * d; cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }

  function menu() {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, W, H);
    panel.style.display = 'flex';
    panel.innerHTML = '<h2>Natalio ❤️ Karen</h2><p>Versión 7</p><p>Vence a los celos y la desconfianza con corazones, flores y pajaritos azules. Elige tu personaje:</p><div class="gRow"></div><div class="gRow" id="gLv"></div><p>Desliza el dedo (o usa las flechas) para moverte por toda la pantalla. Atrapa los sobres 💌 para ganar premios.</p>' + table();
    Object.keys(LEVELS).forEach(l => {
      const b = document.createElement('button');
      b.className = 'gBtn'; b.textContent = (l === level ? '✓ ' : '') + l;
      b.onclick = () => { level = l; menu(); };
      panel.querySelector('#gLv').appendChild(b);
    });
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
    wasPlaying = wasPlaying || !song.paused;
    song.loop = true; if (!muted) song.play().catch(() => {});
    who = name; panel.style.display = 'none'; keys = {};
    s = { x: W / 2, target: W / 2, y: H * 0.8, ty: H * 0.8, score: 0, lives: LEVELS[level].lives, time: DURATION, t: 0, shots: [], bad: [],
          n: 0, fire: PERIOD, kills: 0, rapid: 0, shield: 0, power: 0, msg: '', msgT: 0, gifts: [], drop: 1, foes: [], booms: [], wave: 0, hp: BOSS_HP, safe: 0, hit: 0, ex: W / 2 };
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function end() {
    panel.style.display = 'flex';
    const msg = s.lives > 0 ? '¡El amor ganó!' : 'Los celos resistieron… ¡inténtalo otra vez!';
    const r = records[who] || (records[who] = {});
    const best = s.score > (r[level] || 0);
    r.games = (r.games || 0) + 1; r[level] = Math.max(r[level] || 0, s.score);
    try { localStorage.setItem('nk-records', JSON.stringify(records)); } catch (e) {}
    panel.innerHTML = `<h2>${msg}</h2><p>${who}, tu puntuación es</p><h2>${s.score}</h2><p>Nivel ${level}${best ? ' · ¡Nuevo récord!' : ''}</p>${table()}<button class="gBtn">Jugar de nuevo</button>`;
    panel.querySelector('button').onclick = menu;
  }

  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    s.t += dt; s.time -= dt; s.safe -= dt; s.hit -= dt;
    if (keys.ArrowLeft) s.target -= 420 * dt;
    if (keys.ArrowRight) s.target += 420 * dt;
    s.target = Math.max(28, Math.min(W - 28, s.target));
    if (keys.ArrowUp) s.ty -= 420 * dt;
    if (keys.ArrowDown) s.ty += 420 * dt;
    s.ty = Math.max(130, Math.min(H - 10, s.ty));
    s.x += (s.target - s.x) * Math.min(1, dt * 14);
    s.y += (s.ty - s.y) * Math.min(1, dt * 14);
    const py = s.y, ey = 160, L = LEVELS[level];
    s.ex = W / 2 + Math.sin(s.t * 0.7) * W * 0.12;
    s.rapid -= dt; s.shield -= dt; s.power -= dt; s.msgT -= dt;
    const hurt = () => { if (s.shield <= 0) { s.lives--; s.safe = 1.5; } };
    const boom = (x, y, r) => s.booms.push({ x, y, r, a: 0 });

    if ((s.fire -= dt) <= 0) {
      s.fire += s.rapid > 0 ? PERIOD / 2 : PERIOD;
      s.n++;
      [-1, 0, 1].forEach(i => s.shots.push({ x: s.x + 28, y: py - 105, vx: i * 90, d: s.power > 0 ? 3 : 1, k: (s.n + i + 3) % 3 }));
    }
    // aparecen nuevos diablillos
    if ((s.wave -= dt) <= 0 && s.foes.length < 6) {
      s.wave = 3 * L.rate;
      for (let i = 0; i < 2; i++)
        s.foes.push({ x: 30 + Math.random() * (W - 60), y: -30 - i * 40, vx: 0, vy: 100, turn: 1.5, kind: Math.floor(Math.random() * 3) });
    }
    // los enemigos disparan bolas rojas
    if ((s.drop -= dt) <= 0) {
      s.drop = (0.3 + 0.6 * Math.max(0, s.time / DURATION)) * L.rate;
      const from = s.foes.length && Math.random() < 0.6 ? s.foes[Math.floor(Math.random() * s.foes.length)] : { x: s.ex, y: ey };
      if (from.y > 0) {
        const vy = (190 + s.t * 1.5) * L.speed * (0.6 + Math.random() * 0.9);
        const vx = Math.random() < 0.5 ? (s.x - from.x) / (Math.max(0.5, (py - 60 - from.y) / vy)) : (Math.random() - 0.5) * 120;
        s.bad.push({ x: from.x, y: from.y + 20, vx, vy });
      }
    }

    ground(s.t);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '26px system-ui';

    s.foes.forEach(f => {
      if ((f.turn -= dt) <= 0) {                             // cambia de rumbo
        f.turn = 0.5 + Math.random() * 1.5;
        const a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 100) * L.speed;
        f.vx = Math.cos(a) * v; f.vy = Math.sin(a) * v;
      }
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.x < 25 || f.x > W - 25) { f.vx *= -1; f.x = Math.max(25, Math.min(W - 25, f.x)); }
      if ((f.y < 100 && f.vy < 0) || (f.y > H - 40 && f.vy > 0)) f.vy *= -1;
      foe(f.x, f.y, f.kind, s.t); ctx.font = '26px system-ui';
      if (s.safe <= 0 && Math.abs(f.x - s.x) < 30 && f.y > py - 115 && f.y < py) { hurt(); f.dead = true; boom(f.x, f.y, 30); }
    });
    boss(s.ex, ey, s.t, s.hit > 0);

    s.shots = s.shots.filter(p => {
      p.y -= 460 * dt; p.x += p.vx * dt;
      const f = s.foes.find(f => !f.dead && Math.hypot(f.x - p.x, f.y - p.y) < 24);
      if (f) { f.dead = true; s.score += 20;
        if (Math.random() < 0.35) s.gifts.push({ x: f.x, y: f.y }); boom(f.x, f.y, 30); return false; }
      if (Math.abs(p.x - s.ex) < 55 && Math.abs(p.y - ey) < 40) {
        s.score += 10; s.hit = 0.06; boom(p.x, p.y, 12);
        if ((s.hp -= p.d) <= 0) { s.hp = BOSS_HP; s.score += 500; for (let i = 0; i < 9; i++) boom(s.ex + (i - 4) * 28, ey + (i % 3 - 1) * 30, 50); }
        return false;
      }
      ctx.fillStyle = '#fff';
      if (p.d > 1) oval(ctx, 'rgba(255,230,90,0.6)', p.x, p.y, 20, 20);
      if (p.k === 2) bird(p.x, p.y, s.t); else ctx.fillText(p.k ? '🌸' : '❤️', p.x, p.y);
      return p.y > -20;
    });
    s.foes = s.foes.filter(f => !f.dead && f.y < H + 30);

    s.bad = s.bad.filter(b => {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (s.safe <= 0 && Math.abs(b.x - s.x) < 22 && b.y > py - 115 && b.y < py) { hurt(); boom(b.x, b.y, 30); return false; }
      oval(ctx, '#ff2d2d', b.x, b.y, 7, 7); oval(ctx, '#ffd9a0', b.x, b.y, 3, 3);
      return b.y < H;
    });

    s.gifts = s.gifts.filter(g => {
      g.y += 110 * dt;
      if (Math.abs(g.x - s.x) < 40 && g.y > py - 130 && g.y < py + 10) {
        let prize = Math.floor(Math.random() * 3);
        if (prize === s.prev) prize = (prize + 1 + Math.floor(Math.random() * 2)) % 3;
        s.prev = prize;
        if (prize === 0) s.rapid = 7; else if (prize === 1) s.power = 7; else s.shield = 7;
        s.msg = ['⚡ ¡Tiro rápido!', '💥 ¡Tiro fuerte!', '💖 ¡Escudo!'][prize]; s.msgT = 2;
        return false;
      }
      oval(ctx, 'rgba(255,255,255,0.3)', g.x, g.y, 22, 22); ctx.fillStyle = '#fff'; ctx.font = '34px system-ui';
      ctx.fillText('💌', g.x, g.y);
      ctx.font = '26px system-ui';
      return g.y < H + 20;
    });

    s.booms = s.booms.filter(e => {
      e.a += dt * 3;
      ctx.globalAlpha = Math.max(0, 1 - e.a);
      oval(ctx, '#ff6a00', e.x, e.y, e.r * (0.4 + e.a), e.r * (0.4 + e.a));
      oval(ctx, '#ffe066', e.x, e.y, e.r * 0.5, e.r * 0.5);
      ctx.globalAlpha = 1;
      return e.a < 1;
    });

    if (s.safe <= 0 || Math.floor(s.t * 10) % 2) {
      const ph = Math.max(0, Math.min(1, 1 - s.fire / PERIOD));
      ctx.save(); ctx.translate(s.x, py);
      ctx.rotate(ph > 0.6 ? -0.06 : 0.04);                  // el cuerpo acompaña el tiro
      person(ctx, who, ph); arm(ctx, who, ph); ctx.restore();
    }
    if (s.shield > 0 && (s.shield > 2 || Math.floor(s.t * 8) % 2)) {
      ctx.save(); ctx.translate(s.x, py - 65);
      ctx.fillStyle = 'rgba(255,80,150,0.2)';
      ctx.beginPath(); ctx.moveTo(0, 82);
      ctx.bezierCurveTo(-95, 20, -62, -92, 0, -46); ctx.bezierCurveTo(62, -92, 95, 20, 0, 82);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,79,154,0.35)'; ctx.lineWidth = 12; ctx.stroke();   // brillo ligero
      ctx.strokeStyle = '#ffc2e0'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    }
    if (s.msgT > 0) { ctx.fillStyle = '#fff'; ctx.font = '700 22px system-ui'; ctx.fillText(s.msg, W / 2, 98); }
    box(ctx, '#300', W * 0.2, 72, W * 0.6, 7); box(ctx, '#ff3355', W * 0.2, 72, W * 0.6 * s.hp / BOSS_HP, 7);

    ctx.fillStyle = '#fff'; ctx.font = '600 18px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`Puntos: ${s.score}`, 14, 30);
    ctx.fillText(`${'❤️'.repeat(Math.max(0, s.lives))}  ⏱ ${Math.max(0, Math.ceil(s.time))}s`, 14, 56);

    if (s.lives <= 0 || s.time <= 0) return end();
    raf = requestAnimationFrame(tick);
  }

  // ----- Controles -----
  function point(e) { if (s) { s.target = e.clientX; s.ty = e.clientY - 70; } }
  cv.addEventListener('pointerdown', point);
  cv.addEventListener('pointermove', point);
  mute.onclick = () => {
    muted = !muted;
    mute.textContent = muted ? '▶ Música' : '⏸ Música';
    if (muted) song.pause(); else song.play().catch(() => {});
  };
  addEventListener('keydown', e => { keys[e.key] = true; });
  addEventListener('keyup', e => { keys[e.key] = false; });
  addEventListener('resize', () => { if (root.style.display === 'block') size(); });
  open.onclick = () => { root.style.display = 'block'; size(); menu(); };
  root.querySelector('#gClose').onclick = () => { cancelAnimationFrame(raf); root.style.display = 'none'; if (!wasPlaying) song.pause(); wasPlaying = false; };
})();
