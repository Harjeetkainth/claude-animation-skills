// ---------- PTE tip: subject-verb agreement ----------
const STUDENT = { cols: PAL.blue, hat: 'none', belt: false, blush: true };
const TEACHER = { cols: PAL.purple, hat: 'none', belt: false };
const FRIEND1 = { cols: PAL.red, hat: 'none', belt: false };
const FRIEND2 = { cols: PAL.green, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (lt, ts) => ts.some(b => lt > b && lt < b + .12) ? 1 : 0;
const SENT1 = ['The', 'list', 'of', 'items'], SENT2 = ['are', 'on', 'the', 'desk.'];

const SHOTS = [];
// A: hook. typing a PTE essay, the score drops on "points"
SHOTS.push({ start: 0, end: 3.9, tr: 'whip', draw(ctx, lt, t) {
  const hit = 2.3; const hh = handheld(t, 3); const sk = lt > hit && lt < hit + .35 ? shake(lt * 3, 14 * (1 - (lt - hit) / .35), 3) : [0, 0];
  const cam = { x: 560 + hh[0] + sk[0], y: 900 + hh[1] + sk[1], z: 1.04 + lt * .03, r: Math.sin(t * .5) * .005 };
  classroomBG(ctx, t, cam, { winX: -200 });
  applyCam(ctx, cam, 1);
  drawDesk(ctx, 600, 1010, 860);
  const score = kf(lt, [[hit, 79], [hit + .5, 65, easeOut]]);
  drawMonitor(ctx, 640, 640, 600, 400, (c, x, y, w, h) => {
    c.fillStyle = '#2f63c9'; c.fillRect(x, y, w, 70); text(c, 'PTE practice: Write Essay', x + 24, y + 36, 30, '#fff', INK, 0, 'Poppins', 700, 'left');
    // typed lines
    const typed = clamp(lt / 1.6);
    for (let i = 0; i < 4; i++) { const ww = (w - 260) * clamp(typed * 4 - i); if (ww > 0) { rrect(c, x + 30, y + 110 + i * 52, ww, 18, 6); c.fillStyle = '#c9c4d4'; c.fill(); } }
    // the slip: a red squiggle under the last line
    if (lt > 1.1) { const p = clamp((lt - 1.1) / .3); c.beginPath(); for (let k = 0; k <= 40 * p; k++) { const px = x + 30 + k * 6, py = y + 285 + Math.sin(k * 1.4) * 6; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.lineWidth = 5; c.strokeStyle = RED; c.stroke(); }
  });
  scoreBadge(ctx, 880, 420, 96 * (1 + (lt > hit && lt < hit + .3 ? .15 * Math.sin((lt - hit) / .3 * Math.PI) : 0)), score, score < 78 ? RED : GREEN);
  if (lt > hit) { const k = clamp((lt - hit) / .9); ctx.save(); ctx.globalAlpha = 1 - k; text(ctx, '-14', 880, 290 - k * 80, 64, RED, INK, 10); text(ctx, '-14', 880, 290 - k * 80, 64, RED); ctx.restore(); burst(ctx, 880, 420, 160 * clamp((lt - hit) / .12) * (1 - clamp((lt - hit - .2) / .2)), 12, '#ffd23a', 4); }
  drawKeyboard(ctx, 600, 1000, 380);
  const typing = lt < 2.2;
  const tap = typing ? Math.sin(lt * 26) * .02 : 0;
  const shocked = lt > hit;
  drawStick(ctx, C(STUDENT, { x: 230, y: 1235, s: 430, armLen: 1.25,
    arms: shocked ? { L: [2.6, .3], R: [2.6, .3] } : { L: { ik: [.48, -.52 + tap], bend: -1 }, R: { ik: [.6, -.5 - tap], bend: -1 } },
    lean: shocked ? -.05 : .04, headTilt: shocked ? -.05 : .03,
    face: shocked ? { eyes: 'wide', mouth: 'o', browUp: 1, look: [.4, -.4] } : { eyes: 'normal', look: [.8, -.2], mouth: lt > 1.2 ? 'flat' : 'smile', blink: blinkAt(lt, [.7]) } }));
  if (shocked) sweat(ctx, 330, 860, 30, clamp((lt - hit - .1) / .2));
} });
// B: teacher names it
SHOTS.push({ start: 3.9, end: 6.25, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1 + lt * .03, r: 0 };
  classroomBG(ctx, t, cam, { window: false });
  applyCam(ctx, cam, 1);
  whiteboard(ctx, 90, 260, 900, 640);
  const L = t => t - 3.9;
  popText(ctx, 'subject', 300, 470, 96, BLUE, lt, L(4.72));
  popText(ctx, '+', 540, 470, 90, PEN, lt, L(4.95));
  popText(ctx, 'verb', 780, 470, 96, ORANGE, lt, L(5.12));
  if (lt > L(5.52)) {
    const p = clamp((lt - L(5.52)) / .35);
    ctx.beginPath(); ctx.moveTo(330, 560); ctx.quadraticCurveTo(540, 700, lerp(330, 740, p) , 560); ctx.lineWidth = 0;
    ctx.beginPath(); for (let k = 0; k <= 30 * p; k++) { const u = k / 30; const px = lerp(330, 740, u), py = 560 + Math.sin(u * Math.PI) * 90; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 10; ctx.strokeStyle = GREEN; ctx.lineCap = 'round'; ctx.stroke();
    popText(ctx, 'must agree', 540, 730, 78, GREEN, lt, L(5.62));
  }
  const point = lt > .6;
  drawStick(ctx, C(TEACHER, { x: 860, y: 1240, s: 400, flip: -1,
    arms: { L: [.3, -.1], R: point ? { ik: [.42, -.98 + Math.sin(lt * 3) * .02], bend: 1 } : [.4, -.3] }, armLen: 1.3,
    face: { eyes: 'normal', mouth: lt > 1.4 ? 'grin' : 'smile', look: [-.6, -.3], browUp: lt > 1.4 ? .6 : 0, blink: blinkAt(lt, [.3]) } }));
} });
// C: read the sentence, word by word
const boardSentence = (ctx, lt, base, opts = {}) => {
  const l1 = layWords(ctx, SENT1, 540, 104), l2 = layWords(ctx, SENT2, 540, 104);
  const T1 = [7.28, 7.36, 7.6, 7.76].map(x => x - base), T2 = [8.24, 8.4, 8.56, 8.72].map(x => x - base);
  drawWordsTimed(ctx, l1, 470, 104, lt, opts.instant ? null : T1, opts.col1);
  drawWordsTimed(ctx, l2, 640, 104, lt, opts.instant ? null : T2, opts.col2);
  return { l1, l2 };
};
SHOTS.push({ start: 6.25, end: 9.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 860 + hh[1], z: 1.02 + lt * .025, r: 0 };
  classroomBG(ctx, t, cam, { window: false });
  applyCam(ctx, cam, 1);
  whiteboard(ctx, 60, 230, 960, 620);
  popText(ctx, 'read this:', 160, 330, 54, '#8a8592', lt, 6.4 - 6.25, 'left');
  boardSentence(ctx, lt, 6.25);
  drawStick(ctx, C(STUDENT, { x: 210, y: 1250, s: 380, headTilt: Math.sin(lt * 2) * .04,
    arms: { L: [.3, -.1], R: [.9, -2.1] },
    face: { eyes: 'normal', look: [lerp(-.2, .9, clamp((lt - 1) / 2)), -.6], mouth: 'flat', blink: blinkAt(lt, [.4, 2.6]) } }));
} });
// D: sounds fine... but it's wrong
SHOTS.push({ start: 9.4, end: 11.85, tr: 'whip', draw(ctx, lt, t) {
  const hit = 11.28 - 9.4; const sk = lt > hit && lt < hit + .35 ? shake(lt * 3, 16 * (1 - (lt - hit) / .35), 3) : [0, 0];
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0] + sk[0], y: 860 + hh[1] + sk[1], z: 1.06 + lt * .02, r: 0 };
  classroomBG(ctx, t, cam, { window: false });
  applyCam(ctx, cam, 1);
  whiteboard(ctx, 60, 230, 960, 620);
  const wrong = lt > hit;
  const { l2 } = boardSentence(ctx, lt, 9.4, { instant: true, col2: (w, i) => i === 0 && wrong ? RED : PEN });
  if (wrong) { const a = l2[0]; redX(ctx, a.cx, 640, 58, (lt - hit) / .2); }
  const happy = lt < hit - .3;
  drawStick(ctx, C(STUDENT, { x: 820, y: 1250, s: 380, flip: -1, armLen: 1.2,
    arms: happy ? { L: [.3, -.1], R: { ik: [.2, -.8 + Math.sin(lt * 6) * .02], bend: 1 } } : { L: [2.5, .4], R: [2.5, .4] },
    face: happy ? { eyes: 'happy', mouth: 'grin' } : wrong ? { eyes: 'wide', mouth: 'o', browUp: 1, look: [.5, -.6] } : { eyes: 'normal', mouth: 'flat', browOne: 1 } }));
  if (happy && lt > .2) { const k = clamp((lt - .2) / .2); circle(ctx, 640, 960, 46 * backOut(k)); fillStroke(ctx, '#fff', 6); checkMark(ctx, 640, 962, 26, (lt - .35) / .3); }
  flash(ctx, lt > hit ? .45 * (1 - clamp((lt - hit) / .15)) : 0, '#ffdddd');
} });
// E: the subject is "list", not "items"
SHOTS.push({ start: 11.85, end: 14.55, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 640 + hh[1], z: 1.06 + lt * .025, r: 0 };
  classroomBG(ctx, t, cam, { window: false });
  applyCam(ctx, cam, 1);
  whiteboard(ctx, 60, 230, 960, 620);
  const { l1, l2 } = boardSentence(ctx, lt, 11.85, { instant: true, col2: (w, i) => i === 0 ? RED : PEN, col1: (w, i) => i === 3 && lt > 13.68 - 11.85 ? '#a7a2ae' : PEN });
  const list = l1[1], items = l1[3];
  ringWord(ctx, list.cx, 474, list.wd / 2 + 34, 66, clamp((lt - (12.88 - 11.85)) / .4));
  popText(ctx, 'subject', list.cx, 345, 48, GREEN, lt, 12.95 - 11.85);
  strikeWord(ctx, items.x, items.x + items.wd, 476, clamp((lt - (13.68 - 11.85)) / .3));
  redX(ctx, l2[0].cx, 640, 58, 1);
} });
// F: one list, so it takes "is"
SHOTS.push({ start: 14.55, end: 16.65, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1 + lt * .03, r: 0 };
  classroomBG(ctx, t, cam, { window: false, wallTop: '#9fdcc0', wallBot: '#d6f3e4' });
  applyCam(ctx, cam, 1);
  const k1 = clamp((lt - (14.72 - 14.55)) / .3);
  clipboard(ctx, 380, 480, .9 * backOut(k1));
  if (lt > 14.96 - 14.55) { const k = clamp((lt - (14.96 - 14.55)) / .25); circle(ctx, 600, 380, 80 * backOut(k)); fillStroke(ctx, BLUE, 8); text(ctx, '1', 600, 388, 100 * backOut(k), '#fff'); }
  paperCard(ctx, 90, 720, 900, 300, -.015);
  const flipT = 16.08 - 14.55; const fk = clamp((lt - flipT) / .25);
  const l = layWords(ctx, ['The', 'list', 'is', 'on', 'the', 'desk.'], 540, 76);
  const la = layWords(ctx, ['The', 'list', 'are', 'on', 'the', 'desk.'], 540, 76);
  const use = fk < .5 ? la : l;
  use.forEach((w, i) => {
    if (i !== 2) { text(ctx, w.w, w.cx, 870, 76, i === 1 ? GREEN : PEN); return; }
    ctx.save(); ctx.translate(w.cx, 870); ctx.scale(1, Math.abs(Math.cos(fk * Math.PI)) + .001);
    text(ctx, w.w, 0, 0, 76, fk < .5 ? RED : GREEN); ctx.restore();
    if (fk >= 1) { ctx.beginPath(); ctx.moveTo(w.x - 6, 925); ctx.lineTo(w.x + w.wd + 6, 925); ctx.lineWidth = 8; ctx.strokeStyle = GREEN; ctx.lineCap = 'round'; ctx.stroke(); }
  });
  const sa = kf(lt, [[flipT + .1, 0], [flipT + .25, 1], [flipT + .6, 0]]);
  sparkle(ctx, use[2].cx + 60, 810, 60 * sa, sa); sparkle(ctx, use[2].cx - 50, 930, 40 * sa, sa);
} });
// G: singular vs plural
SHOTS.push({ start: 16.65, end: 21.15, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 2); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1 + lt * .012, r: 0 };
  applyCam(ctx, cam, .3);
  ctx.fillStyle = '#bfe3ff'; ctx.fillRect(-500, -500, 1040, 3000); ctx.fillStyle = '#ffd9b0'; ctx.fillRect(540, -500, 1100, 3000);
  ctx.fillStyle = '#e3a865'; ctx.fillRect(-500, 1170, 2200, 1000);
  applyCam(ctx, cam, 1);
  line(ctx, 540, 200, 540, 1170, 8, INK);
  const B = 16.65;
  const sOn = clamp((lt - (16.8 - B)) / .3), pOn = clamp((lt - (19.12 - B)) / .3);
  popText(ctx, 'singular', 290, 300, 72, BLUE, lt, 16.8 - B);
  popText(ctx, 'plural', 790, 300, 72, ORANGE, lt, 19.12 - B);
  const verbBox = (x, word, col, t0) => { if (lt < t0) return; const k = backOut(clamp((lt - t0) / .25)); ctx.save(); ctx.translate(x, 470); ctx.scale(k, k); rrect(ctx, -110, -62, 220, 124, 30); fillStroke(ctx, col, 8); text(ctx, word, 0, 4, 86, '#fff'); ctx.restore(); };
  verbBox(290, 'is', BLUE, 18.4 - B); verbBox(790, 'are', ORANGE, 20.5 - B);
  if (sOn > 0) drawStick(ctx, C(STUDENT, { x: 290, y: 1170 + (1 - backOut(sOn)) * 300, s: 380, arms: lt > 18.4 - B ? { L: [.3, -.1], R: [2.5, .3] } : POSE.idle.arms, face: { eyes: 'normal', mouth: 'smile', look: [0, -.5], blink: blinkAt(lt, [1.2, 3.4]) } }));
  if (pOn > 0) {
    const yy = 1170 + (1 - backOut(pOn)) * 300; const up = lt > 20.5 - B;
    drawStick(ctx, C(FRIEND1, { x: 670, y: yy, s: 270, arms: up ? { L: [2.5, .3], R: [.3, -.1] } : POSE.idle.arms, face: { eyes: 'happy', mouth: 'grin' } }));
    drawStick(ctx, C(FRIEND2, { x: 910, y: yy, s: 270, flip: -1, arms: up ? { L: [2.5, .3], R: [.3, -.1] } : POSE.idle.arms, face: { eyes: 'happy', mouth: 'grin' } }));
    drawStick(ctx, C(STUDENT, { x: 790, y: yy + 10, s: 300, arms: up ? POSE.handsUp.arms : POSE.idle.arms, face: { eyes: 'normal', mouth: 'smile', look: [0, -.5] } }));
  }
} });
// H: PTE scores grammar in essays and summaries
SHOTS.push({ start: 21.15, end: 25.25, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 880 + hh[1], z: 1 + lt * .025, r: 0 };
  classroomBG(ctx, t, cam, { winX: 900 });
  applyCam(ctx, cam, 1);
  drawDesk(ctx, 540, 1060, 980);
  const B = 21.15;
  drawMonitor(ctx, 540, 620, 820, 560, (c, x, y, w, h) => {
    c.fillStyle = '#2f63c9'; c.fillRect(x, y, w, 90); popText(c, 'PTE', x + 80, y + 46, 54, '#fff', lt, 21.36 - B);
    popText(c, 'scores grammar', x + w / 2 + 70, y + 46, 46, '#ffe14d', lt, 22.4 - B);
    const card = (cy, label, t0) => { if (lt < t0) return; const k = backOut(clamp((lt - t0) / .25)); c.save(); c.translate(x + w / 2, cy); c.scale(k, k); rrect(c, -330, -62, 660, 124, 20); fillStroke(c, '#eef4ff', 6); text(c, label, -300, 2, 40, PEN, INK, 0, 'Poppins', 700, 'left'); c.restore(); checkMark(c, x + w / 2 + 300, cy, 30, (lt - t0 - .3) / .3); };
    card(y + 200, 'Write Essay', 23.12 - B);
    card(y + 350, 'Summarize Written Text', 24.4 - B);
    // grammar meter
    const m = clamp((lt - (22.4 - B)) / 2.6);
    rrect(c, x + 60, y + h - 70, w - 120, 36, 18); fillStroke(c, '#e2e0e8', 5);
    if (m > 0) { rrect(c, x + 60, y + h - 70, (w - 120) * m, 36, 18); fillStroke(c, GREEN, 5); }
  });
  drawKeyboard(ctx, 540, 1052, 420);
} });
// I: payoff. checklist, score back up
SHOTS.push({ start: 25.25, end: 30, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.02 + lt * .02, r: 0 };
  classroomBG(ctx, t, cam, { window: false });
  applyCam(ctx, cam, 1);
  const B = 25.25;
  whiteboard(ctx, 70, 230, 940, 560);
  popText(ctx, '1. find the subject', 150, 380, 62, BLUE, lt, 26.08 - B, 'left');
  checkMark(ctx, 900, 380, 40, (lt - (26.5 - B)) / .3);
  popText(ctx, '2. match the verb', 150, 520, 62, ORANGE, lt, 27.28 - B, 'left');
  checkMark(ctx, 900, 520, 40, (lt - (27.7 - B)) / .3);
  const win = 28.48 - B;
  const score = kf(lt, [[win, 65], [win + 1, 79, easeOut]]);
  if (lt > win - .3) { const k = backOut(clamp((lt - win + .3) / .3)); ctx.save(); ctx.translate(540, 660); ctx.scale(k, k); scoreBadge(ctx, 0, 0, 88, score, score >= 79 ? GREEN : '#f2b52a'); ctx.restore(); }
  if (lt > win + .9) for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + lt; const r = 150 + Math.sin(lt * 4 + i) * 10; star5(ctx, 540 + Math.cos(a) * r, 660 + Math.sin(a) * r * .7, 22, lt * 2 + i); }
  const jump = lt > win + .6 ? Math.abs(Math.sin((lt - win - .6) * 5)) * 70 : 0;
  drawStick(ctx, C(STUDENT, { x: 540, y: 1240 - jump, s: 400, shadowScale: 1 - jump / 200,
    arms: lt > win + .6 ? POSE.handsUp.arms : lt > .6 ? { L: [.3, -.1], R: [2.3, .5] } : POSE.idle.arms,
    face: lt > win + .6 ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'normal', mouth: 'smile', look: [0, -.7], blink: blinkAt(lt, [.3]) } }));
} });
