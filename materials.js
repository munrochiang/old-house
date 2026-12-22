// 材質重畫：照 floors/<F>.mat.js 的描述（顏色＋質感＋細節）用程式畫貼圖，不貼照片。
// 描述格式（每個物體一筆，key：家具用名稱 n，地板 room:<序>，牆 wall:<序>，樓梯 stair:<序>）：
//   t   質感：paint 油漆／plastic 塑膠／ply 木夾板牆（約 91×182 cm 一片）／wood 木紋（dir h 橫、v 直）／
//       planks 木地板條（w 板寬 m，dir x 或 z 走向）／tile 方磚（s 邊長 m，g 磚縫色）／fabric 布（c2＋p 格紋色與間距）／
//       metal 金屬拉絲／carpet 地毯／stone 石材／slat 槽板（g 溝色）／blind 斑馬簾／curtain 窗簾／leather 皮革／bedding 寢具（c2 花色）
//   c   主色；d 中文描述（給人看）
//   f   個別面覆寫，面：+x 東、-x 西、+z 南、-z 北、+y 上、-y 下
//   seg 同一面分段：{ '-x': [[起, 迄, {…}], …] }，區間是那一面沿牆方向的座標（x 向的面用 z，z 向的面用 x）
//   面上細節（照該面實際尺寸畫，不重複）：doors 門數（rows 列數、panel 線板、glass 玻璃、hv 把手高 0–1）、drawers 抽屜數、
//       shelves 層數（books 放書、items 放雜物、back 背板色）、gallery 相框數、picture {fc 框色, art 畫色, art2}、screen 螢幕、
//       nose {c, w, edge: left|right|top|bottom} 止滑條、grille {y0, y1} 出風口、sign {c, every} 標示帶字塊；drawers 可加 cols 欄數
import * as THREE from 'three';

const PXM = 220;                       // 有細節的面：每公尺幾像素
const DECO = ['doors', 'drawers', 'shelves', 'gallery', 'picture', 'screen', 'nose', 'grille', 'sign'];

const rgb = h => { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const css = ([r, g, b], a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;
const mul = (c, k) => rgb(c).map(x => Math.max(0, Math.min(255, x * k)));
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return A.map((x, i) => x + (B[i] - x) * t); };
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = Math.max(4, Math.round(w)); c.height = Math.max(4, Math.round(h)); return c; }
function noise(x, W, H, amt, R) {
  const im = x.getImageData(0, 0, W, H), d = im.data;
  for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(im, 0, 0);
}
function wavyLines(x, W, H, n, c, R, horiz = true, amp = 1.6, dark = 0.82, light = 1.08, alpha = [0.2, 0.45]) {
  for (let i = 0; i < n; i++) {
    const isDark = R() < 0.62;
    x.strokeStyle = css(mul(c, isDark ? dark - R() * 0.08 : light), alpha[0] + R() * (alpha[1] - alpha[0]));
    x.lineWidth = 0.6 + R() * (isDark ? 1.8 : 1.0);
    x.beginPath();
    let p = R() * (horiz ? H : W);
    if (horiz) { x.moveTo(0, p); for (let t = 0; t <= W; t += 12) { p += (R() - 0.5) * amp; x.lineTo(t, p); } }
    else { x.moveTo(p, 0); for (let t = 0; t <= H; t += 12) { p += (R() - 0.5) * amp; x.lineTo(p, t); } }
    x.stroke();
  }
}
function rot90(src) { const c = mk(src.height, src.width), x = c.getContext('2d'); x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(src, 0, 0); return c; }

// ---------------------------------------------------------------- 基本質感（可重複鋪）：回傳 { cv, pu, pv }（貼圖寬、高各代表幾公尺）
const BASES = {
  paint(s, R) { const c = mk(256, 256), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 256, 256); noise(x, 256, 256, 7, R); return { cv: c, pu: 0.8, pv: 0.8 }; },
  plastic(s, R) { const c = mk(128, 128), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 128, 128); noise(x, 128, 128, 3, R); return { cv: c, pu: 0.5, pv: 0.5 }; },
  ply(s, R) {
    const c = mk(256, 512), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 256, 512);
    wavyLines(x, 256, 512, 80, s.c, R, false, 2.2, 0.84, 1.07, [0.12, 0.35]); noise(x, 256, 512, 6, R);
    x.fillStyle = css(mul(s.c, 0.5), 0.9); x.fillRect(0, 0, 2, 512);
    x.fillStyle = css(mul(s.c, 0.62), 0.6); x.fillRect(0, 0, 256, 2);
    return { cv: c, pu: s.pw || 0.91, pv: 1.82 };
  },
  wood(s, R) {
    let c = mk(512, 512); const x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 512, 512);
    wavyLines(x, 512, 512, 110, s.c, R, true, 1.6); noise(x, 512, 512, 6, R);
    if (s.dir === 'v') c = rot90(c);
    return { cv: c, pu: 0.8, pv: 0.8 };
  },
  planks(s, R) {
    const w = s.w || 0.12, n = Math.max(2, Math.round(0.6 / w)), L = 1.2;
    let c = mk(512, Math.round(512 * n * w / L)); const x = c.getContext('2d'); const W = c.width, H = c.height, bh = H / n;
    for (let j = 0; j < n; j++) {
      const k = 0.88 + R() * 0.22, col = '#' + mul(s.c, k).map(v => (v | 0).toString(16).padStart(2, '0')).join('');
      x.fillStyle = col; x.fillRect(0, j * bh, W, bh);
      x.save(); x.beginPath(); x.rect(0, j * bh, W, bh); x.clip(); x.translate(0, j * bh);
      wavyLines(x, W, bh, 14, col, R, true, 1.0); x.restore();
      const jx = R() * W; x.fillStyle = css(mul(s.c, 0.45), 0.8); x.fillRect(jx, j * bh, 2, bh);
      x.fillStyle = css(mul(s.c, 0.42), 0.9); x.fillRect(0, j * bh, W, 1.5);
    }
    noise(x, W, H, 5, R);
    if (s.dir === 'z') { c = rot90(c); return { cv: c, pu: n * w, pv: L }; }
    return { cv: c, pu: L, pv: n * w };
  },
  tile(s, R) {
    const S = 512, N = 4, c = mk(S, S), x = c.getContext('2d'), t = S / N, gw = Math.max(1.2, S / (N * s.s) * (s.gw || 0.003));
    x.fillStyle = s.g || '#bdb6aa'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      x.fillStyle = css(mul(s.c, 0.988 + R() * 0.024)); x.fillRect(i * t + gw / 2, j * t + gw / 2, t - gw, t - gw);
      if (s.mottle) for (let k = 0; k < 40; k++) { x.fillStyle = css(mul(s.c, 0.9 + R() * 0.2), 0.15); x.beginPath(); x.arc(i * t + R() * t, j * t + R() * t, 3 + R() * 12, 0, 7); x.fill(); }
    }
    noise(x, S, S, 4, R);
    return { cv: c, pu: N * s.s, pv: N * s.s };
  },
  fabric(s, R) {
    const p = s.p || 0.1, S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S);
    for (let i = 0; i < S; i += 2) { x.fillStyle = css(mul(s.c, 0.9), 0.18); x.fillRect(i, 0, 1, S); x.fillStyle = css(mul(s.c, 1.08), 0.12); x.fillRect(0, i, S, 1); }
    noise(x, S, S, 10, R);
    if (s.c2) { x.fillStyle = css(rgb(s.c2), 0.8); x.fillRect(0, 0, 2, S); if (s.stripe !== 'v') x.fillRect(0, 0, S, 2); }
    return { cv: c, pu: s.c2 ? p : 0.15, pv: s.c2 ? p : 0.15 };
  },
  metal(s, R) {
    const S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 260; i++) { x.fillStyle = css(mul(s.c, R() < 0.5 ? 0.88 : 1.12), 0.25); x.fillRect(0, R() * S, S, 0.6 + R()); }
    noise(x, S, S, 4, R); return { cv: c, pu: 0.4, pv: 0.4 };
  },
  carpet(s, R) { const c = mk(256, 256), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 256, 256); noise(x, 256, 256, 30, R); return { cv: c, pu: 0.4, pv: 0.4 }; },
  stone(s, R) {
    const S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1800; i++) { x.fillStyle = css(mul(s.c, 0.7 + R() * 0.5), 0.6); x.beginPath(); x.arc(R() * S, R() * S, 0.4 + R() * 1.3, 0, 7); x.fill(); }
    noise(x, S, S, 5, R); return { cv: c, pu: 0.4, pv: 0.4 };
  },
  slat(s, R) {
    const S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S); noise(x, S, S, 5, R);
    for (let i = 0; i < 5; i++) { const y = i * S / 5; x.fillStyle = s.g || css(mul(s.c, 0.7)); x.fillRect(0, y, S, s.gw || 2.5); x.fillStyle = css(mul(s.c, 1.1), 0.6); x.fillRect(0, y + (s.gw || 2.5), S, 1); }
    return { cv: c, pu: 0.5, pv: 0.5 };
  },
  blind(s, R) {
    const c = mk(128, 128), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, 128, 64);
    x.fillStyle = css(mix(s.c, '#ffffff', 0.55)); x.fillRect(0, 64, 128, 64); noise(x, 128, 128, 6, R);
    return { cv: c, pu: 0.5, pv: 0.1 };
  },
  curtain(s, R) {
    const W = 128, c = mk(W, 64), x = c.getContext('2d');
    for (let i = 0; i < W; i++) { x.fillStyle = css(mul(s.c, 0.93 + 0.07 * Math.sin(i / W * Math.PI * 2))); x.fillRect(i, 0, 1, 64); }
    noise(x, W, 64, 6, R); return { cv: c, pu: 0.14, pv: 0.3 };
  },
  leather(s, R) {
    const S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 50; i++) { const g = x.createRadialGradient(R() * S, R() * S, 0, R() * S, R() * S, 30 + R() * 50); g.addColorStop(0, css(mul(s.c, R() < 0.5 ? 0.9 : 1.1), 0.25)); g.addColorStop(1, css(rgb(s.c), 0)); x.fillStyle = g; x.fillRect(0, 0, S, S); }
    noise(x, S, S, 5, R); return { cv: c, pu: 0.5, pv: 0.5 };
  },
  bedding(s, R) {
    const S = 256, c = mk(S, S), x = c.getContext('2d'); x.fillStyle = s.c; x.fillRect(0, 0, S, S); noise(x, S, S, 8, R);
    if (s.c2) for (let i = 0; i < 26; i++) { x.fillStyle = css(rgb(s.c2), 0.35); const cx = R() * S, cy = R() * S, r = 6 + R() * 12; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(cx + Math.cos(k * 1.26) * r * 0.7, cy + Math.sin(k * 1.26) * r * 0.7, r * 0.45, 0, 7); x.fill(); } }
    return { cv: c, pu: 0.6, pv: 0.6 };
  },
};
const baseKeys = ['t', 'c', 'g', 's', 'gw', 'w', 'dir', 'c2', 'p', 'stripe', 'pw', 'mottle'];  // 這些欄位決定可重複鋪的底紋
const baseCache = new Map();
function base(s) {
  const key = JSON.stringify(baseKeys.map(k => s[k]));
  if (!baseCache.has(key)) {
    const f = BASES[s.t] || BASES.paint;
    baseCache.set(key, f(s, rnd(hash(key))));
  }
  return baseCache.get(key);
}

// ---------------------------------------------------------------- 有細節的面（照實際尺寸畫一張）
function decorate(s, Wm, Hm, seed) {
  const sc = Math.min(PXM, 1400 / Math.max(Wm, Hm));
  const W = Math.max(8, Math.round(Wm * sc)), H = Math.max(8, Math.round(Hm * sc)), M = v => v * sc;
  const c = mk(W, H), x = c.getContext('2d'), R = rnd(seed);
  const b = base(s), pat = x.createPattern(b.cv, 'repeat');
  pat.setTransform(new DOMMatrix().scale(M(b.pu) / b.cv.width, M(b.pv) / b.cv.height));
  x.fillStyle = pat; x.fillRect(0, 0, W, H);
  const seam = css(mul(s.c, 0.42)), hi = css(mul(s.c, 1.18), 0.8);
  const handle = (cx, cy, vert, len = 0.11) => {
    x.fillStyle = s.hc || '#8d8a84'; const L = M(len), T = Math.max(2, M(0.012));
    if (vert) x.fillRect(cx - T / 2, cy - L / 2, T, L); else x.fillRect(cx - L / 2, cy - T / 2, L, T);
    x.fillStyle = 'rgba(255,255,255,0.35)'; if (vert) x.fillRect(cx - T / 2, cy - L / 2, 1, L); else x.fillRect(cx - L / 2, cy - T / 2, L, 1);
  };
  if (s.doors) {
    const n = s.doors, rows = s.rows || 1, dw = W / n, dh = H / rows, lw = Math.max(1.5, M(0.006));
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
      const X = i * dw, Y = r * dh;
      x.strokeStyle = seam; x.lineWidth = lw; x.strokeRect(X + lw / 2, Y + lw / 2, dw - lw, dh - lw);
      const ins = M(s.panelInset || 0.06);
      if (s.glass) {
        x.fillStyle = css(rgb(s.glassC || '#8fa3ad'), 0.9); x.fillRect(X + ins, Y + ins, dw - 2 * ins, dh - 2 * ins);
        x.fillStyle = 'rgba(255,255,255,0.25)'; x.beginPath(); x.moveTo(X + ins, Y + ins + (dh - 2 * ins) * 0.3); x.lineTo(X + ins + (dw - 2 * ins) * 0.5, Y + ins); x.lineTo(X + ins + (dw - 2 * ins) * 0.7, Y + ins); x.lineTo(X + ins, Y + ins + (dh - 2 * ins) * 0.55); x.fill();
        x.strokeStyle = seam; x.lineWidth = lw; x.strokeRect(X + ins, Y + ins, dw - 2 * ins, dh - 2 * ins);
      } else if (s.panel) {
        x.strokeStyle = seam; x.lineWidth = lw; x.strokeRect(X + ins, Y + ins, dw - 2 * ins, dh - 2 * ins);
        x.strokeStyle = hi; x.strokeRect(X + ins + lw, Y + ins + lw, dw - 2 * ins - 2 * lw, dh - 2 * ins - 2 * lw);
      }
      if (s.hc !== 'none') {
        const right = n === 1 ? true : i % 2 === 0;
        const hv = s.hv != null ? s.hv : (Hm / rows > 1.2 ? 0.5 : 0.82);
        handle(right ? X + dw - M(0.04) : X + M(0.04), Y + dh * (1 - hv), true);
      }
    }
  }
  if (s.drawers) {
    const n = s.drawers, cols = s.cols || 1, dh = H / n, dw = W / cols, lw = Math.max(1.5, M(0.006));
    for (let j = 0; j < cols; j++) for (let i = 0; i < n; i++) {
      x.strokeStyle = seam; x.lineWidth = lw; x.strokeRect(j * dw + lw / 2, i * dh + lw / 2, dw - lw, dh - lw);
      if (s.hc !== 'none') handle(j * dw + dw / 2, i * dh + dh * 0.35, false, Math.min(0.14, Wm / cols * 0.3));
    }
  }
  if (s.sign) {   // 標示帶：白色字塊（不寫實際文字）
    const n = Math.max(1, Math.round(Wm / (s.sign.every || 1.0))), cw = W / n, th = H * 0.42;
    for (let i = 0; i < n; i++) {
      const tw = cw * (0.35 + R() * 0.25), X = i * cw + (cw - tw) / 2, k = 3 + ((R() * 3) | 0), gw = tw / k;
      x.fillStyle = s.sign.c || 'rgba(255,255,255,0.9)';
      for (let j = 0; j < k; j++) x.fillRect(X + j * gw + gw * 0.12, (H - th) / 2, gw * 0.76, th);
    }
  }
  if (s.shelves) {
    const fr = M(0.025), n = s.shelves, inner = [fr, fr, W - 2 * fr, H - 2 * fr], sh = inner[3] / n, bt = Math.max(2, M(0.018));
    x.fillStyle = s.back || css(mul(s.c, 0.45)); x.fillRect(...inner);
    const pal = s.pal || ['#8c3b2f', '#2f4f7a', '#c9a24a', '#3f6b48', '#6d4a7a', '#d6d0c4', '#24272b', '#a35f2c', '#5d7f99', '#b8b0a0'];
    for (let r = 0; r < n; r++) {
      const y1 = inner[1] + (r + 1) * sh, clear = sh - bt;
      if (s.books || s.items) {
        let px = inner[0] + M(0.01);
        while (px < inner[0] + inner[2] - M(0.03)) {
          if (R() < 0.12) { px += M(0.04 + R() * 0.12); continue; }
          if (s.items && (!s.books || R() < 0.3)) {
            const w = M(0.06 + R() * 0.12), h = clear * (0.25 + R() * 0.5);
            x.fillStyle = css(rgb(pal[(R() * pal.length) | 0])); x.fillRect(px, y1 - bt - h, Math.min(w, inner[0] + inner[2] - px), h); px += w + M(0.02);
          } else {
            const w = M(0.018 + R() * 0.035), h = clear * (0.55 + R() * 0.37);
            x.fillStyle = css(rgb(pal[(R() * pal.length) | 0])); x.fillRect(px, y1 - bt - h, Math.min(w, inner[0] + inner[2] - px), h);
            x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(px, y1 - bt - h, 1, h); px += w + 1;
          }
        }
      }
      x.fillStyle = pat; x.fillRect(inner[0], y1 - bt, inner[2], bt);
    }
    x.strokeStyle = seam; x.lineWidth = 1.5; x.strokeRect(...inner);
  }
  if (s.gallery) {
    const n = s.gallery, cols = Math.ceil(Math.sqrt(n * Wm / Hm)), rows = Math.ceil(n / cols), cw = W / cols, rh = H / rows;
    const pal = ['#c8b48a', '#6f8f6a', '#b7684e', '#4d6a8a', '#d8cfb8', '#8a6f9a', '#5b5b5b', '#c79a5a'];
    for (let k = 0; k < n; k++) {
      const i = k % cols, j = (k / cols) | 0, fw = cw * (0.62 + R() * 0.22), fh = rh * (0.6 + R() * 0.25);
      const X = i * cw + (cw - fw) * R(), Y = j * rh + (rh - fh) * R();
      x.fillStyle = R() < 0.5 ? '#2b2420' : '#7a5534'; x.fillRect(X, Y, fw, fh);
      const g = x.createLinearGradient(X, Y, X, Y + fh); g.addColorStop(0, pal[(R() * pal.length) | 0]); g.addColorStop(1, pal[(R() * pal.length) | 0]);
      x.fillStyle = g; x.fillRect(X + M(0.015), Y + M(0.015), fw - M(0.03), fh - M(0.03));
    }
  }
  if (s.picture) {
    const p = s.picture, f = M(p.fw || 0.04), m = M(p.mw || 0.03);
    x.fillStyle = p.fc || '#3a2a1e'; x.fillRect(0, 0, W, H);
    x.fillStyle = p.mat || '#efeae0'; x.fillRect(f, f, W - 2 * f, H - 2 * f);
    const X = f + m, Y = f + m, AW = W - 2 * (f + m), AH = H - 2 * (f + m);
    x.fillStyle = p.art || '#9db59a'; x.fillRect(X, Y, AW, AH);
    if (p.art2) for (let i = 0; i < 14; i++) { x.fillStyle = css(rgb(p.art2), 0.55); x.fillRect(X + AW * (0.1 + 0.8 * R()), Y + AH * (0.25 + 0.3 * R()), AW * 0.03, AH * (0.2 + 0.4 * R())); }
  }
  if (s.screen) {
    x.fillStyle = '#0c0c0e'; x.fillRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(0.5, 'rgba(255,255,255,0.02)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(M(0.012), M(0.012), W - M(0.024), H - M(0.024));
  }
  if (s.grille) {
    const y0 = H * (1 - s.grille.y1), y1 = H * (1 - s.grille.y0);
    for (let y = y0; y < y1; y += Math.max(3, M(0.012))) { x.fillStyle = css(mul(s.c, 0.55)); x.fillRect(W * 0.08, y, W * 0.84, Math.max(1, M(0.004))); }
  }
  if (s.nose) {
    const w = M(s.nose.w || 0.06); x.fillStyle = s.nose.c || '#8a2b2b';
    const e = s.nose.edge || 'left';
    if (e === 'left') x.fillRect(0, 0, w, H); if (e === 'right') x.fillRect(W - w, 0, w, H);
    if (e === 'top') x.fillRect(0, 0, W, w); if (e === 'bottom') x.fillRect(0, H - w, W, w);
  }
  return c;
}

function tex(cv, repeat) {
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const matCache = new Map();
function materialFor(s, Wm, Hm, seed) {
  if (DECO.some(k => s[k])) {
    return { mat: new THREE.MeshLambertMaterial({ map: tex(decorate(s, Wm, Hm, seed)) }), face: true };
  }
  const b = base(s), key = JSON.stringify(baseKeys.map(k => s[k]));
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshLambertMaterial({ map: tex(b.cv, true) }));
  return { mat: matCache.get(key), face: false, pu: b.pu, pv: b.pv };
}

// 盒子的六個面：o 角點、u 往右、v 往上（u×v＝朝外法線）；跟 work/bake_tex.py faces_of 同一套
function faces(b) {
  const [x0, x1] = b.x, [y0, y1] = b.y, [z0, z1] = b.z, dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
  const F = [['+x', [x1, y0, z1], [0, 0, -dz], [0, dy, 0]], ['-x', [x0, y0, z0], [0, 0, dz], [0, dy, 0]],
    ['+z', [x0, y0, z1], [dx, 0, 0], [0, dy, 0]], ['-z', [x1, y0, z0], [-dx, 0, 0], [0, dy, 0]],
    ['+y', [x0, y1, z1], [dx, 0, 0], [0, 0, -dz]], ['-y', [x0, y0, z0], [dx, 0, 0], [0, 0, dz]]];
  const a = THREE.MathUtils.degToRad(b.rot || 0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, ca = Math.cos(a), sa = Math.sin(a);
  const R = v => [v[0] * ca + v[2] * sa, v[1], -v[0] * sa + v[2] * ca];
  return F.map(([k, o, u, v]) => a ? { k, o: (p => [p[0] + cx, p[1], p[2] + cz])(R([o[0] - cx, o[1], o[2] - cz])), u: R(u), v: R(v) } : { k, o, u, v });
}
const add = (a, b) => a.map((x, i) => x + b[i]), scl = (a, k) => a.map(x => x * k), len = a => Math.hypot(...a), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// 有描述的盒子 → 帶材質的 mesh（位置在盒子中心）；own：每面自己的材質（外牆要個別調透明度）
export function materialBox(b, spec, own = false) {
  const c = [(b.x[0] + b.x[1]) / 2, (b.y[0] + b.y[1]) / 2, (b.z[0] + b.z[1]) / 2];
  const pos = [], uv = [], idx = [], mats = [], g = new THREE.BufferGeometry();
  const seed0 = hash(JSON.stringify([b.x, b.y, b.z]));
  for (const f of faces(b)) {
    const fs = { ...spec, ...((spec.f || {})[f.k] || {}) }; delete fs.f; delete fs.seg;
    let parts = [[0, 1, fs]];
    const segs = (spec.seg || {})[f.k];
    if (segs) {
      const ax = Math.abs(f.u[0]) > Math.abs(f.u[2]) ? 0 : 2, list = [];
      for (const [a0, a1, sub] of segs) {
        let t0 = (a0 - f.o[ax]) / f.u[ax], t1 = (a1 - f.o[ax]) / f.u[ax]; if (t0 > t1) [t0, t1] = [t1, t0];
        t0 = Math.max(0, t0); t1 = Math.min(1, t1); if (t1 - t0 > 1e-4) list.push([t0, t1, { ...fs, ...sub }]);
      }
      list.sort((p, q) => p[0] - q[0]); parts = []; let t = 0;
      for (const p of list) { if (p[0] > t + 1e-4) parts.push([t, p[0], fs]); parts.push([Math.max(p[0], t), p[1], p[2]]); t = Math.max(t, p[1]); }
      if (t < 1 - 1e-4) parts.push([t, 1, fs]);
    }
    for (const [t0, t1, ps] of parts) {
      const o = add(f.o, scl(f.u, t0)), u = scl(f.u, t1 - t0), v = f.v, lu = len(u), lv = len(v);
      if (lu < 1e-5 || lv < 1e-5) continue;
      const m = materialFor(ps, lu, lv, seed0 + mats.length * 7919);
      const n0 = pos.length / 3, uh = scl(u, 1 / lu), vh = scl(v, 1 / lv);
      for (const [a, e] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
        const P = add(add(o, scl(u, a)), scl(v, e));
        pos.push(P[0] - c[0], P[1] - c[1], P[2] - c[2]);
        if (m.face) uv.push(a, e); else uv.push(dot(P, uh) / m.pu, dot(P, vh) / m.pv);
      }
      g.addGroup(idx.length, 6, mats.length);
      idx.push(n0, n0 + 1, n0 + 2, n0, n0 + 2, n0 + 3);
      mats.push(own ? m.mat.clone() : m.mat);
    }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, mats); mesh.position.set(...c);
  return mesh;
}

// 找描述：家具先用名稱，其次用 key
export function specFor(mats, key, b) {
  if (!mats) return null;
  return (b && b.n && mats[b.n]) || mats[key] || null;
}
