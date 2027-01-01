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
  #gPanel h2{font-size:clamp(52px,15vw,72px)}
  #gPanel p{font-size:22px;max-width:440px;line-height:1.3}
  #gPanel .gBtn{font-size:24px;padding:14px 16px}
  #gPanel .gRow canvas{width:140px!important;height:190px!important}
  #gPanel canvas.gHug{width:min(100%,400px);height:auto;animation:gBeat 1.4s ease-in-out infinite}
  @keyframes gBeat{50%{transform:scale(1.04)}}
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

  // ----- Pantalla principal -----
  document.querySelector('.love-widget')?.remove();          // quita los botones de mensaje
  document.querySelector('.stage').removeAttribute('role');
  const main = document.createElement('style');
  main.textContent = `
  :root{--rose-h:18vh;--heart-size:clamp(46px,7vh,68px)}
  #roseWrapper{align-items:flex-start;padding-top:21vh}
  #gameOpen{bottom:calc(var(--safe-gap) + env(safe-area-inset-bottom,0px));padding:26px 8px;font-size:clamp(24px,7vw,32px);border-width:3px}
  .memory{margin:6px 0 0;text-align:center}
  .frame{height:clamp(165px,27vh,255px);aspect-ratio:3/4;padding:5px;border:4px ridge #c9a14a;border-radius:6px;
    background:repeating-linear-gradient(45deg,#8a6a2c 0 4px,#d9b866 4px 7px,#6e501c 7px 11px);
    box-shadow:0 0 0 2px #4a3512,0 8px 22px rgba(0,0,0,.6)}
  .frame video{display:block;width:100%;height:100%;object-fit:cover;background:#000;border:4px double #f1dca0;filter:sepia(.15)}
  .memory figcaption{margin-top:8px;font:italic 600 21px 'Cormorant Garamond',Georgia,serif;letter-spacing:.1em;color:#f7e3a6;text-shadow:0 2px 5px #000}
  #musicBtn{position:absolute;right:10px;top:calc(8px + env(safe-area-inset-top,0px));z-index:70;padding:8px 14px;font-size:15px;cursor:pointer}`;
  document.head.appendChild(main);

  const memory = document.createElement('figure');
  memory.className = 'memory';
  memory.innerHTML = '<div class="frame"><video src="recuerdos.mp4" poster="recuerdo.jpg" playsinline preload="metadata"></video></div><figcaption>2026 MEMORIES</figcaption>';
  document.querySelector('.stage').appendChild(memory);

  // ----- Video: crece al tocarlo, con controles -----
  const extra = document.createElement('style');
  extra.textContent = `
  .memory{position:absolute;left:12px;margin:0;z-index:65;width:max-content;cursor:pointer;
    bottom:calc(var(--safe-gap) + env(safe-area-inset-bottom,0px) + 122px)}
  .memory .frame{position:relative}
  .memory.big{position:fixed;left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);z-index:80}
  .memory.big .frame{height:75vh;height:75dvh;width:min(94vw,calc(75dvh * 9 / 16 + 18px));aspect-ratio:auto}
  .memory.big video{object-fit:contain;filter:none}
  .memory:not(.big) .frame::after{content:'▶';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
    width:52px;height:52px;line-height:52px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:22px}
  #shade{position:absolute;inset:0;z-index:75;background:rgba(0,0,0,.7);display:none}
  #vc{position:absolute;inset:9px;display:none;flex-direction:column;justify-content:space-between;background:rgba(0,0,0,.35);color:#fff;font:15px system-ui,sans-serif}
  .memory.big #vc.show{display:flex}
  #vc button{background:rgba(0,0,0,.6);color:#fff;border:0;border-radius:50%;width:54px;height:54px;font-size:18px;cursor:pointer}
  #vc .mid{flex:1;display:flex;align-items:center;justify-content:center;gap:18px}
  #vc .bar{display:flex;align-items:center;gap:8px;padding:8px}
  #vc input{flex:1;min-width:0;accent-color:#ff2a4f}
  #vc .bar button{width:38px;height:38px;font-size:15px}`;
  document.head.appendChild(extra);

  const frame = memory.querySelector('.frame'), clip = memory.querySelector('video');
  const shade = document.createElement('div');
  shade.id = 'shade';
  document.querySelector('.stage').appendChild(shade);
  const vc = document.createElement('div');
  vc.id = 'vc';
  vc.innerHTML = '<div class="mid"><button data-a="back" aria-label="Atrasar 10 segundos">⏪</button><button data-a="play" aria-label="Reproducir o pausar">⏸</button><button data-a="fwd" aria-label="Adelantar 10 segundos">⏩</button></div>' +
    '<div class="bar"><span></span><input type="range" min="0" max="1000" value="0" aria-label="Avance"><button data-a="mute" aria-label="Sonido">🔊</button></div>';
  frame.appendChild(vc);
  const playBtn = vc.querySelector('[data-a=play]'), seek = vc.querySelector('input'), clock = vc.querySelector('span');

  let timer;
  const hideSoon = () => {                  // se ocultan a los 3 segundos de reproducción
    clearTimeout(timer);
    if (!clip.paused) timer = setTimeout(() => vc.classList.remove('show'), 3000);
  };
  const show = () => { vc.classList.add('show'); hideSoon(); };
  const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  clip.addEventListener('timeupdate', () => {
    seek.value = clip.duration ? clip.currentTime / clip.duration * 1000 : 0;
    clock.textContent = `${mmss(clip.currentTime)} / ${mmss(clip.duration || 0)}`;
  });
  clip.addEventListener('play', () => { playBtn.textContent = '⏸'; hideSoon(); });
  clip.addEventListener('pause', () => { playBtn.textContent = '▶'; clearTimeout(timer); });
  clip.addEventListener('ended', () => vc.classList.add('show'));
  seek.addEventListener('input', () => { if (clip.duration) clip.currentTime = seek.value / 1000 * clip.duration; show(); });

  const close = () => {
    if (!memory.classList.contains('big')) return;
    memory.classList.remove('big');
    shade.style.display = 'none';
    vc.classList.remove('show');
    clip.pause();
    clip.currentTime = 0;
    clip.dispatchEvent(new Event('closed'));
  };
  shade.onclick = close;                    // tocar fuera del marco detiene el video
  memory.addEventListener('click', e => {
    if (!frame.contains(e.target)) return close();
    if (!memory.classList.contains('big')) {
      memory.classList.add('big');
      shade.style.display = 'block';
      clip.play().catch(() => show());
      return;
    }
    const a = e.target.closest('button')?.dataset.a;
    if (!vc.classList.contains('show')) return show();
    if (a === 'play') clip.paused ? clip.play() : clip.pause();
    if (a === 'back') clip.currentTime -= 10;
    if (a === 'fwd') clip.currentTime += 10;
    if (a === 'mute') { clip.muted = !clip.muted; e.target.textContent = clip.muted ? '🔇' : '🔊'; }
    show();
  });

  // ----- Persecución sobre el botón de jugar -----
  const lane = document.createElement('canvas');
  lane.style.cssText = 'position:absolute;left:0;width:100%;height:112px;z-index:55;pointer-events:none;bottom:calc(var(--safe-gap) + env(safe-area-inset-bottom,0px) + 100px)';
  document.querySelector('.stage').appendChild(lane);
  const pen = lane.getContext('2d');
  const GAP = 58;
  let lead = 'Karen', dir = 1, pos = 250, edge = 230, turn = -1, steps = 0, prev = 0;
  const tag = document.createElement('div');
  tag.textContent = 'v15';
  tag.style.cssText = 'position:absolute;left:8px;top:calc(8px + env(safe-area-inset-top,0px));z-index:70;font:12px system-ui;opacity:.8';
  document.querySelector('.stage').appendChild(tag);
  function chase(now) {
    const dt = Math.min((now - prev) / 1000 || 0, 0.05); prev = now;
    requestAnimationFrame(chase);
    if (root.style.display === 'block') return;              // no dibujar durante el juego
    const w = lane.clientWidth, d = Math.min(window.devicePixelRatio || 1, 2);
    if (lane.width !== Math.round(w * d)) { lane.width = Math.round(w * d); lane.height = Math.round(112 * d); }
    pen.setTransform(d, 0, 0, d, 0, 0); pen.clearRect(0, 0, w, 112);
    if (!memory.classList.contains('big')) edge = Math.min(frame.getBoundingClientRect().right + 24, w * 0.55);  // hasta el marco
    const other = lead === 'Karen' ? 'Natalio' : 'Karen';
    let a = pos, b = pos - dir * GAP, hop = 0;
    if (turn >= 0) {                                          // en el marco: paran y dan la vuelta
      turn += dt;
      const u = Math.max(0, Math.min(1, (turn - 0.5) / 0.6));
      a = edge + u * GAP; b = edge + GAP - u * GAP; hop = Math.sin(Math.PI * u) * 22;
      if (u === 1) { turn = -1; dir = 1; pos = edge + GAP; }
    } else {
      pos += dir * 105 * dt; steps += dt * 12;
      if (dir > 0 && pos - GAP > w + 30) { lead = other; dir = -1; pos = w + 30; }   // cambian quién persigue
      else if (dir < 0 && pos <= edge) { pos = edge; turn = 0; }
    }
    const draw = (who, x, up, chaser) => {
      const moving = turn < 0;
      pen.save(); pen.translate(x, 106 - up - (moving ? Math.abs(Math.sin(steps)) * 4 : 0));
      pen.scale(0.75 * dir, 0.75);
      if (moving) pen.rotate(0.1);
      person(pen, who, undefined, moving ? steps : undefined);
      pen.restore();
      if (chaser && moving) { pen.font = '14px system-ui'; pen.textAlign = 'center'; pen.fillStyle = '#fff'; pen.fillText('❤️', x + dir * 20, 40); }
    };
    draw(other, b, 0, true);
    draw(lead, a, hop, false);
  }
  requestAnimationFrame(chase);

  const music = document.createElement('button');
  music.id = 'musicBtn'; music.className = 'love-btn';
  document.querySelector('.stage').appendChild(music);
  const pageSong = typeof audio !== 'undefined' ? audio : null;
  if (pageSong) {
    const label = () => { music.textContent = pageSong.paused ? '▶ Música' : '⏸ Música'; };
    label();
    pageSong.addEventListener('play', label);
    pageSong.addEventListener('pause', label);
    music.onclick = () => pageSong.paused ? pageSong.play().catch(() => {}) : pageSong.pause();
    // la canción se pausa mientras se ve el video
    const video = memory.querySelector('video');
    let resume = false;
    video.addEventListener('play', () => { if (!pageSong.paused) { resume = true; pageSong.pause(); } });
    const back = () => { if (resume) { resume = false; pageSong.play().catch(() => {}); } };
    video.addEventListener('closed', back);   // la canción vuelve al cerrar
    video.addEventListener('ended', back);
  }
  open.addEventListener('click', () => memory.querySelector('video').pause());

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
  function person(g, who, ph, run) {
    const running = run !== undefined, throwing = ph !== undefined || running;
    if (running) [1, -1].forEach(side => {
      g.save(); g.translate(side * 5, -44); g.rotate(Math.sin(run) * side * 0.65);
      box(g, who === 'Karen' ? '#c98e6b' : '#66563c', -4, 0, 8, 38);
      box(g, who === 'Karen' ? '#fff' : '#8a907f', -5, 35, 13, 9);
      g.restore();
      g.save(); g.translate(side * 15, -73); g.rotate(-Math.sin(run) * side * 0.9);
      box(g, '#c98e6b', -3, 0, 7, 30);
      if (who === 'Natalio') box(g, '#c3c8d0', -4, -2, 9, 15);
      g.restore();
    });
    const skin = '#c98e6b';
    if (who === 'Karen') {
      oval(g, '#6b4430', 0, -90, 21, 30);                          // cabello largo
      if (!running) { box(g, skin, -10, -20, 7, 16); box(g, skin, 3, -20, 7, 16);
      box(g, '#fff', -13, -8, 12, 8); box(g, '#fff', 1, -8, 12, 8); }  // tenis blancos
      shape(g, '#5d6e55', [[-13, -75], [13, -75], [22, -18], [-22, -18]]); // vestido verde
      [[-10,-30],[8,-40],[-4,-55],[14,-24],[3,-68],[-15,-22]].forEach(([x, y]) => {
        oval(g, '#e3a12b', x, y, 3, 3); oval(g, '#fff0e8', x + 5, y + 4, 2, 2);
      });
      if (!running) box(g, skin, -19, -73, 6, 30); if (!throwing) box(g, skin, 13, -73, 6, 30);
      box(g, '#161616', -24, -48, 10, 14);                         // bolsa
    } else {
      if (!running) { box(g, '#66563c', -15, -46, 13, 40); box(g, '#66563c', 2, -46, 13, 40); // pantalón cargo
      box(g, '#80745a', 10, -36, 8, 11);
      box(g, '#8a907f', -18, -9, 17, 9); box(g, '#8a907f', 1, -9, 17, 9);
      box(g, '#222', -18, -3, 17, 3); box(g, '#222', 1, -3, 17, 3); }
      box(g, '#c3c8d0', -18, -80, 36, 37);                         // camisa gris
      shape(g, '#151515', [[-7, -80], [7, -80], [0, -58]]);
      if (!running) box(g, '#c3c8d0', -26, -79, 9, 18); if (!throwing) box(g, '#c3c8d0', 17, -79, 9, 18);
      if (!running) box(g, skin, -25, -61, 7, 20); if (!throwing) box(g, skin, 18, -61, 7, 20);
    }
    oval(g, skin, 0, -94, 14, 16);
    oval(g, '#2a1a12', -5, -96, 2, 2); oval(g, '#2a1a12', 5, -96, 2, 2);
    if (who === 'Karen') {
      box(g, '#b8324a', -5, -87, 10, 2.5);
      oval(g, '#e6d3a3', 0, -106, 28, 7); oval(g, '#e6d3a3', 0, -113, 15, 11); // sombrero
      box(g, '#3a2b20', -15, -111, 30, 3);
    } else {
      g.fillStyle = '#2a1a12'; g.beginPath(); g.ellipse(0, -91, 13.5, 13, 0, 0, Math.PI); g.fill(); // barba redonda
      oval(g, skin, 0, -90, 8, 4.5); box(g, '#2a1a12', -7, -88, 14, 2.5);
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

  const cache = {};
  function sprite(key, w, h, draw) {        // se dibuja una sola vez y luego se copia
    let c = cache[key];
    if (!c) {
      c = cache[key] = document.createElement('canvas'); c.width = w * 2; c.height = h * 2;
      const g = c.getContext('2d'); g.scale(2, 2); g.translate(w / 2, h / 2); draw(g);
    }
    ctx.drawImage(c, -w / 2, -h / 2, w, h);
  }
  function icon(ch, x, y, z) {
    ctx.save(); ctx.translate(x, y);
    sprite(ch + z, z * 1.5, z * 1.5, g => { g.font = z + 'px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(ch, 0, 0); });
    ctx.restore();
  }
  function heartPath(g) {
    g.beginPath(); g.moveTo(0, 82);
    g.bezierCurveTo(-95, 20, -62, -92, 0, -46); g.bezierCurveTo(62, -92, 95, 20, 0, 82);
  }
  function shield(x, y) {
    ctx.save(); ctx.translate(x, y);
    sprite('shield', 170, 180, g => {
      heartPath(g); g.fillStyle = 'rgba(255,80,150,0.2)'; g.fill();
      g.strokeStyle = '#ffc2e0'; g.lineWidth = 4; g.stroke();
    });
    ctx.restore();
  }
  function broken(x, y) {
    ctx.save(); ctx.translate(x, y);
    sprite('broken', 80, 80, g => {
      g.scale(0.4, 0.4); heartPath(g); g.fillStyle = '#4b0a52'; g.fill();
      g.strokeStyle = '#ff2030'; g.lineWidth = 9; g.stroke();
      g.strokeStyle = '#fff'; g.beginPath();
      [[0, -46], [-18, -10], [14, 15], [-12, 45], [0, 82]].forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b));
      g.stroke();
    });
    ctx.restore();
  }
  function hug(c) {
    c.width = 600; c.height = 520;
    const g = c.getContext('2d'); g.scale(3, 3);
    g.font = '26px system-ui'; g.textAlign = 'center';
    [[40, 50], [165, 40], [28, 110], [175, 105], [100, 24]].forEach(([x, y]) => g.fillText('❤️', x, y));
    g.save(); g.translate(84, 165); g.rotate(0.05); person(g, 'Karen'); g.restore();
    g.save(); g.translate(118, 165); g.rotate(-0.05); person(g, 'Natalio'); g.restore();
    g.lineCap = 'round'; g.lineWidth = 8;
    [['#c3c8d0', [132, 92], [100, 68], [66, 92]], ['#c98e6b', [75, 98], [100, 122], [135, 112]]].forEach(([col, a, m, b]) => {
      g.strokeStyle = col; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...m, ...b); g.stroke();
    });
  }

  // ----- Juego -----
  const LEVELS = { 'Fácil': { speed: 0.75, rate: 1.4, lives: 7 }, 'Normal': { speed: 1, rate: 1, lives: 5 }, 'Difícil': { speed: 1.3, rate: 0.7, lives: 3 } };
  let level = 'Normal', muted = false, records = {};
  try { records = JSON.parse(localStorage.getItem('nk-records')) || {}; } catch (e) {}
  const table = () => ['Natalio', 'Karen'].map(n => {
    const r = records[n] || {};
    return `<p><b>${n}</b>: ${r.games || 0} partidas<br>Récord: ${Object.keys(LEVELS).map(l => `${l} ${r[l] || 0}`).join(', ')}</p>`;
  }).join('');
  const DURATION = 120, PERIOD = 0.34, BOSS_HP = 60;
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
    panel.innerHTML = '<h2>Natalio ❤️ Karen</h2><p>Versión 15</p><p><b>Elige tu personaje y sobrevive 2 minutos</b></p><div class="gRow"></div><div class="gRow" id="gLv"></div><p>Arrastra para moverte. Atrapa 💌. ¡Si te toca un corazón roto, pierdes!</p>' + table();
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
          n: 0, fire: PERIOD, kills: 0, rapid: 0, shield: 0, triple: 0, kami: 8, special: 7, heart: 12, beams: [], hearts: [], gap: 0, broke: false, power: 0, msg: '', msgT: 0, gifts: [], drop: 1, foes: [], booms: [], wave: 0, hp: BOSS_HP, safe: 0, hit: 0, ex: W / 2 };
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  function end() {
    panel.style.display = 'flex';
    const msg = s.lives > 0 ? '¡El amor ganó!' : s.broke ? '💔 Un corazón roto te atrapó' : 'Los celos resistieron…';
    const r = records[who] || (records[who] = {});
    const best = s.score > (r[level] || 0);
    r.games = (r.games || 0) + 1; r[level] = Math.max(r[level] || 0, s.score);
    try { localStorage.setItem('nk-records', JSON.stringify(records)); } catch (e) {}
    panel.innerHTML = `<h2>${msg}</h2><p>${who}, tu puntuación es</p><h2>${s.score}</h2><p>Nivel ${level}${best ? ' · ¡Nuevo récord!' : ''}</p>${table()}<button class="gBtn">Jugar de nuevo</button>`;
    panel.querySelector('button').onclick = menu;
    if (s.lives > 0) {
      const c = document.createElement('canvas'); c.className = 'gHug'; hug(c); panel.prepend(c);
    }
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
    s.rapid -= dt; s.shield -= dt; s.triple -= dt; s.gap -= dt; s.power -= dt; s.msgT -= dt;
    const hurt = () => { if (s.shield <= 0) { s.lives--; s.safe = 1.5; } };
    const boom = (x, y, r) => s.booms.push({ x, y, r, a: 0 });

    if ((s.fire -= dt) <= 0) {
      s.fire += s.rapid > 0 ? PERIOD / 2 : PERIOD;
      s.n++;
      (s.triple > 0 ? [-1, 0, 1] : [0]).forEach(i => s.shots.push({ x: s.x + 28, y: py - 105, vx: i * 90, d: s.power > 0 ? 3 : 1, k: (s.n + i + 3) % 3 }));
    }
    // aparecen nuevos diablillos
    if ((s.wave -= dt) <= 0 && s.foes.length < 6) {
      s.wave = 3 * L.rate;
      for (let i = 0; i < 2; i++)
        s.foes.push({ x: 30 + Math.random() * (W - 60), y: -30 - i * 40, vx: 0, vy: 100, turn: 1.5, kind: Math.floor(Math.random() * 3), carrier: Math.random() < 0.25 });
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

    if ((s.kami -= dt) <= 0) {
      s.kami = 6 * L.rate;
      s.foes.push({ x: 30 + Math.random() * (W - 60), y: 10, vx: 0, vy: 0, kind: 0, kami: true, aim: 1.1 });
    }
    if ((s.heart -= dt) <= 0) {                 // corazón roto: lento, pero mortal
      s.heart = 11 * L.rate;
      const d = Math.hypot(s.x - s.ex, py - 60 - ey) || 1, v = 190 * L.speed;
      s.hearts.push({ x: s.ex, y: ey, vx: (s.x - s.ex) / d * v, vy: (py - 60 - ey) / d * v });
      s.msg = '💔 ¡Corazón roto! ¡Huye!'; s.msgT = 1.5;
    }
    if ((s.special -= dt) <= 0) {
      s.special = 6 * L.rate;
      let k = Math.floor(Math.random() * 3);
      if (k === s.lastK) k = (k + 1) % 3;
      s.lastK = k;
      const v = 170 * L.speed;
      if (k === 0) {                            // anillo
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s.bad.push({ x: s.ex, y: ey, vx: Math.cos(a) * v, vy: Math.sin(a) * v }); }
      } else if (k === 1) {                     // muro con un hueco
        const hole = 60 + Math.random() * (W - 120);
        for (let x = 12; x < W; x += 30) if (Math.abs(x - hole) > 55) s.bad.push({ x, y: 90, vx: 0, vy: v });
      } else s.beams.push({ x: s.x, t: 0 });    // rayo con aviso
      s.msg = ['⭕ ¡Anillo!', '🧱 ¡Busca el hueco!', '⚡ ¡Rayo! ¡Muévete!'][k]; s.msgT = 1.5;
    }

    ground(s.t);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '26px system-ui';

    s.foes.forEach(f => {
      if (f.kami) {                                          // apunta un momento y se lanza
        if ((f.aim -= dt) > 0) { f.vx = (s.x - f.x) * 0.8; f.vy = 70; f.tx = s.x; f.ty = py - 60; }
        else if (!f.go) {
          const d = Math.hypot(f.tx - f.x, f.ty - f.y) || 1, v = 430 * L.speed;
          f.vx = (f.tx - f.x) / d * v; f.vy = (f.ty - f.y) / d * v; f.go = true;
        }
        f.x += f.vx * dt; f.y += f.vy * dt;
        icon('🔥', f.x, f.y - 30, 26); icon('❗', f.x, f.y - 52, 20);
      } else {
      if ((f.turn -= dt) <= 0) {                             // cambia de rumbo
        f.turn = 0.5 + Math.random() * 1.5;
        const a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 100) * L.speed;
        f.vx = Math.cos(a) * v; f.vy = Math.sin(a) * v;
      }
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.x < 25 || f.x > W - 25) { f.vx *= -1; f.x = Math.max(25, Math.min(W - 25, f.x)); }
      if ((f.y < 100 && f.vy < 0) || (f.y > H - 40 && f.vy > 0)) f.vy *= -1;
      }
      foe(f.x, f.y, f.kind, s.t); ctx.font = '26px system-ui';
      if (s.safe <= 0 && Math.abs(f.x - s.x) < 30 && f.y > py - 115 && f.y < py) { hurt(); f.dead = true; boom(f.x, f.y, 30); }
    });
    boss(s.ex, ey, s.t, s.hit > 0);

    s.shots = s.shots.filter(p => {
      p.y -= 460 * dt; p.x += p.vx * dt;
      const f = s.foes.find(f => !f.dead && Math.hypot(f.x - p.x, f.y - p.y) < 24);
      if (f) { f.dead = true; s.score += 20;
        if (f.carrier && s.gap <= 0) s.gap = 5, s.gifts.push({ x: f.x, y: f.y }); boom(f.x, f.y, 30); return false; }
      if (Math.abs(p.x - s.ex) < 55 && Math.abs(p.y - ey) < 40) {
        s.score += 10; s.hit = 0.06; boom(p.x, p.y, 12);
        if ((s.hp -= p.d) <= 0) { s.hp = BOSS_HP; s.score += 500; for (let i = 0; i < 9; i++) boom(s.ex + (i - 4) * 28, ey + (i % 3 - 1) * 30, 50); }
        return false;
      }
      ctx.fillStyle = '#fff';
      if (p.d > 1) oval(ctx, 'rgba(255,230,90,0.6)', p.x, p.y, 20, 20);
      if (p.k === 2) bird(p.x, p.y, s.t); else icon(p.k ? '🌸' : '❤️', p.x, p.y, 26);
      return p.y > -20;
    });
    s.foes = s.foes.filter(f => !f.dead && f.y < H + 30 && f.x > -30 && f.x < W + 30);

    s.beams = s.beams.filter(b => {
      b.t += dt;
      const on = b.t > 1.2;
      box(ctx, on ? 'rgba(255,30,60,0.85)' : 'rgba(255,60,60,0.25)', b.x - 28, 0, 56, H);
      if (on && s.safe <= 0 && Math.abs(s.x - b.x) < 36) hurt();
      return b.t < 1.9;
    });
    s.hearts = s.hearts.filter(h => {
      h.x += h.vx * dt; h.y += h.vy * dt;
      broken(h.x, h.y);
      if (Math.hypot(h.x - s.x, h.y - (py - 60)) < 42) { s.lives = 0; s.broke = true; }
      return h.y < H + 40 && h.y > -40 && h.x > -40 && h.x < W + 40;
    });

    s.bad = s.bad.filter(b => {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (s.safe <= 0 && Math.abs(b.x - s.x) < 22 && b.y > py - 115 && b.y < py) { hurt(); boom(b.x, b.y, 30); return false; }
      oval(ctx, '#ff2d2d', b.x, b.y, 7, 7); oval(ctx, '#ffd9a0', b.x, b.y, 3, 3);
      return b.y < H && b.y > -20;
    });

    s.gifts = s.gifts.filter(g => {
      g.y += 110 * dt;
      if (Math.abs(g.x - s.x) < 40 && g.y > py - 130 && g.y < py + 10) {
        let prize = Math.floor(Math.random() * 4);
        if (prize === s.prev) prize = (prize + 1 + Math.floor(Math.random() * 3)) % 4;
        s.prev = prize;
        if (prize === 0) s.rapid = 7; else if (prize === 1) s.power = 7; else if (prize === 2) s.shield = 7; else s.triple = 8;
        s.msg = ['⚡ ¡Tiro rápido!', '💥 ¡Tiro fuerte!', '💖 ¡Escudo!', '🎆 ¡Tiro triple!'][prize]; s.msgT = 2;
        return false;
      }
      ctx.fillStyle = '#fff'; ctx.font = '34px system-ui';
      icon('💌', g.x, g.y, 34);
      return g.y < H + 20;
    });

    s.booms = s.booms.slice(-20).filter(e => {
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
      shield(s.x, py - 65);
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
