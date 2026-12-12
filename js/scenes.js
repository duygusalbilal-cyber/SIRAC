/* SİRÂC — Prosedürel sinematik sahne motoru (Canvas 2D)
   Her sahne: statik katmanlar (offscreen, bir kez çizilir) + canlı efektler (sis, ışık, parçacık, ateş, dalga, yıldız)
   + kamera hareketi (push/pull/pan/rise/slow). İnsan yüzü veya peygamber tasviri yoktur; insanlar yalnız uzak siluettir. */
const Scenes = (() => {
  const SCENE_NAMES = { gece:"Yıldızlı gece", nur:"Nur / ışık hüzmeleri", firtina:"Fırtına ve gemi", ates:"Ateş", col:"Çöl ve kum tepeleri", deniz:"Deniz", magara:"Dağ ve mağara", "magara-ic":"Mağara içi", dag:"Dağlar", sehir:"Kadim şehir", saray:"Saray ve hazine", mescid:"Kubbe ve minareler", bahce:"Bahçe", kitap:"Işıldayan kitap", safak:"Şafak" };
  function rng(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  function hash(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

  function sky(x, w, h, stops) { const g = x.createLinearGradient(0, 0, 0, h); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  function glow(x, cx, cy, r, color, a = 1) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, color.replace("A", a)); g.addColorStop(1, color.replace("A", 0)); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
  function stars(x, w, h, R, n, maxY = .6) { for (let i = 0; i < n; i++) { const a = R() * .8 + .2; x.fillStyle = `rgba(255,248,230,${a})`; x.beginPath(); x.arc(R() * w, R() * h * maxY, R() * 1.4 + .3, 0, 7); x.fill(); } }
  function ridge(x, w, h, base, amp, color, R, rough = 6, steps = 90) {
    const pts = []; const f = [R() * 3, R() * 3, R() * 3];
    for (let i = 0; i <= steps; i++) { const t = i / steps; let y = base - amp * (0.55 * Math.sin(t * (2 + f[0]) * Math.PI + f[1]) * .5 + .5) - amp * .45 * Math.abs(Math.sin(t * (rough + f[2]) * Math.PI)) - (R() - .5) * amp * .08; pts.push([t * w, y]); }
    x.beginPath(); x.moveTo(0, h); pts.forEach(p => x.lineTo(p[0], p[1])); x.lineTo(w, h); x.closePath(); x.fillStyle = color; x.fill(); return pts;
  }
  function dunes(x, w, h, base, amp, color, R) { x.beginPath(); x.moveTo(0, h); const k = 2 + R() * 2, ph = R() * 6; for (let i = 0; i <= 60; i++) { const t = i / 60; x.lineTo(t * w, base - Math.sin(t * k * Math.PI + ph) * amp - Math.sin(t * 7 + ph) * amp * .25); } x.lineTo(w, h); x.fillStyle = color; x.fill(); }
  function crescent(x, cx, cy, r, col = "#ffe7ad") { glow(x, cx, cy, r * 4, "rgba(255,226,160,A)", .35); const s = Math.ceil(r * 2 + 4), t = mk(s, s), c = t.getContext("2d"); c.beginPath(); c.arc(s / 2, s / 2, r, 0, 7); c.fillStyle = col; c.fill(); c.globalCompositeOperation = "destination-out"; c.beginPath(); c.arc(s / 2 + r * .45, s / 2 - r * .2, r * .88, 0, 7); c.fill(); x.drawImage(t, cx - s / 2, cy - s / 2); }
  function mosque(x, cx, base, s, col, lit) {
    x.fillStyle = col;
    x.fillRect(cx - 120 * s, base - 60 * s, 240 * s, 60 * s);
    const dome = (dx, r, y) => { x.beginPath(); x.arc(cx + dx, base - y, r, Math.PI, 0); x.fill(); x.fillRect(cx + dx - r, base - y, r * 2, y); x.fillRect(cx + dx - 1.5 * s, base - y - r - 14 * s, 3 * s, 14 * s); };
    dome(0, 58 * s, 70 * s); dome(-85 * s, 28 * s, 60 * s); dome(85 * s, 28 * s, 60 * s);
    [-150, 150].forEach(dx => { x.fillRect(cx + dx * s - 6 * s, base - 210 * s, 12 * s, 210 * s); x.beginPath(); x.moveTo(cx + dx * s - 8 * s, base - 210 * s); x.lineTo(cx + dx * s, base - 250 * s); x.lineTo(cx + dx * s + 8 * s, base - 210 * s); x.fill(); x.fillRect(cx + dx * s - 10 * s, base - 150 * s, 20 * s, 5 * s); });
    if (lit) { x.save(); x.fillStyle = "rgba(255,200,110,.85)"; for (let i = -5; i <= 5; i++) { x.beginPath(); x.arc(cx + i * 20 * s, base - 30 * s, 5 * s, Math.PI, 0); x.fillRect(cx + i * 20 * s - 5 * s, base - 30 * s, 10 * s, 14 * s); x.fill(); } x.restore(); }
  }
  function ancientCity(x, w, base, col, R, lit) {
    x.fillStyle = col; let px = -20;
    while (px < w + 20) { const bw = 40 + R() * 90, bh = 40 + R() * 120; x.fillRect(px, base - bh, bw, bh);
      if (R() < .25) { x.beginPath(); x.arc(px + bw / 2, base - bh, bw / 2.2, Math.PI, 0); x.fill(); }
      if (R() < .2) { for (let c = 0; c < 4; c++) x.fillRect(px + c * bw / 4 + 3, base - bh - 30, 6, 30); x.fillRect(px, base - bh - 36, bw, 7); }
      if (lit) { x.save(); for (let k = 0; k < 3; k++) if (R() < .55) { x.fillStyle = `rgba(255,${170 + R() * 50 | 0},90,${.5 + R() * .4})`; x.fillRect(px + 6 + R() * (bw - 16), base - bh + 10 + R() * (bh - 26), 5, 8); } x.restore(); x.fillStyle = col; }
      px += bw + R() * 8; }
  }
  function palm(x, px, base, s, col) { x.strokeStyle = col; x.lineWidth = 5 * s; x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + 15 * s, base - 70 * s, px + 6 * s, base - 130 * s); x.stroke(); x.fillStyle = col; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .55; x.beginPath(); x.moveTo(px + 6 * s, base - 130 * s); x.quadraticCurveTo(px + 6 * s + Math.cos(a) * 50 * s, base - 150 * s + Math.sin(a) * 30 * s, px + 6 * s + Math.cos(a) * 75 * s, base - 120 * s + Math.sin(a) * 10 * s + 30 * s); x.quadraticCurveTo(px + 6 * s + Math.cos(a) * 40 * s, base - 135 * s, px + 6 * s, base - 128 * s); x.fill(); } }
  function figures(x, cx, base, n, s, col, R) { x.fillStyle = col; for (let i = 0; i < n; i++) { const fx = cx + (i - n / 2) * 16 * s + R() * 6 * s, h = (34 + R() * 6) * s; x.beginPath(); x.ellipse(fx, base - h, 4.5 * s, 5.5 * s, 0, 0, 7); x.fill(); x.beginPath(); x.moveTo(fx - 7 * s, base); x.lineTo(fx - 5 * s, base - h + 6 * s); x.lineTo(fx + 5 * s, base - h + 6 * s); x.lineTo(fx + 8 * s, base); x.fill(); } }

  /* statik katman üretimi */
  function build(id, W, H, seed) {
    const R = rng(seed || hash(id));
    const bg = mk(W, H), fg = mk(W, H); const b = bg.getContext("2d"), f = fg.getContext("2d");
    const meta = { horizon: H * .62 };
    switch (id) {
      case "gece": case "mescid": {
        sky(b, W, H, [[0, "#03050c"], [.5, "#0b1640"], [.85, "#2a2340"], [1, "#3a2a2a"]]); stars(b, W, H, R, 420 * W / 1200, .75);
        crescent(b, W * .72, H * .2, Math.min(W, H) * .05);
        ridge(b, W, H, H * .7, H * .12, "#0c1330", R, 4);
        if (id === "mescid") { glow(f, W * .5, H * .66, W * .5, "rgba(255,190,100,A)", .25); mosque(f, W * .5, H * .78, Math.min(W, H) / 640, "#070a16", true); }
        else { ancientCity(f, W, H * .82, "#060914", R, true); }
        f.fillStyle = "#04060d"; f.fillRect(0, H * .82, W, H * .18);
        meta.horizon = H * .7; break; }
      case "nur": {
        sky(b, W, H, [[0, "#070b1e"], [.5, "#1a2350"], [1, "#4a3a2a"]]); stars(b, W, H, R, 150, .5);
        glow(b, W * .5, H * .15, Math.max(W, H) * .7, "rgba(255,225,150,A)", .45);
        ridge(f, W, H, H * .86, H * .1, "#0b0f22", R, 3); meta.rays = true; break; }
      case "safak": {
        sky(b, W, H, [[0, "#0d1840"], [.45, "#6a3d5a"], [.7, "#e88a4c"], [1, "#ffd28a"]]);
        glow(b, W * .5, H * .7, W * .6, "rgba(255,210,130,A)", .7);
        ridge(b, W, H, H * .72, H * .12, "#3b2540", R, 3); ridge(f, W, H, H * .86, H * .14, "#140d1d", R, 5); meta.rays = true; break; }
      case "firtina": {
        sky(b, W, H, [[0, "#05070c"], [.5, "#1b2433"], [1, "#2b3544"]]);
        for (let i = 0; i < 14; i++) { b.fillStyle = `rgba(40,50,66,${.4 + R() * .4})`; b.beginPath(); b.ellipse(R() * W, R() * H * .45, W * (.15 + R() * .25), H * .05, 0, 0, 7); b.fill(); }
        meta.sea = { y: H * .66, col: "#0c1420" }; meta.ship = true; meta.rain = true; meta.lightning = true; break; }
      case "deniz": {
        sky(b, W, H, [[0, "#0a1330"], [.55, "#2c4a72"], [1, "#9cb6c8"]]); glow(b, W * .5, H * .3, W * .5, "rgba(255,240,200,A)", .3);
        ridge(b, W, H, H * .6, H * .05, "#1c2b48", R, 3);
        meta.sea = { y: H * .6, col: "#0e2440" }; meta.part = true; break; }
      case "col": {
        sky(b, W, H, [[0, "#1a2a5a"], [.55, "#c98b55"], [1, "#f3c98a"]]); glow(b, W * .7, H * .45, W * .35, "rgba(255,230,170,A)", .9);
        b.beginPath(); b.arc(W * .7, H * .45, Math.min(W, H) * .06, 0, 7); b.fillStyle = "#fff1cf"; b.fill();
        dunes(b, W, H, H * .66, H * .05, "#b77a48", R); dunes(f, W, H, H * .78, H * .06, "#8f5a34", R); dunes(f, W, H, H * .9, H * .05, "#5e3a22", R);
        palm(f, W * .12, H * .92, Math.min(W, H) / 700, "#2b1a10"); palm(f, W * .2, H * .93, Math.min(W, H) / 900, "#2b1a10");
        meta.dust = true; break; }
      case "ates": {
        sky(b, W, H, [[0, "#0a0505"], [.6, "#3a1208"], [1, "#7a2a0c"]]); stars(b, W, H, R, 60, .3);
        ancientCity(b, W, H * .7, "#1a0806", R, false); f.fillStyle = "#0b0302"; f.fillRect(0, H * .86, W, H * .14);
        meta.fire = { x: W * .5, y: H * .88, w: W * .55 }; meta.embers = true; break; }
      case "magara": case "dag": {
        sky(b, W, H, [[0, "#05070f"], [.6, "#17223f"], [1, "#2c3352"]]); stars(b, W, H, R, 260, .55); crescent(b, W * .25, H * .16, Math.min(W, H) * .035);
        ridge(b, W, H, H * .55, H * .25, "#141c34", R, 5); ridge(b, W, H, H * .68, H * .2, "#0e1428", R, 7);
        ridge(f, W, H, H * .9, H * .32, "#070a16", R, 4);
        if (id === "magara") { const cx = W * .52, cy = H * .74, r = Math.min(W, H) * .11; f.save(); glow(f, cx, cy, r * 2.2, "rgba(255,190,110,A)", .18); f.fillStyle = "#010103"; f.beginPath(); f.ellipse(cx, cy, r, r * 1.25, 0, Math.PI, 0); f.lineTo(cx + r, cy + r * .5); f.lineTo(cx - r, cy + r * .5); f.fill(); f.restore(); meta.caveGlow = { cx, cy, r }; }
        meta.fog = true; break; }
      case "magara-ic": {
        b.fillStyle = "#040306"; b.fillRect(0, 0, W, H);
        glow(b, W * .5, H * .1, W * .7, "rgba(255,210,140,A)", .35);
        for (let i = 0; i < 40; i++) { b.fillStyle = `rgba(${30 + R() * 30},${22 + R() * 20},${20 + R() * 20},.9)`; b.beginPath(); b.ellipse(R() * W, R() < .5 ? R() * H * .3 : H - R() * H * .3, W * (.08 + R() * .2), H * (.05 + R() * .1), R() * 3, 0, 7); b.fill(); }
        // sığınmış kişiler: yalnız uzak, yüzsüz siluetler (uyuyan)
        f.fillStyle = "#0b0807"; for (let i = 0; i < 4; i++) { f.beginPath(); f.ellipse(W * (.3 + i * .13), H * .8, W * .055, H * .018, 0, 0, 7); f.fill(); }
        f.fillStyle = "#060404"; f.fillRect(0, H * .82, W, H * .18);
        meta.rays = true; meta.dust = true; break; }
      case "sehir": {
        sky(b, W, H, [[0, "#0a0f26"], [.6, "#3a2c4a"], [1, "#a2643c"]]); glow(b, W * .3, H * .6, W * .5, "rgba(255,170,90,A)", .35);
        ancientCity(b, W, H * .72, "#2a1d2c", R, false); ancientCity(f, W, H * .86, "#0d0a12", R, true);
        figures(f, W * .62, H * .86, 5, Math.min(W, H) / 700, "#08060b", R);
        f.fillStyle = "#07050a"; f.fillRect(0, H * .86, W, H * .14); meta.dust = true; break; }
      case "saray": {
        sky(b, W, H, [[0, "#0b0a18"], [.7, "#2b1a10"], [1, "#4a2c10"]]);
        for (let i = 0; i < 9; i++) { const px = W * (i + .5) / 9; b.fillStyle = "#1b120a"; b.fillRect(px - W * .02, H * .1, W * .04, H * .75); glow(b, px, H * .4, W * .08, "rgba(255,190,90,A)", .12); }
        b.fillStyle = "#120c07"; b.fillRect(0, H * .08, W, H * .05);
        for (let i = 0; i < 160; i++) { const cx = W * .5 + (R() - .5) * W * .7, cy = H * .9 - R() * R() * H * .22; f.fillStyle = `rgba(${220 + R() * 35 | 0},${160 + R() * 50 | 0},60,${.6 + R() * .4})`; f.beginPath(); f.ellipse(cx, cy, 6 + R() * 6, 3 + R() * 2, 0, 0, 7); f.fill(); }
        glow(f, W * .5, H * .85, W * .4, "rgba(255,200,90,A)", .25); meta.dust = true; break; }
      case "bahce": {
        sky(b, W, H, [[0, "#173a5a"], [.6, "#6fa0a0"], [1, "#d6e2b0"]]); glow(b, W * .5, H * .2, W * .6, "rgba(255,245,210,A)", .5);
        for (let i = 0; i < 26; i++) { const tx = R() * W, ty = H * (.55 + R() * .2), r = W * (.04 + R() * .07); b.fillStyle = `rgb(${20 + R() * 25 | 0},${60 + R() * 40 | 0},${40 + R() * 20 | 0})`; b.beginPath(); b.arc(tx, ty, r, 0, 7); b.fill(); }
        f.fillStyle = "#123020"; f.fillRect(0, H * .76, W, H * .24);
        f.fillStyle = "rgba(140,200,230,.55)"; f.beginPath(); f.moveTo(W * .45, H); f.quadraticCurveTo(W * .5, H * .85, W * .62, H * .76); f.lineTo(W * .66, H * .76); f.quadraticCurveTo(W * .58, H * .88, W * .62, H); f.fill();
        palm(f, W * .85, H * .95, Math.min(W, H) / 650, "#0b1f14"); meta.rays = true; break; }
      case "kitap": {
        b.fillStyle = "#04050b"; b.fillRect(0, 0, W, H); glow(b, W * .5, H * .55, Math.max(W, H) * .6, "rgba(60,80,160,A)", .3);
        const s = Math.min(W, H) / 600, cx = W * .5, cy = H * .62;
        glow(f, cx, cy - 40 * s, 280 * s, "rgba(255,215,140,A)", .55);
        f.fillStyle = "#3a2210"; f.beginPath(); f.moveTo(cx - 230 * s, cy + 70 * s); f.lineTo(cx, cy + 40 * s); f.lineTo(cx + 230 * s, cy + 70 * s); f.lineTo(cx + 210 * s, cy + 90 * s); f.lineTo(cx, cy + 62 * s); f.lineTo(cx - 210 * s, cy + 90 * s); f.fill();
        ["#f6e6c4", "#efd9ae"].forEach((c, k) => { f.fillStyle = c; f.beginPath(); const d = k ? 1 : -1; f.moveTo(cx, cy + 40 * s); f.quadraticCurveTo(cx + d * 100 * s, cy - 20 * s, cx + d * 220 * s, cy + 10 * s); f.lineTo(cx + d * 220 * s, cy + 70 * s); f.quadraticCurveTo(cx + d * 100 * s, cy + 40 * s, cx, cy + 50 * s); f.fill(); });
        f.strokeStyle = "rgba(120,80,30,.45)"; f.lineWidth = 2 * s; for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const d = k ? 1 : -1; f.beginPath(); f.moveTo(cx + d * 30 * s, cy + (2 + i * 8) * s); f.lineTo(cx + d * 200 * s, cy + (18 + i * 8) * s); f.stroke(); }
        meta.rays = true; meta.dust = true; break; }
      default: return build("gece", W, H, seed);
    }
    return { bg, fg, meta, R: rng((seed || 7) + 99) };
  }

  /* dinamik efektler */
  function waves(x, W, H, sea, t, part) {
    const y0 = sea.y; x.fillStyle = sea.col; x.fillRect(0, y0, W, H - y0);
    for (let k = 0; k < 7; k++) { const yy = y0 + (H - y0) * (k / 7); x.strokeStyle = `rgba(160,200,230,${.05 + k * .02})`; x.lineWidth = 1 + k * .5; x.beginPath();
      for (let i = 0; i <= 60; i++) { const xx = i / 60 * W; const yv = yy + Math.sin(i * .5 + t * (1.2 + k * .2) + k) * (2 + k * 1.8); i ? x.lineTo(xx, yv) : x.moveTo(xx, yv); } x.stroke(); }
    if (part) { // yarılmış deniz: ortada açılan koridor ve su duvarları
      const open = Math.min(1, t / 4) * W * .14; const cx = W * .5;
      const g = x.createLinearGradient(cx - open, 0, cx + open, 0); g.addColorStop(0, "rgba(30,70,110,.95)"); g.addColorStop(.5, "rgba(200,170,120,.9)"); g.addColorStop(1, "rgba(30,70,110,.95)");
      x.fillStyle = g; x.beginPath(); x.moveTo(cx - open * .3, y0); x.lineTo(cx + open * .3, y0); x.lineTo(cx + open, H); x.lineTo(cx - open, H); x.fill();
      [-1, 1].forEach(d => { const wg = x.createLinearGradient(0, y0 - H * .2, 0, H); wg.addColorStop(0, "rgba(160,210,240,.0)"); wg.addColorStop(.3, "rgba(80,140,190,.8)"); wg.addColorStop(1, "rgba(10,40,70,1)"); x.fillStyle = wg; x.beginPath(); x.moveTo(cx + d * open * .3, y0); x.quadraticCurveTo(cx + d * open * .5, y0 - H * .22 * Math.min(1, t / 4), cx + d * open * 1.4, y0 - H * .18 * Math.min(1, t / 4)); x.lineTo(cx + d * open * 2.2, H); x.lineTo(cx + d * open, H); x.fill(); });
    }
  }
  function ship(x, W, H, sea, t) { const s = Math.min(W, H) / 600, cx = W * .5 + Math.sin(t * .4) * 10 * s, cy = sea.y + 8 * s + Math.sin(t * 1.3) * 6 * s; x.save(); x.translate(cx, cy); x.rotate(Math.sin(t * 1.1) * .04); x.fillStyle = "#060809"; x.beginPath(); x.moveTo(-180 * s, -30 * s); x.lineTo(180 * s, -30 * s); x.lineTo(140 * s, 20 * s); x.lineTo(-140 * s, 20 * s); x.fill(); x.fillRect(-110 * s, -80 * s, 220 * s, 50 * s); x.beginPath(); x.moveTo(-125 * s, -80 * s); x.lineTo(0, -120 * s); x.lineTo(125 * s, -80 * s); x.fill(); x.fillStyle = "rgba(255,190,100,.7)"; for (let i = -3; i <= 3; i++) x.fillRect(i * 28 * s - 4 * s, -62 * s, 8 * s, 8 * s); x.restore(); }
  function fire(x, W, H, F, t, R) { x.save(); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 70; i++) { const u = (i * 37 % 70) / 70; const ph = (t * (1.2 + u) + u * 10) % 1; const fx = F.x + (u - .5) * F.w + Math.sin(t * 3 + i) * 10; const fy = F.y - ph * H * .42; const r = (1 - ph) * W * .05 + 6; const g = x.createRadialGradient(fx, fy, 0, fx, fy, r); g.addColorStop(0, `rgba(255,${200 - ph * 120 | 0},80,${(1 - ph) * .55})`); g.addColorStop(1, "rgba(255,80,0,0)"); x.fillStyle = g; x.fillRect(fx - r, fy - r, r * 2, r * 2); } glow(x, F.x, F.y - H * .1, W * .5, "rgba(255,120,40,A)", .25 + Math.sin(t * 9) * .04); x.restore(); }
  function rays(x, W, H, t) { x.save(); x.globalCompositeOperation = "lighter"; for (let i = 0; i < 7; i++) { const a = -0.5 + i * .17 + Math.sin(t * .3 + i) * .03; x.fillStyle = `rgba(255,225,160,${.035 + .02 * Math.sin(t * .8 + i * 2)})`; x.beginPath(); x.moveTo(W * .5, -H * .1); x.lineTo(W * .5 + Math.tan(a) * H * 1.3 - W * .04, H * 1.2); x.lineTo(W * .5 + Math.tan(a) * H * 1.3 + W * .04, H * 1.2); x.fill(); } x.restore(); }
  function fog(x, W, H, t, y = .72, col = "200,210,240") { for (let i = 0; i < 4; i++) { const yy = H * (y + i * .06), off = ((t * 18 * (i + 1)) % W); const g = x.createLinearGradient(0, yy - H * .06, 0, yy + H * .06); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.5, `rgba(${col},${.07 - i * .01})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(-off, yy - H * .06, W * 2, H * .12); } }
  function motes(x, W, H, t, n, col, up) { for (let i = 0; i < n; i++) { const sx = (i * 97.13 % 1000) / 1000, sy = (i * 53.71 % 1000) / 1000, sp = .01 + (i % 7) * .004; let yy = up ? (sy - t * sp * 3) % 1 : sy + Math.sin(t * .5 + i) * .01; if (yy < 0) yy += 1; const xx = (sx + Math.sin(t * .3 + i) * .02 + 1) % 1; const a = (.3 + .7 * Math.abs(Math.sin(t * .9 + i))) * .7; x.fillStyle = `rgba(${col},${a})`; x.beginPath(); x.arc(xx * W, yy * H, 1 + (i % 3), 0, 7); x.fill(); } }
  function rain(x, W, H, t) { x.strokeStyle = "rgba(180,200,230,.25)"; x.lineWidth = 1; x.beginPath(); for (let i = 0; i < 160; i++) { const sx = (i * 73.7 % 1000) / 1000 * W, sy = ((i * 41.3 % 1000) / 1000 * H + t * 900) % H; x.moveTo(sx, sy); x.lineTo(sx - 6, sy + 22); } x.stroke(); }
  function vignette(x, W, H) { const g = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .75); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.72)"); x.fillStyle = g; x.fillRect(0, 0, W, H); }

  const cache = new Map();
  function get(id, W, H, seed) { const k = id + W + "x" + H + ":" + (seed || 0); if (!cache.has(k)) { if (cache.size > 24) cache.delete(cache.keys().next().value); cache.set(k, build(id, Math.round(W * 1.2), Math.round(H * 1.2), seed)); } return cache.get(k); }

  /* Ana çizim: t = sahne içi saniye, p = 0..1 ilerleme */
  function draw(x, W, H, id, t, p, cam = "push", seed = 0, image = null) {
    const L = get(id, W, H, seed), m = L.meta;
    const BW = L.bg.width, BH = L.bg.height;
    let sc = 1, dx = 0, dy = 0; const e = p * p * (3 - 2 * p);
    if (cam === "push") sc = 1 + e * .14; else if (cam === "pull") sc = 1.14 - e * .14; else if (cam === "slow") sc = 1 + e * .05;
    else if (cam === "pan") dx = (e - .5) * W * .12; else if (cam === "rise") { dy = (.5 - e) * H * .1; sc = 1.03; }
    x.save(); x.fillStyle = "#000"; x.fillRect(0, 0, W, H);
    x.translate(W / 2, H / 2); x.scale(sc, sc);
    if (image) { // üretilmiş görsel varsa Ken Burns
      const r = Math.max(W / image.width, H / image.height) * 1.16; // pan/rise hareketinde kenarda siyah boşluk kalmasın x.drawImage(image, -image.width * r / 2 + dx, -image.height * r / 2 + dy, image.width * r, image.height * r);
      x.globalCompositeOperation = "soft-light"; x.fillStyle = "rgba(255,190,110,.18)"; x.fillRect(-W, -H, W * 2, H * 2); x.globalCompositeOperation = "source-over";
    } else {
      x.drawImage(L.bg, -BW / 2 + dx * .5, -BH / 2 + dy * .5);
      x.translate(-W / 2, -H / 2);
      const ox = (W - BW) / 2, oy = (H - BH) / 2;
      x.save(); x.translate(ox + dx * .5, oy + dy * .5);
      if (m.sea) waves(x, BW, BH, m.sea, t, m.part);
      if (m.ship) ship(x, BW, BH, m.sea, t);
      x.restore();
      x.drawImage(L.fg, ox + dx, oy + dy);
      if (m.fire) { x.save(); x.translate(ox + dx, oy + dy); fire(x, BW, BH, m.fire, t, L.R); x.restore(); }
      if (m.caveGlow) { x.save(); x.translate(ox + dx, oy + dy); glow(x, m.caveGlow.cx, m.caveGlow.cy, m.caveGlow.r * 1.6, "rgba(255,200,120,A)", .12 + .05 * Math.sin(t * 2)); x.restore(); }
      x.translate(W / 2, H / 2);
    }
    x.restore();
    if (m.rays) rays(x, W, H, t);
    if (m.fog) fog(x, W, H, t);
    if (m.dust) motes(x, W, H, t, 40, "255,225,170", false);
    if (m.embers) motes(x, W, H, t, 60, "255,150,60", true);
    if (m.rain) rain(x, W, H, t);
    if (m.lightning) { const f = (Math.sin(t * 1.7) + Math.sin(t * 4.3)) > 1.82; if (f) { x.fillStyle = "rgba(220,230,255,.35)"; x.fillRect(0, 0, W, H); } }
    if (id === "gece" || id === "magara" || id === "dag") motes(x, W, H * .5, t * .2, 20, "255,250,235", false);
    vignette(x, W, H);
  }

  /* Küçük resim (kartlar için statik kare) */
  function thumb(canvas, id, seed = 0, t = 2) {
    const r = canvas.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio || 1);
    const W = Math.max(160, Math.round((r.width || 240) * dpr)), H = Math.max(90, Math.round((r.height || 135) * dpr));
    canvas.width = W; canvas.height = H; draw(canvas.getContext("2d"), W, H, id, t, .5, "slow", seed);
  }

  return { draw, thumb, SCENE_NAMES, hash };
})();
