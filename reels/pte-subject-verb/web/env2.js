// ---------- classroom / exam props for the PTE reel ----------
const GREEN = '#2fa35a', RED = '#e0392f', BLUE = '#2f63c9', ORANGE = '#f08a24', PEN = '#2b2633';

function classroomBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .25);
  const g = ctx.createLinearGradient(0, -300, 0, 1200); g.addColorStop(0, o.wallTop || '#ffcf6e'); g.addColorStop(1, o.wallBot || '#ffe6a8');
  ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4080, 4500);
  // wallpaper stripes
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (let x = -1500; x < 2600; x += 120) ctx.fillRect(x, -1500, 50, 4500);
  if (o.window !== false) {
    const wx = o.winX || -40, wy = 200;
    rrect(ctx, wx, wy, 240, 320, 14); fillStroke(ctx, '#8fd2f5', 8);
    ctx.save(); rrect(ctx, wx, wy, 240, 320, 14); ctx.clip(); drawCloud(ctx, wx + 110 + Math.sin(t * .3) * 20, wy + 120, 55, 2); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(wx + 20, wy, 30, 320); ctx.restore();
    line(ctx, wx + 120, wy, wx + 120, wy + 320, 8); line(ctx, wx, wy + 160, wx + 240, wy + 160, 8);
  }
  applyCam(ctx, cam, .6);
  // floor
  const fy = o.floorY || 1170;
  ctx.fillStyle = '#d98b4e'; ctx.fillRect(-1500, fy, 4080, 1500);
  ctx.strokeStyle = 'rgba(90,40,20,.25)'; ctx.lineWidth = 5; for (let y = fy + 60; y < fy + 1200; y += 90) { ctx.beginPath(); ctx.moveTo(-1500, y); ctx.lineTo(2600, y); ctx.stroke(); }
  rrect(ctx, -1500, fy - 26, 4080, 30, 4); fillStroke(ctx, '#f6f1e8', 6);
  applyCam(ctx, cam, 1);
}
function whiteboard(ctx, x, y, w, h) {
  // shadow, frame, surface, tray
  rrect(ctx, x + 14, y + 18, w, h, 20); ctx.fillStyle = 'rgba(60,30,10,.18)'; ctx.fill();
  rrect(ctx, x, y, w, h, 20); fillStroke(ctx, '#c9cfd8', 8);
  rrect(ctx, x + 22, y + 22, w - 44, h - 44, 10); fillStroke(ctx, '#ffffff', 5);
  ctx.save(); rrect(ctx, x + 22, y + 22, w - 44, h - 44, 10); ctx.clip();
  ctx.fillStyle = 'rgba(200,225,255,.35)'; ctx.beginPath(); ctx.moveTo(x + w * .55, y); ctx.lineTo(x + w * .7, y); ctx.lineTo(x + w * .45, y + h); ctx.lineTo(x + w * .3, y + h); ctx.fill();
  ctx.restore();
  rrect(ctx, x + w * .15, y + h - 6, w * .7, 26, 8); fillStroke(ctx, '#aab2bd', 6);
  rrect(ctx, x + w * .6, y + h - 22, 70, 18, 6); fillStroke(ctx, RED, 4);
  rrect(ctx, x + w * .6 + 85, y + h - 22, 70, 18, 6); fillStroke(ctx, BLUE, 4);
}
// pop-in text: scale with backOut from time t0
function popText(ctx, str, x, y, size, col, lt, t0, align = 'center', font = 'Poppins') {
  if (lt < t0) return;
  const k = clamp((lt - t0) / .22), sc = .4 + .6 * backOut(k);
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 3);
  text(ctx, str, 0, 0, size, col, INK, 0, font, 700, align); ctx.restore();
}
// lay words out on one line, centred; returns [{w, x, cx, wd}]
function layWords(ctx, words, cx, size) {
  ctx.font = `700 ${size}px Poppins`;
  const sp = ctx.measureText(' ').width;
  const ws = words.map(w => ctx.measureText(w).width);
  const total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let x = cx - total / 2; return words.map((w, i) => { const r = { w, x, cx: x + ws[i] / 2, wd: ws[i] }; x += ws[i] + sp; return r; });
}
function drawWordsTimed(ctx, laid, y, size, lt, times, colOf) {
  laid.forEach((L, i) => { const c = colOf ? colOf(L.w, i) : PEN; if (c === null) return; popText(ctx, L.w, L.cx, y, size, c, lt, times ? times[i] : -1); });
}
// hand-drawn ring around a word (progress p 0..1)
function ringWord(ctx, cx, cy, rx, ry, p, col = GREEN) {
  if (p <= 0) return;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, -.05, -Math.PI * .6, -Math.PI * .6 + TAU * 1.08 * p);
  ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke();
}
function strikeWord(ctx, x0, x1, y, p, col = '#8a8592') { if (p <= 0) return; line(ctx, x0 - 8, y + 4, lerp(x0 - 8, x1 + 8, p), y - 4, 10, col); }
function redX(ctx, x, y, r, k) {
  if (k <= 0) return; const s = backOut(clamp(k)) * r;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.08); ctx.globalAlpha *= .85;
  for (const a of [1, -1]) { line(ctx, -s * a, -s, s * a, s, r * .42, INK); }
  for (const a of [1, -1]) { line(ctx, -s * a, -s, s * a, s, r * .3, RED); }
  ctx.restore();
}
function checkMark(ctx, x, y, r, k, col = GREEN) {
  if (k <= 0) return; const p = clamp(k);
  const pts = [[-r * .8, 0], [-r * .2, r * .6], [r, -r * .7]];
  const tot = 2; const seg = p * tot;
  const draw = (w, c) => { ctx.beginPath(); ctx.moveTo(x + pts[0][0], y + pts[0][1]);
    const a = Math.min(seg, 1); ctx.lineTo(x + lerp(pts[0][0], pts[1][0], a), y + lerp(pts[0][1], pts[1][1], a));
    if (seg > 1) { const b = seg - 1; ctx.lineTo(x + lerp(pts[1][0], pts[2][0], b), y + lerp(pts[1][1], pts[2][1], b)); }
    ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  draw(r * .42, INK); draw(r * .3, col);
}
function drawDesk(ctx, x, y, w) {
  // top surface at y
  for (const lx of [x - w / 2 + 40, x + w / 2 - 60]) { rrect(ctx, lx, y + 20, 22, 260, 6); fillStroke(ctx, '#7a4a2a', 6); }
  rrect(ctx, x - w / 2, y, w, 40, 10); fillStroke(ctx, '#b06a38', 7);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x - w / 2 + 10, y + 6, w - 20, 8);
}
// monitor: screen drawn by cb(ctx, sx, sy, sw, sh)
function drawMonitor(ctx, x, y, sw, sh, cb) {
  rrect(ctx, x - 30, y + sh / 2 + 10, 60, 110, 8); fillStroke(ctx, '#55505e', 6);
  rrect(ctx, x - 110, y + sh / 2 + 110, 220, 26, 10); fillStroke(ctx, '#55505e', 6);
  rrect(ctx, x - sw / 2 - 24, y - sh / 2 - 24, sw + 48, sh + 48, 22); fillStroke(ctx, '#3b3742', 7);
  rrect(ctx, x - sw / 2, y - sh / 2, sw, sh, 8); ctx.fillStyle = '#f7fbff'; ctx.fill();
  ctx.save(); rrect(ctx, x - sw / 2, y - sh / 2, sw, sh, 8); ctx.clip(); cb && cb(ctx, x - sw / 2, y - sh / 2, sw, sh);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.moveTo(x - sw / 2 + sw * .6, y - sh / 2); ctx.lineTo(x - sw / 2 + sw * .75, y - sh / 2); ctx.lineTo(x - sw / 2 + sw * .5, y + sh / 2); ctx.lineTo(x - sw / 2 + sw * .35, y + sh / 2); ctx.fill();
  ctx.restore();
}
function drawKeyboard(ctx, x, y, w) {
  rrect(ctx, x - w / 2, y - 22, w, 30, 8); fillStroke(ctx, '#e9e6ee', 5);
  for (let i = 0; i < 9; i++) { rrect(ctx, x - w / 2 + 14 + i * (w - 28) / 9, y - 16, (w - 28) / 9 - 6, 8, 2); ctx.fillStyle = '#b9b4c2'; ctx.fill(); }
}
function scoreBadge(ctx, x, y, r, val, col, label = 'score') {
  circle(ctx, x + 8, y + 10, r); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  circle(ctx, x, y, r); fillStroke(ctx, col, r * .08);
  circle(ctx, x, y, r * .8); ctx.lineWidth = r * .04; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke();
  text(ctx, String(Math.round(val)), x, y + r * .08, r * .78, '#fff', INK, r * .1);
  text(ctx, String(Math.round(val)), x, y + r * .08, r * .78, '#fff');
  text(ctx, label, x, y - r * .55, r * .2, '#fff');
}
function paperCard(ctx, x, y, w, h, rot = 0) {
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(rot); ctx.translate(-w / 2, -h / 2);
  rrect(ctx, 12, 16, w, h, 16); ctx.fillStyle = 'rgba(60,30,10,.2)'; ctx.fill();
  rrect(ctx, 0, 0, w, h, 16); fillStroke(ctx, '#fffdf6', 7);
  ctx.strokeStyle = 'rgba(80,140,220,.25)'; ctx.lineWidth = 3; for (let ly = 90; ly < h - 20; ly += 70) { ctx.beginPath(); ctx.moveTo(24, ly); ctx.lineTo(w - 24, ly); ctx.stroke(); }
  line(ctx, 70, 10, 70, h - 10, 3, 'rgba(230,80,80,.45)');
  ctx.restore();
}
function clipboard(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -110, -140, 220, 290, 18); fillStroke(ctx, '#b0703c', 7);
  rrect(ctx, -88, -112, 176, 240, 8); fillStroke(ctx, '#fff', 5);
  rrect(ctx, -50, -160, 100, 44, 12); fillStroke(ctx, '#9aa3ae', 6);
  for (let i = 0; i < 4; i++) { circle(ctx, -60, -70 + i * 52, 9); fillStroke(ctx, GREEN, 4); line(ctx, -38, -70 + i * 52, 60 - (i % 2) * 25, -70 + i * 52, 9, '#c7c2cf'); }
  ctx.restore();
}
function flash(ctx, a, col = '#fff') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
