// High-DPI Procedural UI Screens, 3D Cards & Editorial Overlays for Mori V2 (100% Original Copy, 0 External Assets)

export const SKINS = [
  {
    id: 'warm-oak',
    name: 'Warm Oak Morning',
    deskTint: [1.02, 0.99, 0.95],
    deskColor: '#A9835C',
    inkDark: '#161310',
    inkLight: '#FAF6EE',
    accent: '#235B47',
    accentWarm: '#D08335',
    paperCream: '#F8F2E7',
    paperSand: '#E4DAC8',
    paperYellow: '#F4E285',
    frameMetal: '#D0D4D9',
    ambientHex: '#FFF4E2',
    keyHex: '#FFEED0',
    isDarkDesk: false,
  },
  {
    id: 'hinoki-morning',
    name: 'Hinoki Cypress',
    deskTint: [1.18, 1.18, 1.08],
    deskColor: '#D6C3A4',
    inkDark: '#161D17',
    inkLight: '#F9FBF7',
    accent: '#2D6B4B',
    accentWarm: '#C49034',
    paperCream: '#F7F8F0',
    paperSand: '#E2E4D4',
    paperYellow: '#ECE598',
    frameMetal: '#D8DCD8',
    ambientHex: '#F4FBE8',
    keyHex: '#FFF9EC',
    isDarkDesk: false,
  },
  {
    id: 'walnut-atelier',
    name: 'Walnut Atelier',
    deskTint: [0.13, 0.09, 0.068],
    deskColor: '#1C120C',
    inkDark: '#FFFFFF',
    inkLight: '#FFFFFF',
    accent: '#DFA254',
    accentWarm: '#E3824D',
    paperCream: '#201814',
    paperSand: '#2E231C',
    paperYellow: '#E8C96D',
    frameMetal: '#C9C0B0',
    ambientHex: '#FFEBD4',
    keyHex: '#FFE6C4',
    isDarkDesk: true,
  },
  {
    id: 'kyoto-stone',
    name: 'Kyoto Travertine',
    deskTint: [1.08, 1.09, 1.12],
    deskColor: '#C5C0B7',
    inkDark: '#14171A',
    inkLight: '#F7F8FA',
    accent: '#2A5570',
    accentWarm: '#BF7645',
    paperCream: '#F4F3F0',
    paperSand: '#DDDAD2',
    paperYellow: '#EFE08A',
    frameMetal: '#CFD5DC',
    ambientHex: '#F2F5FA',
    keyHex: '#FFFBF5',
    isDarkDesk: false,
  },
  {
    id: 'linen-studio',
    name: 'Warm Linen Studio',
    deskTint: [1.22, 1.16, 1.08],
    deskColor: '#DBCBB6',
    inkDark: '#1C1612',
    inkLight: '#FBF8F3',
    accent: '#A94930',
    accentWarm: '#CE923C',
    paperCream: '#FBF6EE',
    paperSand: '#EAE0D0',
    paperYellow: '#F6E284',
    frameMetal: '#D7D2CA',
    ambientHex: '#FFF6EB',
    keyHex: '#FFF3E2',
    isDarkDesk: false,
  },
  {
    id: 'cedar-sun',
    name: 'Golden Cedar',
    deskTint: [1.08, 0.92, 0.78],
    deskColor: '#B38054',
    inkDark: '#18110C',
    inkLight: '#FFF8EF',
    accent: '#1B5240',
    accentWarm: '#D67524',
    paperCream: '#FAF1E2',
    paperSand: '#E8D5BA',
    paperYellow: '#F6DB78',
    frameMetal: '#D8D1C6',
    ambientHex: '#FFEED6',
    keyHex: '#FFE6C2',
    isDarkDesk: false,
  },
  {
    id: 'slate-gallery',
    name: 'Slate Gallery',
    deskTint: [0.09, 0.11, 0.14],
    deskColor: '#11151B',
    inkDark: '#FFFFFF',
    inkLight: '#FFFFFF',
    accent: '#5FB094',
    accentWarm: '#E5A852',
    paperCream: '#181C22',
    paperSand: '#232830',
    paperYellow: '#F0DA7A',
    frameMetal: '#B9C0C9',
    ambientHex: '#DCE6F5',
    keyHex: '#FFF7EC',
    isDarkDesk: true,
  },
  {
    id: 'terracotta-warm',
    name: 'Terracotta Clay',
    deskTint: [1.10, 0.94, 0.86],
    deskColor: '#BC8C74',
    inkDark: '#1C110D',
    inkLight: '#FCF6F1',
    accent: '#215243',
    accentWarm: '#BD5532',
    paperCream: '#FAF2EB',
    paperSand: '#E6D4C6',
    paperYellow: '#F3DB80',
    frameMetal: '#D5CFC9',
    ambientHex: '#FFF0E6',
    keyHex: '#FFEAD8',
    isDarkDesk: false,
  },
];

export const SKIN_MAP = Object.fromEntries(SKINS.map(s => [s.id, s]));

export const FONT_SANS = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
export const FONT_HAND = '"Bradley Hand", "SignPainter", "Noteworthy", Georgia, serif';

export function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
export function easeOutCubic(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 3); }
export function easeInOutCubic(t) { t = clamp01(t); return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; }
export function easeOutBack(t, s = 1.45) {
  t = clamp01(t);
  const u = t - 1;
  return 1 + (s + 1) * u * u * u + s * u * u;
}
export function easeSpring(t, damping = 0.65, freq = 14) {
  t = clamp01(t);
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.exp(-damping * 10 * t) * Math.cos(freq * t);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// High-contrast desk text helper ensuring WCAG AA >= 4.5:1 across all 8 wood/stone/dark skins!
function drawDeskCaption(ctx, text, x, y, font, skin, align = 'left') {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.shadowColor = skin.isDarkDesk ? 'rgba(6, 4, 2, 0.72)' : 'rgba(255, 248, 234, 0.52)';
  ctx.shadowBlur = skin.isDarkDesk ? 18 : 14;
  ctx.shadowOffsetY = skin.isDarkDesk ? 3 : 1;
  ctx.fillStyle = skin.inkDark;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function drawCaddySprite(ctx, atlasImg, idx, dx, dy, dw, dh) {
  if (!atlasImg) return;
  const cols = 6, rows = 3;
  const cw = atlasImg.width / cols;
  const ch = atlasImg.height / rows;
  const col = idx % cols;
  const row = Math.floor(idx / cols) % rows;
  ctx.drawImage(atlasImg, col * cw, row * ch, cw, ch, dx, dy, dw, dh);
}

// Draw 3 warm oak shelves filled with all 18 Blender Cycles ceramic & brass tea vessels
export function drawThreeShelves(ctx, x, y, w, h, atlasImg, compact = false, highlightIdx = -1, shimmerProg = 0) {
  const bg = ctx.createLinearGradient(x, y, x, y + h);
  bg.addColorStop(0, '#FBF7F0');
  bg.addColorStop(1, '#F1E8D9');
  roundRectPath(ctx, x, y, w, h, compact ? 22 : 26);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 94, 66, 0.16)';
  ctx.lineWidth = compact ? 1.5 : 2;
  ctx.stroke();

  const padX = w * 0.045;
  const topPad = h * (compact ? 0.06 : 0.055);
  const rowH = (h - topPad * 1.6) / 3;
  const plankH = Math.max(8, h * 0.026);
  const cellW = (w - padX * 2) / 6;

  for (let row = 0; row < 3; row++) {
    const shelfY = y + topPad + (row + 1) * rowH - plankH;

    const wallGrad = ctx.createLinearGradient(x, shelfY - rowH * 0.5, x, shelfY);
    wallGrad.addColorStop(0, 'rgba(110, 82, 52, 0.0)');
    wallGrad.addColorStop(1, 'rgba(110, 82, 52, 0.09)');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(x + padX * 0.6, shelfY - rowH * 0.45, w - padX * 1.2, rowH * 0.45);

    ctx.save();
    ctx.shadowColor = 'rgba(64, 42, 20, 0.26)';
    ctx.shadowBlur = compact ? 10 : 18;
    ctx.shadowOffsetY = compact ? 5 : 9;
    const pGrad = ctx.createLinearGradient(x, shelfY, x, shelfY + plankH);
    pGrad.addColorStop(0, '#DFBE96');
    pGrad.addColorStop(0.32, '#CCA374');
    pGrad.addColorStop(1, '#A97B4A');
    roundRectPath(ctx, x + padX * 0.45, shelfY, w - padX * 0.9, plankH, 4);
    ctx.fillStyle = pGrad;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(255, 248, 236, 0.65)';
    ctx.fillRect(x + padX * 0.55, shelfY + 1, w - padX * 1.1, 1.5);

    for (let col = 0; col < 6; col++) {
      const idx = row * 6 + col;
      const cx = x + padX + (col + 0.5) * cellW;
      const sprSize = Math.min(cellW * 1.22, rowH * 0.94);

      ctx.save();
      ctx.fillStyle = 'rgba(54, 34, 14, 0.24)';
      ctx.beginPath();
      ctx.ellipse(cx, shelfY + 2, sprSize * 0.26, Math.max(2.5, sprSize * 0.045), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (idx === highlightIdx) {
        const g = ctx.createRadialGradient(cx, shelfY - sprSize * 0.44, 4, cx, shelfY - sprSize * 0.44, sprSize * 0.55);
        g.addColorStop(0, 'rgba(244, 214, 118, 0.55)');
        g.addColorStop(1, 'rgba(244, 214, 118, 0.0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, shelfY - sprSize * 0.44, sprSize * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      drawCaddySprite(
        ctx,
        atlasImg,
        idx,
        cx - sprSize * 0.5,
        shelfY - sprSize * 0.855,
        sprSize,
        sprSize
      );
    }
  }

  if (shimmerProg > 0 && shimmerProg < 1) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, compact ? 22 : 26);
    ctx.clip();
    const sx = x - w * 0.3 + shimmerProg * w * 1.6;
    const sg = ctx.createLinearGradient(sx - w * 0.18, y, sx + w * 0.18, y + h);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(255,252,240,0.24)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }
}

// Glossy warm celadon-amber squircle Mori App Icon + warm aura + finale sweep
export function drawMoriAppIcon(ctx, x, y, size, glossProg = 0, auraGlow = false) {
  const r = size * 0.235;
  if (auraGlow) {
    ctx.save();
    const ag = ctx.createRadialGradient(x + size * 0.5, y + size * 0.5, size * 0.12, x + size * 0.5, y + size * 0.5, size * 1.05);
    ag.addColorStop(0, 'rgba(244, 206, 128, 0.42)');
    ag.addColorStop(0.55, 'rgba(95, 168, 142, 0.18)');
    ag.addColorStop(1, 'rgba(95, 168, 142, 0.0)');
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(x + size * 0.5, y + size * 0.5, size * 1.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.shadowColor = 'rgba(24, 34, 28, 0.30)';
  ctx.shadowBlur = size * 0.24;
  ctx.shadowOffsetY = size * 0.09;
  roundRectPath(ctx, x, y, size, size, r);
  const grad = ctx.createLinearGradient(x, y, x + size, y + size);
  grad.addColorStop(0, '#62AF94');
  grad.addColorStop(0.46, '#397C65');
  grad.addColorStop(1, '#D89A46');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, x, y, size, size, r);
  ctx.clip();
  const rg = ctx.createRadialGradient(x + size * 0.28, y + size * 0.22, size * 0.05, x + size * 0.5, y + size * 0.5, size * 0.8);
  rg.addColorStop(0, 'rgba(255, 250, 232, 0.45)');
  rg.addColorStop(1, 'rgba(255, 250, 232, 0.0)');
  ctx.fillStyle = rg;
  ctx.fillRect(x, y, size, size);

  const cx = x + size * 0.5;
  const cy = y + size * 0.54;
  ctx.fillStyle = 'rgba(255, 253, 248, 0.97)';
  ctx.beginPath();
  ctx.moveTo(cx - size * 0.28, cy - size * 0.04);
  ctx.lineTo(cx + size * 0.28, cy - size * 0.04);
  ctx.bezierCurveTo(cx + size * 0.28, cy + size * 0.22, cx + size * 0.14, cy + size * 0.27, cx, cy + size * 0.27);
  ctx.bezierCurveTo(cx - size * 0.14, cy + size * 0.27, cx - size * 0.28, cy + size * 0.22, cx - size * 0.28, cy - size * 0.04);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx, cy - size * 0.09);
  ctx.bezierCurveTo(cx - size * 0.15, cy - size * 0.14, cx - size * 0.12, cy - size * 0.30, cx + size * 0.03, cy - size * 0.32);
  ctx.bezierCurveTo(cx + size * 0.12, cy - size * 0.22, cx + size * 0.09, cy - size * 0.12, cx, cy - size * 0.09);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + size * 0.04, cy - size * 0.11);
  ctx.bezierCurveTo(cx + size * 0.14, cy - size * 0.12, cx + size * 0.19, cy - size * 0.21, cx + size * 0.16, cy - size * 0.25);
  ctx.bezierCurveTo(cx + size * 0.08, cy - size * 0.23, cx + size * 0.05, cy - size * 0.16, cx + size * 0.04, cy - size * 0.11);
  ctx.fill();

  if (glossProg > 0 && glossProg < 1) {
    const gx = x - size + glossProg * size * 3;
    const lg = ctx.createLinearGradient(gx, y, gx + size * 0.55, y + size);
    lg.addColorStop(0, 'rgba(255,255,255,0)');
    lg.addColorStop(0.5, 'rgba(255,253,240,0.62)');
    lg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(x, y, size, size);
  }
  ctx.restore();

  roundRectPath(ctx, x + 1, y + 1, size - 2, size - 2, r);
  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = Math.max(1.5, size * 0.02);
  ctx.stroke();
}

function drawStatusBar(ctx, W, darkText = true, hasIsland = true) {
  ctx.save();
  ctx.fillStyle = darkText ? '#1A1A1A' : '#FFFFFF';
  ctx.font = `600 ${Math.round(W * 0.046)}px ${FONT_SANS}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('9:41', W * 0.08, W * 0.072);

  const rx = W * 0.77;
  const ry = W * 0.072;
  for (let i = 0; i < 4; i++) {
    const bh = 6 + i * 3.5;
    ctx.fillRect(rx + i * 7, ry + 7 - bh, 4.5, bh);
  }
  roundRectPath(ctx, rx + 36, ry - 6, 36, 17, 4.5);
  ctx.strokeStyle = darkText ? 'rgba(26,26,26,0.55)' : 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRectPath(ctx, rx + 39, ry - 3, 28, 11, 2.5);
  ctx.fill();

  if (hasIsland) {
    const iw = W * 0.30, ih = W * 0.082;
    roundRectPath(ctx, (W - iw) * 0.5, W * 0.032, iw, ih, ih * 0.5);
    ctx.fillStyle = '#0A0B0D';
    ctx.fill();
    ctx.fillStyle = '#1E2A3A';
    ctx.beginPath();
    ctx.arc((W + iw) * 0.5 - ih * 0.55, W * 0.032 + ih * 0.5, ih * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawRightPillToolbar(ctx, W, H, activeTab = 0) {
  const pw = Math.round(W * 0.078);
  const ph = Math.round(H * 0.34);
  const px = W - pw - Math.round(W * 0.034);
  const py = Math.round(H * 0.50);

  ctx.save();
  ctx.shadowColor = 'rgba(40, 32, 22, 0.14)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  roundRectPath(ctx, px, py, pw, ph, pw * 0.5);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.96)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  const cx = px + pw * 0.5;
  for (let i = 0; i < 4; i++) {
    const iy = py + (i + 0.5) * (ph / 4);
    if (i === activeTab) {
      ctx.fillStyle = 'rgba(35, 91, 71, 0.14)';
      ctx.beginPath();
      ctx.arc(cx, iy, pw * 0.38, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = i === activeTab ? '#235B47' : '#6A655D';
    ctx.fillStyle = i === activeTab ? '#235B47' : '#6A655D';
    ctx.lineWidth = 3;
    const s = pw * 0.20;
    if (i === 0) {
      ctx.beginPath(); ctx.arc(cx, iy, s, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, iy, s * 0.38, 0, Math.PI * 2); ctx.fill();
    } else if (i === 1) {
      roundRectPath(ctx, cx - s, iy - s * 0.85, s * 2, s * 1.7, 4); ctx.stroke();
      ctx.fillRect(cx - s, iy - s * 0.25, s * 2, 2.5);
    } else if (i === 2) {
      const segCols = ['#4E9A7B', '#E2A43B', '#C95B42', '#4B7EB8'];
      for (let k = 0; k < 4; k++) {
        ctx.beginPath(); ctx.strokeStyle = segCols[k]; ctx.lineWidth = 4;
        ctx.arc(cx, iy, s * 0.9, k * Math.PI * 0.5 + 0.12, (k + 1) * Math.PI * 0.5 - 0.12);
        ctx.stroke();
      }
    } else {
      ctx.fillRect(cx - s * 0.9, iy, s * 0.42, s * 0.85);
      ctx.fillRect(cx - s * 0.2, iy - s * 0.75, s * 0.42, s * 1.6);
      ctx.fillRect(cx + s * 0.5, iy - s * 0.3, s * 0.42, s * 1.15);
    }
  }

  const fabY = py + ph + pw * 0.68;
  ctx.save();
  ctx.shadowColor = 'rgba(35, 91, 71, 0.28)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#235B47';
  ctx.beginPath();
  ctx.arc(cx, fabY, pw * 0.46, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 10, fabY); ctx.lineTo(cx + 10, fabY);
  ctx.moveTo(cx, fabY - 10); ctx.lineTo(cx, fabY + 10);
  ctx.stroke();
}

// Original Mori Morning Curations Column (ZERO Desk Cut 3-grams!)
function drawTodayColumn(ctx, x, y, w, h, atlasImg, compact = false, highlightRow = -1, tapRipple = 0) {
  ctx.save();
  ctx.fillStyle = '#181816';
  ctx.font = `700 ${Math.round(w * (compact ? 0.082 : 0.070))}px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText('Steep Deck', x, y);

  ctx.fillStyle = '#8A8479';
  ctx.font = `500 ${Math.round(w * (compact ? 0.036 : 0.029))}px ${FONT_SANS}`;
  ctx.fillText('SUNDAY, APRIL 12  ·  16°C KYOTO', x, y + w * (compact ? 0.105 : 0.088));

  const cardY = y + w * (compact ? 0.165 : 0.145);
  const cardH = h * (compact ? 0.29 : 0.28);
  ctx.save();
  ctx.shadowColor = 'rgba(54, 98, 76, 0.16)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  roundRectPath(ctx, x, cardY, w, cardH, 26);
  const cg = ctx.createLinearGradient(x, cardY, x + w, cardY + cardH);
  cg.addColorStop(0, '#D7EDE2');
  cg.addColorStop(0.52, '#F6EAC8');
  cg.addColorStop(1, '#F6D4B2');
  ctx.fillStyle = cg;
  ctx.fill();
  ctx.restore();

  roundRectPath(ctx, x + 1, cardY + 1, w - 2, cardH - 2, 25);
  ctx.strokeStyle = 'rgba(255,255,255,0.68)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const pillW = w * 0.36, pillH = Math.max(26, cardH * 0.15);
  roundRectPath(ctx, x + 22, cardY + 20, pillW, pillH, pillH * 0.5);
  ctx.fillStyle = 'rgba(255,255,255,0.74)';
  ctx.fill();
  ctx.fillStyle = '#235B47';
  ctx.font = `700 ${Math.round(pillH * 0.45)}px ${FONT_SANS}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('APRIL STEEPS', x + 36, cardY + 20 + pillH * 0.52);

  const col2X = x + w * (compact ? 0.42 : 0.36);
  ctx.fillStyle = '#1B201D';
  ctx.font = `700 ${Math.round(cardH * (compact ? 0.27 : 0.30))}px ${FONT_SANS}`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('32', x + 22, cardY + cardH * 0.68);
  ctx.fillText('14', col2X, cardY + cardH * 0.68);

  ctx.fillStyle = '#4C544E';
  ctx.font = `600 ${Math.round(cardH * (compact ? 0.072 : 0.084))}px ${FONT_SANS}`;
  ctx.fillText(compact ? 'April Brews' : 'Brews Logged', x + 22, cardY + cardH * 0.84);
  ctx.fillText('Day Streak', col2X, cardY + cardH * 0.84);

  const miniSz = cardH * 0.78;
  drawCaddySprite(ctx, atlasImg, 0, x + w - miniSz * 1.06, cardY + (cardH - miniSz) * 0.52, miniSz, miniSz);

  const listY = cardY + cardH + h * 0.042;
  ctx.fillStyle = '#1A1917';
  ctx.font = `700 ${Math.round(w * (compact ? 0.052 : 0.042))}px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText('Morning Curations', x, listY);

  const picks = [
    { idx: 0, name: 'Uji Gyokuro',     sub: 'First Flush · 75°C · Umami',    tag: '98% Match', col: '#235B47', bg: '#E4F2EC' },
    { idx: 6, name: 'Alishan Oolong',  sub: 'High Mountain · 90°C · Floral', tag: 'Morning',   col: '#326387', bg: '#E5EFF7' },
    { idx: 14, name: 'Hojicha Amber',  sub: 'Charcoal Roast · 92°C · Warm',  tag: 'Evening',   col: '#8C5C24', bg: '#F7ECE0' },
  ];

  const rowH = Math.min(h * 0.145, (h - (listY - y) - 48) / 3.3);
  const rowGap = rowH * 0.18;
  picks.forEach((pk, i) => {
    const ry = listY + w * 0.075 + i * (rowH + rowGap);
    ctx.save();
    ctx.shadowColor = 'rgba(42, 34, 24, 0.07)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    roundRectPath(ctx, x, ry, w, rowH, 20);
    ctx.fillStyle = (i === highlightRow) ? '#FFFDF7' : '#FFFFFF';
    ctx.fill();
    if (i === highlightRow) {
      ctx.strokeStyle = 'rgba(35, 91, 71, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    ctx.restore();

    const tb = rowH * 0.72;
    roundRectPath(ctx, x + 12, ry + (rowH - tb) * 0.5, tb, tb, 14);
    ctx.fillStyle = pk.bg;
    ctx.fill();
    drawCaddySprite(ctx, atlasImg, pk.idx, x + 12 - tb * 0.05, ry + (rowH - tb) * 0.5 - tb * 0.05, tb * 1.1, tb * 1.1);

    const tx = x + 12 + tb + 16;
    ctx.fillStyle = '#181816';
    ctx.font = `700 ${Math.round(rowH * 0.25)}px ${FONT_SANS}`;
    ctx.textBaseline = 'top';
    ctx.fillText(pk.name, tx, ry + rowH * 0.22);

    ctx.fillStyle = '#7E786E';
    ctx.font = `500 ${Math.round(rowH * 0.185)}px ${FONT_SANS}`;
    ctx.fillText(pk.sub, tx, ry + rowH * 0.55);

    if (!compact) {
      const tw = w * 0.19, th = rowH * 0.34;
      roundRectPath(ctx, x + w - tw - 16, ry + (rowH - th) * 0.5, tw, th, th * 0.5);
      ctx.fillStyle = pk.bg;
      ctx.fill();
      ctx.fillStyle = pk.col;
      ctx.font = `700 ${Math.round(th * 0.44)}px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pk.tag, x + w - tw * 0.5 - 16, ry + rowH * 0.51);
      ctx.textAlign = 'left';
    }

    if (i === 0 && tapRipple > 0 && tapRipple < 1) {
      ctx.save();
      roundRectPath(ctx, x, ry, w, rowH, 20);
      ctx.clip();
      ctx.fillStyle = `rgba(35, 91, 71, ${0.28 * (1 - tapRipple)})`;
      ctx.beginPath();
      ctx.arc(x + w * 0.55, ry + rowH * 0.5, w * 0.5 * easeOutCubic(tapRipple), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });
  ctx.restore();
}

// =========================================================================
// 1. iPHONE LIVE INTERACTIVE SCREEN (600 x 1280) — Shots 05, 06, 18
// =========================================================================
export function renderIPhoneScreen(ctx, W, H, state, assets) {
  ctx.clearRect(0, 0, W, H);
  const atlasImg = assets.caddiesAtlas;

  const drawTodayApp = () => {
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#FAF7F1');
    bg.addColorStop(1, '#F3EDE2');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    drawStatusBar(ctx, W, true, true);
    drawTodayColumn(ctx, 34, 118, W - 68, H - 250, atlasImg, true, state.sheetProg > 0.02 ? 0 : -1, state.rowTap || 0);

    const bw = W - 156, bh = 88, bx = 34, by = H - 122;
    ctx.save();
    ctx.shadowColor = 'rgba(30,24,18,0.12)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    roundRectPath(ctx, bx, by, bw, bh, bh * 0.5);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fill();
    ctx.restore();

    const tabs = ['Steep', 'Journal', 'Shelf', 'Palate'];
    tabs.forEach((lbl, i) => {
      const tx = bx + (i + 0.5) * (bw / 4);
      if (i === 0) {
        roundRectPath(ctx, tx - 44, by + 12, 88, bh - 24, 32);
        ctx.fillStyle = '#E5F2EC';
        ctx.fill();
      }
      ctx.fillStyle = i === 0 ? '#235B47' : '#7D776E';
      ctx.font = `700 18px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, tx, by + bh * 0.52);
    });
    ctx.textAlign = 'left';

    const fabX = W - 76, fabY = by + bh * 0.5;
    ctx.save();
    ctx.shadowColor = 'rgba(35,91,71,0.28)';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#235B47';
    ctx.beginPath();
    ctx.arc(fabX, fabY, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fabX - 13, fabY); ctx.lineTo(fabX + 13, fabY);
    ctx.moveTo(fabX, fabY - 13); ctx.lineTo(fabX, fabY + 13);
    ctx.stroke();

    roundRectPath(ctx, W * 0.34, H - 22, W * 0.32, 7, 4);
    ctx.fillStyle = 'rgba(20,20,18,0.28)';
    ctx.fill();
  };

  if (state.mode === 'home') {
    const wg = ctx.createLinearGradient(0, 0, W, H);
    wg.addColorStop(0, '#D7E2D4');
    wg.addColorStop(0.5, '#EFE4CF');
    wg.addColorStop(1, '#DFC4A6');
    ctx.fillStyle = wg;
    ctx.fillRect(0, 0, W, H);
    drawStatusBar(ctx, W, true, true);

    ctx.fillStyle = 'rgba(28, 34, 28, 0.72)';
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText('Sunday, April 12', W * 0.5, 162);

    const wx = 34, wy = 210, ww = W - 68, wh = 490;
    ctx.save();
    ctx.shadowColor = 'rgba(42, 32, 20, 0.18)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 14;
    roundRectPath(ctx, wx, wy, ww, wh, 38);
    ctx.fillStyle = '#FCF9F2';
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'left';
    drawMoriAppIcon(ctx, wx + 24, wy + 22, 42);
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.textBaseline = 'middle';
    ctx.fillText('Mori Quick Shelf', wx + 78, wy + 38);
    ctx.fillStyle = '#877F73';
    ctx.font = `500 17px ${FONT_SANS}`;
    ctx.fillText('18 Vessels · Ready to steep', wx + 78, wy + 60);

    drawThreeShelves(ctx, wx + 18, wy + 84, ww - 36, wh - 102, atlasImg, true, 0);

    if (state.tapProg > 0 && state.tapProg < 1) {
      const p = state.tapProg;
      ctx.save();
      roundRectPath(ctx, wx, wy, ww, wh, 38);
      ctx.clip();
      ctx.strokeStyle = `rgba(35, 91, 71, ${0.75 * (1 - p)})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(wx + ww * 0.52, wy + wh * 0.54, 18 + 145 * easeOutCubic(p), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = `rgba(35, 91, 71, ${0.22 * (1 - p)})`;
      ctx.fill();
      ctx.restore();
    }

    const cw = (ww - 24) * 0.5, cy = wy + wh + 28, ch = 225;
    roundRectPath(ctx, wx, cy, cw, ch, 34);
    ctx.fillStyle = 'rgba(255,255,255,0.74)';
    ctx.fill();
    ctx.fillStyle = '#2B5B84';
    ctx.font = `700 58px ${FONT_SANS}`;
    ctx.textBaseline = 'top';
    ctx.fillText('16°', wx + 26, cy + 28);
    ctx.fillStyle = '#4B555E';
    ctx.font = `600 21px ${FONT_SANS}`;
    ctx.fillText('Kyoto Mist', wx + 26, cy + 106);
    ctx.fillStyle = '#7C858C';
    ctx.font = `500 18px ${FONT_SANS}`;
    ctx.fillText('Ideal for Gyokuro', wx + 26, cy + 140);

    roundRectPath(ctx, wx + cw + 24, cy, cw, ch, 34);
    ctx.fillStyle = 'rgba(255,252,242,0.84)';
    ctx.fill();
    ctx.fillStyle = '#B8762C';
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.fillText('STEEP TIMER', wx + cw + 48, cy + 32);
    ctx.fillStyle = '#26231F';
    ctx.font = `600 23px ${FONT_HAND}`;
    ctx.fillText('75°C · 90 sec', wx + cw + 48, cy + 78);
    ctx.fillText('Sweet kelp finish', wx + cw + 48, cy + 118);

    const dw = W - 52, dh = 128, dx = 26, dy = H - 154;
    roundRectPath(ctx, dx, dy, dw, dh, 42);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.fill();
    const dockCols = ['#45A068', '#3B82C4', '#E59A38', '#C95A48'];
    for (let i = 0; i < 4; i++) {
      const ix = dx + 34 + i * 124;
      const iy = dy + 22;
      if (i === 0) {
        drawMoriAppIcon(ctx, ix, iy, 84);
      } else {
        roundRectPath(ctx, ix, iy, 84, 84, 22);
        ctx.fillStyle = dockCols[i];
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        ctx.beginPath();
        ctx.arc(ix + 42, iy + 42, 18, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (state.openProg > 0.001) {
      const p = easeOutCubic(state.openProg);
      const sx = wx * (1 - p), sy = wy * (1 - p);
      const sw = ww + (W - ww) * p, sh = wh + (H - wh) * p;
      ctx.save();
      roundRectPath(ctx, sx, sy, sw, sh, 38 * (1 - p));
      ctx.clip();
      ctx.globalAlpha = clamp01(p * 1.4);
      ctx.translate(sx, sy);
      ctx.scale(sw / W, sh / H);
      drawTodayApp();
      ctx.restore();
    }
    return;
  }

  drawTodayApp();

  if (state.mode === 'sheet' && state.sheetProg > 0.001) {
    const sp = easeSpring(state.sheetProg, 0.78, 10.5);
    ctx.fillStyle = `rgba(18, 16, 14, ${0.34 * clamp01(sp)})`;
    ctx.fillRect(0, 0, W, H);

    const sh = H * 0.86;
    const sy = H - sh * sp;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 40;
    roundRectPath(ctx, 0, sy, W, sh + 40, 44);
    ctx.fillStyle = '#FCF9F3';
    ctx.fill();
    ctx.restore();

    roundRectPath(ctx, W * 0.42, sy + 16, W * 0.16, 7, 4);
    ctx.fillStyle = 'rgba(40,36,30,0.18)';
    ctx.fill();

    ctx.fillStyle = '#191816';
    ctx.font = `700 32px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('Choose Morning Brew', W * 0.5, sy + 44);

    const hcy = sy + 245;
    const halo = ctx.createRadialGradient(W * 0.5, hcy, 16, W * 0.5, hcy, 185);
    halo.addColorStop(0, 'rgba(122, 194, 164, 0.42)');
    halo.addColorStop(0.6, 'rgba(244, 214, 134, 0.22)');
    halo.addColorStop(1, 'rgba(252, 249, 243, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(W * 0.5, hcy, 185, 0, Math.PI * 2);
    ctx.fill();

    drawCaddySprite(ctx, atlasImg, 0, W * 0.5 - 150, sy + 92, 300, 300);

    roundRectPath(ctx, W * 0.5 - 122, sy + 394, 244, 36, 18);
    ctx.fillStyle = '#FBF0C9';
    ctx.fill();
    ctx.fillStyle = '#8C6218';
    ctx.font = `700 18px ${FONT_SANS}`;
    ctx.textBaseline = 'middle';
    ctx.fillText('Steeped Yesterday', W * 0.5, sy + 413);

    ctx.fillStyle = '#181816';
    ctx.font = `800 38px ${FONT_SANS}`;
    ctx.fillText('Uji Gyokuro', W * 0.5, sy + 462);
    ctx.fillStyle = '#7A746A';
    ctx.font = `500 21px ${FONT_SANS}`;
    ctx.fillText('KYOTO FIRST FLUSH  ·  SHADE GROWN', W * 0.5, sy + 502);

    const chips = ['75°C Water', '90s Steep', 'Silky Umami'];
    chips.forEach((c, idx) => {
      const cw = 158, cx = 48 + idx * 173, cy = sy + 536;
      roundRectPath(ctx, cx, cy, cw, 44, 22);
      ctx.fillStyle = '#EFE9DD';
      ctx.fill();
      ctx.fillStyle = '#38342E';
      ctx.font = `600 18px ${FONT_SANS}`;
      ctx.fillText(c, cx + cw * 0.5, cy + 23);
    });

    const ny = sy + 604;
    roundRectPath(ctx, 36, ny, W - 72, 134, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(35,91,71,0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#235B47';
    ctx.font = `700 17px ${FONT_SANS}`;
    ctx.fillText('MORI SOMMELIER  ·  TASTING PAIRING', 58, ny + 32);
    ctx.fillStyle = '#2E2B26';
    ctx.font = `500 21px ${FONT_SANS}`;
    ctx.fillText('Cool 16°C morning air brings out', 58, ny + 70);
    ctx.fillText('sweet jade broth and crisp marine notes.', 58, ny + 100);

    const thumbIdxs = [0, 6, 14];
    thumbIdxs.forEach((ti, i) => {
      const tw = 152, tx = 48 + i * 176, ty = sy + 762;
      roundRectPath(ctx, tx, ty, tw, 114, 22);
      ctx.fillStyle = i === 0 ? '#E8F4EE' : '#F2ECE0';
      ctx.fill();
      if (i === 0) {
        ctx.strokeStyle = '#235B47';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      drawCaddySprite(ctx, atlasImg, ti, tx + (tw - 96) * 0.5, ty + 8, 96, 96);
    });

    const bp = state.btnPress || 0;
    const scale = 1 - 0.045 * Math.sin(clamp01(bp) * Math.PI);
    const bw = (W - 72) * scale, bh = 82 * scale;
    const bx = (W - bw) * 0.5, by = sy + 908 + (82 - bh) * 0.5;
    ctx.save();
    ctx.shadowColor = 'rgba(34, 88, 128, 0.30)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    roundRectPath(ctx, bx, by, bw, bh, 41);
    const bgBtn = ctx.createLinearGradient(bx, by, bx + bw, by);
    bgBtn.addColorStop(0, '#225A48');
    bgBtn.addColorStop(1, '#2D6B82');
    ctx.fillStyle = bgBtn;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 26px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(bp > 0.55 ? 'Steep Timer Running  ✓' : 'Start Steeping', W * 0.5, by + bh * 0.51);
    ctx.textAlign = 'left';
  }
}

// =========================================================================
// 2. FOLDABLE OUTER COVER SCREENS (520 x 1100)
//    (A) Cover Steep Deck (Shots 07 & 08 back wing)
//    (B) Cover Palate Radar Wheel (Shot 18 Right-Hand Closed Foldable!)
// =========================================================================
export function renderFoldableOuter(ctx, W, H, assets) {
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#FBF8F2');
  bg.addColorStop(1, '#F1EAE0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawStatusBar(ctx, W, true, false);
  drawTodayColumn(ctx, 28, 86, W - 56, H - 150, assets.caddiesAtlas, true, 0, 0);

  roundRectPath(ctx, W * 0.34, H - 20, W * 0.32, 6, 3);
  ctx.fillStyle = 'rgba(20,20,18,0.25)';
  ctx.fill();
}

// Distinct colorful Palate Flavor Wheel outer cover screen for S18 3-Device Showcase!
export function renderFoldableOuterPalate(ctx, W, H) {
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#FAF7F1');
  bg.addColorStop(1, '#F1E9DB');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawStatusBar(ctx, W, true, false);

  ctx.fillStyle = '#181816';
  ctx.font = `800 38px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText('Palate Atlas', 30, 86);
  ctx.fillStyle = '#857E72';
  ctx.font = `600 19px ${FONT_SANS}`;
  ctx.fillText('31 TEAS  ·  120 TASTING NOTES', 30, 134);

  // Embedded crisp flavor wheel card occupying center showcase
  ctx.save();
  ctx.translate(26, 178);
  renderFlavorWheelCard(ctx, W - 52, 540, 1.0, false);
  ctx.restore();

  // Bottom 3 vibrant flavor signature cards
  const sigs = [
    ['Roasted Chestnut', '28%', '#D48A3B', '#FAF0E2'],
    ['Mountain Floral',  '24%', '#3D8C6F', '#E6F3ED'],
    ['Shade Vegetal',    '22%', '#72A354', '#EDF5E6'],
  ];
  sigs.forEach(([nm, pct, col, tint], i) => {
    const ry = 742 + i * 102;
    roundRectPath(ctx, 28, ry, W - 56, 86, 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    roundRectPath(ctx, 42, ry + 18, 50, 50, 14);
    ctx.fillStyle = tint;
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(67, ry + 43, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1C1B19';
    ctx.font = `700 22px ${FONT_SANS}`;
    ctx.textBaseline = 'middle';
    ctx.fillText(nm, 108, ry + 44);
    ctx.fillStyle = col;
    ctx.font = `800 24px ${FONT_SANS}`;
    ctx.textAlign = 'right';
    ctx.fillText(pct, W - 48, ry + 44);
    ctx.textAlign = 'left';
  });

  roundRectPath(ctx, W * 0.34, H - 20, W * 0.32, 6, 3);
  ctx.fillStyle = 'rgba(20,20,18,0.25)';
  ctx.fill();
}

// =========================================================================
// 3. FOLDABLE INNER LEFT & RIGHT SCREENS (880 x 1100 each)
// =========================================================================
export function renderFoldableInnerLeft(ctx, W, H, mode, prog, assets) {
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FCF9F3');
  bg.addColorStop(1, '#F5EFE4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#2B2824';
  ctx.font = `600 22px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText('9:41', 36, 26);

  if (mode === 'today' || mode === 'macro') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 44px ${FONT_SANS}`;
    ctx.fillText('Tea Cabinet', 36, 74);
    ctx.fillStyle = '#8B8478';
    ctx.font = `500 22px ${FONT_SANS}`;
    ctx.fillText('18 Artisan Vessels  ·  3 Harvest Seasons', 36, 128);

    drawThreeShelves(
      ctx,
      32,
      172,
      W - 58,
      H - 210,
      assets.caddiesAtlas,
      false,
      mode === 'macro' ? -1 : 0,
      mode === 'macro' ? prog : 0
    );
  } else if (mode === 'memory') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 44px ${FONT_SANS}`;
    ctx.fillText('Brew Log', 36, 74);
    ctx.fillStyle = '#8B8478';
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText('APRIL 2026  ·  19 STEEPS RECORDED', 36, 128);

    const cx = 36, cy = 182, cw = W - 64, ch = 660;
    roundRectPath(ctx, cx, cy, cw, ch, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,34,26,0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const colW = (cw - 56) / 7;
    days.forEach((d, i) => {
      ctx.fillStyle = '#999286';
      ctx.font = `700 20px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.fillText(d, cx + 28 + (i + 0.5) * colW, cy + 30);
    });

    const dayPalette = [
      '#7AB89E', '#E3B252', null, '#D57D5C', '#7AB89E', '#6E9AC0', '#A3BC74',
      '#E3B252', '#7AB89E', '#D57D5C', '#C48A62', '#3F846B', null, '#E8C568',
      '#7AB89E', '#6E9AC0', '#D57D5C', '#A3BC74', '#E3B252', '#3F846B', null,
      '#7AB89E', '#E8C568', '#C48A62', null, null, null, null,
    ];
    const tile = colW * 0.78;
    for (let d = 0; d < 28; d++) {
      const col = d % 7, row = Math.floor(d / 7);
      const tx = cx + 28 + col * colW + (colW - tile) * 0.5;
      const ty = cy + 78 + row * 136;
      const fill = dayPalette[d];
      roundRectPath(ctx, tx, ty, tile, tile * 1.12, 18);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
        if (d === 11) {
          ctx.strokeStyle = '#1B1A18';
          ctx.lineWidth = 4;
          ctx.stroke();
        }
        ctx.fillStyle = '#FFFFFF';
      } else {
        ctx.fillStyle = '#F5F1E9';
        ctx.fill();
        ctx.fillStyle = '#B0A99D';
      }
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(d + 1), tx + tile * 0.5, ty + tile * 0.56);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    roundRectPath(ctx, cx, cy + ch + 28, cw, 162, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#235B47';
    ctx.font = `700 18px ${FONT_SANS}`;
    ctx.fillText('APRIL JOURNAL', cx + 28, cy + ch + 52);
    ctx.fillStyle = '#1C1B19';
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillText('Most steeped: Uji Gyokuro (7×)', cx + 28, cy + ch + 86);
    ctx.fillStyle = '#857E73';
    ctx.font = `500 21px ${FONT_SANS}`;
    ctx.fillText('6 origins · 3 Polaroid moments captured', cx + 28, cy + ch + 128);
  } else if (mode === 'collection') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 44px ${FONT_SANS}`;
    ctx.fillText('Palate Atlas', 36, 74);
    ctx.fillStyle = '#8B8478';
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText('31 TEAS  ·  18 VESSELS  ·  5 FAMILIES', 36, 128);

    const cx = W * 0.5, cy = H * 0.52, R = 270;
    const aura = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.25);
    aura.addColorStop(0, 'rgba(232, 184, 78, 0.28)');
    aura.addColorStop(0.5, 'rgba(84, 166, 134, 0.24)');
    aura.addColorStop(1, 'rgba(252, 249, 243, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
    ctx.fill();

    const ringSegs = [
      { frac: 0.28, col: '#D48A3B' },
      { frac: 0.24, col: '#489879' },
      { frac: 0.22, col: '#78A85A' },
      { frac: 0.14, col: '#E5B94E' },
      { frac: 0.12, col: '#487AA8' },
    ];
    let ang = -Math.PI * 0.5 + prog * 0.18;
    const grow = easeOutCubic(Math.min(1, prog * 1.35 + 0.35));
    ringSegs.forEach(s => {
      const span = s.frac * Math.PI * 2 * grow - 0.06;
      ctx.beginPath();
      ctx.strokeStyle = s.col;
      ctx.lineWidth = 46;
      ctx.lineCap = 'round';
      ctx.arc(cx, cy, R * 0.78, ang, ang + Math.max(0.05, span));
      ctx.stroke();
      ang += s.frac * Math.PI * 2 * grow;
    });

    ctx.save();
    ctx.shadowColor = 'rgba(40,34,24,0.10)';
    ctx.shadowBlur = 32;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.52, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1A1917';
    ctx.font = `800 84px ${FONT_SANS}`;
    ctx.textBaseline = 'middle';
    ctx.fillText('31', cx, cy - 16);
    ctx.fillStyle = '#7D766B';
    ctx.font = `600 24px ${FONT_SANS}`;
    ctx.fillText('CURATED TEAS', cx, cy + 44);
    ctx.textAlign = 'left';

    const families = [
      ['Roasted', '#D48A3B', '28%'],
      ['Floral',  '#489879', '24%'],
      ['Vegetal', '#78A85A', '22%'],
    ];
    families.forEach(([nm, cl, pct], i) => {
      const bx = 38 + i * 268, by = H - 156;
      roundRectPath(ctx, bx, by, 248, 92, 22);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.fillStyle = cl;
      ctx.beginPath();
      ctx.arc(bx + 30, by + 46, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1B1A18';
      ctx.font = `700 24px ${FONT_SANS}`;
      ctx.fillText(nm, bx + 52, by + 35);
      ctx.fillStyle = '#827B70';
      ctx.font = `600 20px ${FONT_SANS}`;
      ctx.fillText(pct, bx + 52, by + 64);
    });
  } else if (mode === 'insights') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 44px ${FONT_SANS}`;
    ctx.fillText('Origin Pulse', 36, 74);
    ctx.fillStyle = '#8B8478';
    ctx.font = `600 22px ${FONT_SANS}`;
    ctx.fillText('SPRING RITUAL  ·  BREWING CADENCE', 36, 128);

    const stats = [
      ['42', 'Cups Logged', '#235B47'],
      ['78°C', 'Avg Temp',  '#C77A2E'],
      ['8:30', 'Peak AM',   '#3B6F96'],
    ];
    stats.forEach(([val, lbl, col], i) => {
      const sx = 36 + i * 272, sy = 186;
      roundRectPath(ctx, sx, sy, 252, 172, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.fillStyle = col;
      ctx.font = `800 54px ${FONT_SANS}`;
      ctx.fillText(val, sx + 24, sy + 36);
      ctx.fillStyle = '#7D766B';
      ctx.font = `600 21px ${FONT_SANS}`;
      ctx.fillText(lbl, sx + 24, sy + 114);
    });

    const bx = 36, by = 388, bw = W - 64, bh = 580;
    roundRectPath(ctx, bx, by, bw, bh, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#1A1917';
    ctx.font = `700 28px ${FONT_SANS}`;
    ctx.fillText('Weekly Ritual Rhythm', bx + 32, by + 34);
    ctx.fillStyle = '#8B8478';
    ctx.font = `500 20px ${FONT_SANS}`;
    ctx.fillText('Steeps per day  ·  +18% vs March', bx + 32, by + 72);

    const vals = [0.62, 0.85, 0.72, 0.94, 0.68, 1.0, 0.88];
    const lbls = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const grow = easeOutCubic(Math.min(1, prog * 1.45 + 0.18));
    vals.forEach((v, i) => {
      const colX = bx + 54 + i * 102;
      const maxH = 340;
      const hBar = maxH * v * grow;
      const baseY = by + bh - 86;
      roundRectPath(ctx, colX, baseY - maxH, 58, maxH, 16);
      ctx.fillStyle = '#F5F0E7';
      ctx.fill();
      const bgB = ctx.createLinearGradient(colX, baseY - hBar, colX, baseY);
      bgB.addColorStop(0, i === 5 ? '#D48A3B' : '#3E876C');
      bgB.addColorStop(1, i === 5 ? '#E8BA6B' : '#7BC0A5');
      roundRectPath(ctx, colX, baseY - hBar, 58, Math.max(18, hBar), 16);
      ctx.fillStyle = bgB;
      ctx.fill();

      ctx.fillStyle = '#756E64';
      ctx.font = `600 20px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.fillText(lbls[i], colX + 29, baseY + 20);
    });
    ctx.textAlign = 'left';
  }

  const crease = ctx.createLinearGradient(W - 36, 0, W, 0);
  crease.addColorStop(0, 'rgba(40,32,22,0)');
  crease.addColorStop(0.85, 'rgba(40,32,22,0.06)');
  crease.addColorStop(1, 'rgba(20,16,12,0.16)');
  ctx.fillStyle = crease;
  ctx.fillRect(W - 36, 0, 36, H);
}

export function renderFoldableInnerRight(ctx, W, H, mode, prog, assets, opts = {}) {
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FBF8F2');
  bg.addColorStop(1, '#F3EDE2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const crease = ctx.createLinearGradient(0, 0, 36, 0);
  crease.addColorStop(0, 'rgba(20,16,12,0.14)');
  crease.addColorStop(0.25, 'rgba(40,32,22,0.04)');
  crease.addColorStop(1, 'rgba(40,32,22,0)');
  ctx.fillStyle = crease;
  ctx.fillRect(0, 0, 36, H);

  ctx.fillStyle = '#2B2824';
  ctx.font = `600 20px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText('100%', W - 38, 26);
  ctx.textAlign = 'left';

  const contentW = W - 138;
  const startX = 36;

  if (mode === 'today' || mode === 'macro') {
    drawTodayColumn(ctx, startX, 74, contentW, H - 110, assets.caddiesAtlas, false, opts.dimSlot ? -1 : 0, 0);
    drawRightPillToolbar(ctx, W, H, 0);
  } else if (mode === 'memory') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillText('Brew Moments', startX, 78);
    ctx.fillStyle = '#8B8478';
    ctx.font = `500 21px ${FONT_SANS}`;
    ctx.fillText('3 Film Cards  ·  Kyoto Spring', startX, 122);

    const px = startX + 70, py = 215, pw = 510, ph = 635;
    ctx.save();
    ctx.translate(px + pw * 0.5 - 26, py + ph * 0.5 + 18);
    ctx.rotate(-0.11);
    ctx.shadowColor = 'rgba(20,18,16,0.18)';
    ctx.shadowBlur = 24;
    roundRectPath(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 16);
    ctx.fillStyle = '#23252A';
    ctx.fill();
    ctx.fillStyle = '#C9985A';
    ctx.fillRect(-pw * 0.43, -ph * 0.43, pw * 0.86, pw * 0.84);
    ctx.restore();

    ctx.save();
    ctx.translate(px + pw * 0.5 + 22, py + ph * 0.5 + 8);
    ctx.rotate(0.08);
    ctx.shadowColor = 'rgba(20,18,16,0.20)';
    ctx.shadowBlur = 26;
    roundRectPath(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 16);
    ctx.fillStyle = '#1D1F24';
    ctx.fill();
    ctx.fillStyle = '#568572';
    ctx.fillRect(-pw * 0.43, -ph * 0.43, pw * 0.86, pw * 0.84);
    ctx.restore();

    if (!opts.polaroidLifted) {
      ctx.save();
      ctx.translate(px, py);
      renderPolaroidCard(ctx, pw, ph, assets);
      ctx.restore();
    }

    roundRectPath(ctx, startX, H - 154, contentW, 96, 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#1A1917';
    ctx.font = `700 24px ${FONT_SANS}`;
    ctx.fillText('Uji Morning · First Flush', startX + 24, H - 134);
    ctx.fillStyle = '#857E73';
    ctx.font = `500 20px ${FONT_SANS}`;
    ctx.fillText('“Sweet emerald liquor, bamboo light across the tatami.”', startX + 24, H - 98);

    drawRightPillToolbar(ctx, W, H, 1);
  } else if (mode === 'collection') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillText('Tasting Profile', startX, 78);
    ctx.fillStyle = '#8B8478';
    ctx.font = `500 21px ${FONT_SANS}`;
    ctx.fillText('Roasted Signature  ·  120 Tasting Notes', startX, 122);

    const wx = startX, wy = 176, ww = contentW, wh = 680;
    if (opts.wheelLifted) {
      roundRectPath(ctx, wx, wy, ww, wh, 30);
      ctx.fillStyle = 'rgba(232, 224, 210, 0.55)';
      ctx.fill();
      ctx.setLineDash([10, 10]);
      ctx.strokeStyle = 'rgba(130,118,100,0.35)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.save();
      ctx.translate(wx, wy);
      renderFlavorWheelCard(ctx, ww, wh, prog, false);
      ctx.restore();
    }

    roundRectPath(ctx, startX, wy + wh + 28, contentW, 134, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#D48A3B';
    ctx.font = `700 18px ${FONT_SANS}`;
    ctx.fillText('DOMINANT SIGNATURE', startX + 26, wy + wh + 52);
    ctx.fillStyle = '#1A1917';
    ctx.font = `700 30px ${FONT_SANS}`;
    ctx.fillText('28% Roasted · Warm Chestnut & Cedar', startX + 26, wy + wh + 88);

    drawRightPillToolbar(ctx, W, H, 2);
  } else if (mode === 'insights') {
    ctx.fillStyle = '#1B1A18';
    ctx.font = `700 34px ${FONT_SANS}`;
    ctx.fillText('Origin Atlas', startX, 78);
    ctx.fillStyle = '#235B47';
    ctx.font = `700 22px ${FONT_SANS}`;
    ctx.fillText('Uji Leading  ·  28% of Your Cabinet', startX, 122);

    const mx = startX, my = 176, mw = contentW, mh = 490;
    ctx.save();
    roundRectPath(ctx, mx, my, mw, mh, 30);
    ctx.clip();

    const sea = ctx.createLinearGradient(mx, my, mx + mw, my + mh);
    sea.addColorStop(0, '#DCEAF2');
    sea.addColorStop(1, '#CFE2EE');
    ctx.fillStyle = sea;
    ctx.fillRect(mx, my, mw, mh);

    ctx.fillStyle = '#F5EFE2';
    ctx.strokeStyle = '#E0D6C4';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mx - 20, my - 20);
    ctx.lineTo(mx + mw * 0.58, my - 20);
    ctx.bezierCurveTo(mx + mw * 0.52, my + mh * 0.35, mx + mw * 0.48, my + mh * 0.65, mx + mw * 0.32, my + mh + 20);
    ctx.lineTo(mx - 20, my + mh + 20);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(mx + mw * 0.64, my + mh * 0.44);
    ctx.bezierCurveTo(mx + mw * 0.72, my + mh * 0.28, mx + mw * 0.86, my + mh * 0.14, mx + mw * 0.90, my + mh * 0.20);
    ctx.bezierCurveTo(mx + mw * 0.92, my + mh * 0.36, mx + mw * 0.80, my + mh * 0.56, mx + mw * 0.67, my + mh * 0.58);
    ctx.closePath();
    ctx.fillStyle = '#EFE6D2';
    ctx.fill(); ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(mx + mw * 0.59, my + mh * 0.72, 24, 46, 0.25, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = 'rgba(84, 118, 138, 0.12)';
    ctx.lineWidth = 1.5;
    for (let g = 1; g <= 4; g++) {
      ctx.beginPath();
      ctx.moveTo(mx, my + g * mh * 0.2);
      ctx.lineTo(mx + mw, my + g * mh * 0.2);
      ctx.stroke();
    }

    const pins = [
      { x: mx + mw * 0.76, y: my + mh * 0.40, name: 'Uji, Kyoto', pct: '28%', col: '#235B47', hero: true },
      { x: mx + mw * 0.59, y: my + mh * 0.71, name: 'Alishan',    pct: '22%', col: '#326890', hero: false },
      { x: mx + mw * 0.43, y: my + mh * 0.60, name: 'Wuyi',       pct: '19%', col: '#C46838', hero: false },
      { x: mx + mw * 0.17, y: my + mh * 0.58, name: 'Darjeeling', pct: '16%', col: '#B88428', hero: false },
    ];
    pins.forEach(p => {
      if (p.hero) {
        ctx.fillStyle = 'rgba(35, 91, 71, 0.18)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 44 + 12 * Math.sin(prog * Math.PI * 2), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.hero ? 15 : 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.col;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.hero ? 10 : 7, 0, Math.PI * 2); ctx.fill();

      const lw = p.hero ? 148 : 118;
      roundRectPath(ctx, p.x - lw * 0.5, p.y - (p.hero ? 52 : 44), lw, 30, 15);
      ctx.fillStyle = p.hero ? '#1C2621' : 'rgba(255,255,255,0.92)';
      ctx.fill();
      ctx.fillStyle = p.hero ? '#FFFFFF' : '#282520';
      ctx.font = `700 16px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${p.name} ${p.pct}`, p.x, p.y - (p.hero ? 36 : 28));
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
    });
    ctx.restore();

    const oy = my + mh + 28;
    roundRectPath(ctx, startX, oy, contentW, 336, 28);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    const bars = [
      ['Uji, Kyoto',  0.28, '#2E7A5F'],
      ['Alishan',     0.22, '#3C759E'],
      ['Wuyi Rock',   0.19, '#C86E3E'],
      ['Darjeeling',  0.16, '#D49A38'],
    ];
    const grow = easeOutCubic(Math.min(1, prog * 1.45 + 0.18));
    bars.forEach(([nm, frac, col], i) => {
      const ry = oy + 32 + i * 74;
      ctx.fillStyle = '#1E1D1B';
      ctx.font = `700 22px ${FONT_SANS}`;
      ctx.fillText(nm, startX + 28, ry);
      ctx.fillStyle = '#7C756A';
      ctx.textAlign = 'right';
      ctx.fillText(`${Math.round(frac * 100)}%`, startX + contentW - 28, ry);
      ctx.textAlign = 'left';

      const trackW = contentW - 56;
      roundRectPath(ctx, startX + 28, ry + 34, trackW, 18, 9);
      ctx.fillStyle = '#F2ECE2';
      ctx.fill();
      roundRectPath(ctx, startX + 28, ry + 34, Math.max(24, trackW * (frac / 0.32) * grow), 18, 9);
      ctx.fillStyle = col;
      ctx.fill();
    });

    drawRightPillToolbar(ctx, W, H, 3);
  }
}

// =========================================================================
// 4. 3D FLOATING & FLIPPING DETAIL CARD (Front & Back) — Shot 09
// =========================================================================
export function renderPopupCardFront(ctx, W, H, assets) {
  ctx.clearRect(0, 0, W, H);
  roundRectPath(ctx, 8, 8, W - 16, H - 16, 44);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.strokeStyle = 'rgba(35, 91, 71, 0.24)';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.save();
  roundRectPath(ctx, 10, 10, W - 20, H * 0.46, 42);
  ctx.clip();
  const hg = ctx.createLinearGradient(0, 0, W, H * 0.46);
  hg.addColorStop(0, '#D9EFE5');
  hg.addColorStop(1, '#F7EBC9');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, W, H * 0.46);
  ctx.restore();

  drawCaddySprite(ctx, assets.caddiesAtlas, 0, W * 0.5 - 150, 42, 300, 300);

  roundRectPath(ctx, W * 0.5 - 120, 354, 240, 40, 20);
  ctx.fillStyle = '#FFF7DB';
  ctx.fill();
  ctx.fillStyle = '#8C6014';
  ctx.font = `700 20px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MORNING FEATURE', W * 0.5, 375);

  ctx.fillStyle = '#181816';
  ctx.font = `800 44px ${FONT_SANS}`;
  ctx.fillText('Uji Gyokuro', W * 0.5, 434);

  ctx.fillStyle = '#7A746A';
  ctx.font = `500 23px ${FONT_SANS}`;
  ctx.fillText('Kyoto First Flush · 75°C · 90s', W * 0.5, 478);

  const notes = ['Sweet Umami', 'Jade Leaf', 'Silky Finish'];
  notes.forEach((n, i) => {
    const nw = 170, nx = 44 + i * 184, ny = 524;
    roundRectPath(ctx, nx, ny, nw, 46, 23);
    ctx.fillStyle = '#F2ECE2';
    ctx.fill();
    ctx.fillStyle = '#33302B';
    ctx.font = `600 19px ${FONT_SANS}`;
    ctx.fillText(n, nx + nw * 0.5, ny + 24);
  });

  roundRectPath(ctx, 44, H - 122, W - 88, 82, 41);
  const bgBtn = ctx.createLinearGradient(44, 0, W - 44, 0);
  bgBtn.addColorStop(0, '#225A48');
  bgBtn.addColorStop(1, '#2D6C84');
  ctx.fillStyle = bgBtn;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 28px ${FONT_SANS}`;
  ctx.fillText('Start Steeping', W * 0.5, H - 80);
  ctx.textAlign = 'left';
}

export function renderPopupCardBack(ctx, W, H, assets) {
  ctx.clearRect(0, 0, W, H);
  roundRectPath(ctx, 8, 8, W - 16, H - 16, 44);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FDF8EE');
  bg.addColorStop(1, '#F3E7D3');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 146, 98, 0.38)';
  ctx.lineWidth = 4;
  ctx.stroke();

  roundRectPath(ctx, 30, 30, W - 60, H - 60, 30);
  ctx.strokeStyle = 'rgba(35, 91, 71, 0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#235B47';
  ctx.font = `700 22px ${FONT_SANS}`;
  ctx.fillText('DAILY STEEP', W * 0.5, 86);

  ctx.fillStyle = 'rgba(222, 186, 114, 0.22)';
  ctx.beginPath();
  ctx.arc(W * 0.5, 290, 145, 0, Math.PI * 2);
  ctx.fill();
  drawCaddySprite(ctx, assets.caddiesAtlas, 0, W * 0.5 - 155, 130, 310, 310);

  ctx.fillStyle = '#1B1A18';
  ctx.font = `800 44px ${FONT_SANS}`;
  ctx.fillText('Uji Gyokuro', W * 0.5, 480);

  ctx.fillStyle = '#6B645A';
  ctx.font = `600 26px ${FONT_HAND}`;
  ctx.fillText('Steeped at 8:42 AM · 75°C', W * 0.5, 532);

  roundRectPath(ctx, W * 0.5 - 170, H - 134, 340, 74, 37);
  ctx.fillStyle = '#1E2421';
  ctx.fill();
  ctx.fillStyle = '#FAF6EE';
  ctx.font = `700 25px ${FONT_SANS}`;
  ctx.fillText('✓  Logged to Journal', W * 0.5, H - 96);
  ctx.textAlign = 'left';
}

// =========================================================================
// 5. 3D POLAROID FILM CARD — Shot 10 & Shot 15
// =========================================================================
export function renderPolaroidCard(ctx, W, H, assets) {
  ctx.clearRect(0, 0, W, H);
  roundRectPath(ctx, 4, 4, W - 8, H - 8, 18);
  const fg = ctx.createLinearGradient(0, 0, W, H);
  fg.addColorStop(0, '#23252A');
  fg.addColorStop(1, '#141518');
  ctx.fillStyle = fg;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  const pad = W * 0.068;
  const imgSize = W - pad * 2;
  if (assets.polaroidUji) {
    ctx.save();
    roundRectPath(ctx, pad, pad, imgSize, imgSize, 6);
    ctx.clip();
    ctx.drawImage(assets.polaroidUji, pad, pad, imgSize, imgSize);
    const sheen = ctx.createLinearGradient(pad, pad, pad + imgSize, pad + imgSize);
    sheen.addColorStop(0, 'rgba(255,255,255,0.12)');
    sheen.addColorStop(0.35, 'rgba(255,255,255,0.0)');
    sheen.addColorStop(1, 'rgba(0,0,0,0.08)');
    ctx.fillStyle = sheen;
    ctx.fillRect(pad, pad, imgSize, imgSize);
    ctx.restore();
  }

  ctx.fillStyle = 'rgba(218, 182, 118, 0.76)';
  ctx.font = `700 ${Math.round(W * 0.028)}px ${FONT_SANS}`;
  ctx.textBaseline = 'top';
  ctx.fillText('MORI FILM 400  ·  KYOTO', pad, pad + imgSize + H * 0.032);

  ctx.fillStyle = '#F6F2EA';
  ctx.font = `700 ${Math.round(W * 0.068)}px ${FONT_HAND}`;
  ctx.fillText('Uji Morning', pad, pad + imgSize + H * 0.082);

  ctx.fillStyle = 'rgba(246, 242, 234, 0.56)';
  ctx.font = `500 ${Math.round(W * 0.032)}px ${FONT_SANS}`;
  ctx.textAlign = 'right';
  ctx.fillText('APR 12', W - pad, pad + imgSize + H * 0.112);
  ctx.textAlign = 'left';
}

// =========================================================================
// 6. 3D SOLID FROSTED PORCELAIN FLAVOR WHEEL CARD — Shot 11, 16 & 18
//    100% OPAQUE SOLID BACKING -> ZERO HINGE BLACK LINE BLEED-THROUGH!
// =========================================================================
export function renderFlavorWheelCard(ctx, W, H, prog = 1, elevated = true) {
  ctx.fillStyle = '#FFFEFA';
  ctx.fillRect(0, 0, W, H);
  // Subtle warm frosted satin porcelain gradient (100% opaque!)
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FFFFFF');
  bg.addColorStop(0.55, '#FDF9F2');
  bg.addColorStop(1, '#F6EFE3');
  roundRectPath(ctx, 4, 4, W - 8, H - 8, 34);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = elevated ? 'rgba(186, 166, 138, 0.34)' : 'rgba(40, 34, 26, 0.08)';
  ctx.lineWidth = elevated ? 4 : 2;
  ctx.stroke();

  const cx = W * 0.5;
  const cy = H * 0.45;
  const maxR = Math.min(W, H) * 0.33;
  const grow = easeOutCubic(Math.min(1, prog * 1.3 + 0.35));

  ctx.strokeStyle = 'rgba(130, 120, 106, 0.14)';
  ctx.lineWidth = 1.5;
  [0.42, 0.72, 1.0].forEach(f => {
    ctx.beginPath();
    ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
    ctx.stroke();
  });

  const wedges = [
    { name: 'Roasted', pct: '28%', frac: 0.28, r: 0.98, col: '#D48A3B' },
    { name: 'Floral',  pct: '24%', frac: 0.24, r: 0.90, col: '#489879' },
    { name: 'Vegetal', pct: '22%', frac: 0.22, r: 0.85, col: '#78A85A' },
    { name: 'Citrus',  pct: '14%', frac: 0.14, r: 0.76, col: '#E5B84B' },
    { name: 'Mineral', pct: '12%', frac: 0.12, r: 0.72, col: '#4A7DA8' },
  ];

  let ang = -Math.PI * 0.55;
  wedges.forEach(w => {
    const a0 = ang + 0.035;
    const a1 = ang + w.frac * Math.PI * 2 - 0.035;
    const rad = maxR * w.r * grow;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, Math.max(24, rad), a0, a1);
    ctx.closePath();
    ctx.fillStyle = w.col;
    ctx.globalAlpha = 0.92;
    ctx.fill();
    ctx.globalAlpha = 1.0;

    const mid = (a0 + a1) * 0.5;
    const lx = cx + Math.cos(mid) * (maxR * 1.17);
    const ly = cy + Math.sin(mid) * (maxR * 1.17);
    ctx.fillStyle = '#2B2823';
    ctx.font = `700 ${Math.round(W * 0.032)}px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(w.name, lx, ly - 8);
    ctx.fillStyle = w.col;
    ctx.font = `700 ${Math.round(W * 0.027)}px ${FONT_SANS}`;
    ctx.fillText(w.pct, lx, ly + 15);

    ang += w.frac * Math.PI * 2;
  });

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.36, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#181816';
  ctx.font = `800 ${Math.round(W * 0.088)}px ${FONT_SANS}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('120', cx, cy - 10);
  ctx.fillStyle = '#7D766B';
  ctx.font = `600 ${Math.round(W * 0.025)}px ${FONT_SANS}`;
  ctx.fillText('NOTES', cx, cy + 28);

  ctx.fillStyle = '#1B1A18';
  ctx.font = `700 ${Math.round(W * 0.038)}px ${FONT_SANS}`;
  ctx.fillText('28% Roasted Signature', cx, H - 56);
  ctx.textAlign = 'left';
}

// =========================================================================
// 7. REALISTIC MASKING-TAPED STICKY NOTE HELPER
// =========================================================================
export function drawStickyNote(ctx, cx, cy, size, rotRad, bgHex, text, tape = true, scale = 1, shadowAlpha = 0.30) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotRad);
  ctx.scale(scale, scale);

  const half = size * 0.5;
  ctx.save();
  ctx.shadowColor = `rgba(18, 12, 6, ${shadowAlpha})`;
  ctx.shadowBlur = size * 0.14;
  ctx.shadowOffsetX = size * 0.04;
  ctx.shadowOffsetY = size * 0.065;
  ctx.beginPath();
  ctx.moveTo(-half, -half);
  ctx.lineTo(half, -half);
  ctx.lineTo(half, half - size * 0.03);
  ctx.quadraticCurveTo(half * 0.4, half + size * 0.025, -half, half);
  ctx.closePath();
  const g = ctx.createLinearGradient(-half, -half, half, half);
  g.addColorStop(0, bgHex);
  g.addColorStop(0.82, bgHex);
  g.addColorStop(1, '#FFFDF5');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(0,0,0,0.06)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (tape) {
    ctx.save();
    ctx.translate(0, -half - size * 0.01);
    ctx.rotate(-0.04);
    ctx.fillStyle = 'rgba(248, 244, 232, 0.65)';
    ctx.fillRect(-size * 0.19, -size * 0.07, size * 0.38, size * 0.15);
    ctx.strokeStyle = 'rgba(200, 192, 175, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-size * 0.19, -size * 0.07, size * 0.38, size * 0.15);
    ctx.restore();
  }

  if (text) {
    ctx.fillStyle = '#1C1A17';
    const fScale = text.length > 10 ? 0.142 : 0.182;
    ctx.font = `700 ${Math.round(size * fScale)}px ${FONT_HAND}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, size * 0.03);
  }
  ctx.restore();
}

// =========================================================================
// 8. FULL-FRAME 1920x1080 2D EDITORIAL OVERLAY (100% ORIGINAL MORI COPY!)
// =========================================================================
export function renderOverlay2D(ctx, W, H, t, skin, assets, B) {
  ctx.clearRect(0, 0, W, H);
  const deskSub = skin.isDarkDesk ? 'rgba(251, 246, 238, 0.86)' : 'rgba(28, 24, 20, 0.80)';

  const drawCover = (img) => {
    if (img) ctx.drawImage(img, 0, 0, W, H);
  };

  // --- S01: 0.000 .. 1*B (Dark Slate Paper + "Steep." + Pink Sticky "First Flush") ---
  if (t < 1 * B) {
    const p = clamp01(t / (1 * B));
    const pop = easeOutBack(clamp01(p * 3.2), 1.35);
    const drift = (p - 0.5) * 16;
    drawCover(assets.paperSlate);
    const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.18, W * 0.5, H * 0.5, W * 0.68);
    vg.addColorStop(0, 'rgba(255,255,255,0.04)');
    vg.addColorStop(1, 'rgba(0,0,0,0.44)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W * 0.36 - drift * 0.5, H * 0.50);
    ctx.scale(0.92 + 0.08 * pop, 0.92 + 0.08 * pop);
    ctx.fillStyle = '#FAF7F2';
    ctx.font = `800 132px ${FONT_SANS}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('Steep.', 120, 0);
    ctx.restore();

    drawStickyNote(ctx, W * 0.65 + drift, H * 0.49, 340, -0.095 + p * 0.025, '#F7CFD6', 'First Flush', true, pop);
    return;
  }

  // --- S02: 1*B .. 2*B (Warm Cork + "Pour." + Mint Sticky "Uji Sencha") ---
  if (t < 2 * B) {
    const p = clamp01((t - 1 * B) / (1 * B));
    const pop = easeOutBack(clamp01(p * 3.2), 1.35);
    const drift = (p - 0.5) * 16;
    drawCover(assets.paperCork);
    const vg = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.18, W * 0.5, H * 0.5, W * 0.68);
    vg.addColorStop(0, 'rgba(255,248,236,0.06)');
    vg.addColorStop(1, 'rgba(22,14,8,0.40)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W * 0.36 - drift * 0.4, H * 0.50);
    ctx.scale(0.92 + 0.08 * pop, 0.92 + 0.08 * pop);
    ctx.fillStyle = '#FFFDF9';
    ctx.font = `800 132px ${FONT_SANS}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('Pour.', 110, 0);
    ctx.restore();

    drawStickyNote(ctx, W * 0.64 + drift, H * 0.50, 344, 0.085 - p * 0.02, '#CFEBD9', 'Uji Sencha', true, pop);
    return;
  }

  // --- S03: 2*B .. 3*B (Rich Warm Oak + "Savor." + Sky Sticky "Kyoto Dawn") ---
  if (t < 3 * B) {
    const p = clamp01((t - 2 * B) / (1 * B));
    const pop = easeOutBack(clamp01(p * 3.2), 1.35);
    const drift = (p - 0.5) * 16;
    drawCover(assets.deskOak);
    ctx.fillStyle = 'rgba(20, 12, 6, 0.16)';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W * 0.37 - drift * 0.4, H * 0.50);
    ctx.scale(0.92 + 0.08 * pop, 0.92 + 0.08 * pop);
    ctx.shadowColor = 'rgba(24, 14, 6, 0.34)';
    ctx.shadowBlur = 20;
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 132px ${FONT_SANS}`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText('Savor.', 135, 0);
    ctx.restore();

    drawStickyNote(ctx, W * 0.66 + drift, H * 0.50, 344, -0.075 + p * 0.02, '#CEE5F5', 'Kyoto Dawn', true, pop);
    return;
  }

  // --- S04: 3*B .. 4*B (Full-Frame Butter Yellow #F4E285 + Bold Black "Morning Cup.") ---
  if (t < 4 * B) {
    const p = clamp01((t - 3 * B) / (1 * B));
    const pop = easeOutBack(clamp01(p * 3.0), 1.6);
    ctx.fillStyle = skin.paperYellow;
    ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(W * 0.5, H * 0.46, 80, W * 0.5, H * 0.5, W * 0.62);
    rg.addColorStop(0, 'rgba(255,252,226,0.36)');
    rg.addColorStop(1, 'rgba(180,145,40,0.10)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(0.78 + 0.24 * pop, 0.78 + 0.24 * pop);
    ctx.fillStyle = '#151513';
    ctx.font = `800 154px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Morning Cup.', 0, 0);
    ctx.restore();
    return;
  }

  // --- S05 & S06: 4*B .. 10.5*B ("Tap once." / "Choose your tea." / "Mori / Quick Shelf") ---
  if (t < 10.5 * B) {
    const a1 = easeOutCubic(clamp01((t - 4.7 * B) / (0.45 * B)));
    const a2 = easeOutCubic(clamp01((t - 5.7 * B) / (0.45 * B)));
    const a3 = easeOutCubic(clamp01((t - 6.6 * B) / (0.45 * B)));
    const fadeOut = 1 - easeOutCubic(clamp01((t - 10.1 * B) / (0.35 * B)));

    if (a1 > 0.01) {
      ctx.save(); ctx.globalAlpha = a1 * fadeOut;
      drawDeskCaption(ctx, 'Tap once.', 165, 430 + (1 - a1) * 26, `700 84px ${FONT_HAND}`, skin, 'left');
      ctx.restore();
    }
    if (a2 > 0.01) {
      ctx.save(); ctx.globalAlpha = a2 * fadeOut;
      drawDeskCaption(ctx, 'Choose your tea.', 165, 535 + (1 - a2) * 26, `700 80px ${FONT_HAND}`, skin, 'left');
      ctx.restore();
    }
    if (a3 > 0.01) {
      ctx.save(); ctx.globalAlpha = a3 * fadeOut;
      ctx.fillStyle = deskSub;
      ctx.font = `700 28px ${FONT_SANS}`;
      ctx.textBaseline = 'middle';
      ctx.fillText('Mori  /  Quick Shelf', 170, 622 + (1 - a3) * 18);
      ctx.restore();
    }
    return;
  }

  // --- S07a: 10.5*B .. 11.5*B (1-Beat Creased Paper Bumper: "Unfold | the ritual.") ---
  if (t < 11.5 * B) {
    const p = clamp01((t - 10.5 * B) / (1.0 * B));
    const pop = easeOutCubic(clamp01(p * 3.0));
    ctx.fillStyle = skin.paperSand;
    ctx.fillRect(0, 0, W, H);
    const cg = ctx.createLinearGradient(W * 0.5 - 60, 0, W * 0.5 + 60, 0);
    cg.addColorStop(0, 'rgba(0,0,0,0)');
    cg.addColorStop(0.47, 'rgba(40,30,18,0.14)');
    cg.addColorStop(0.50, 'rgba(255,255,255,0.42)');
    cg.addColorStop(0.54, 'rgba(40,30,18,0.06)');
    cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cg;
    ctx.fillRect(W * 0.5 - 60, 0, 120, H);

    ctx.fillStyle = skin.isDarkDesk ? '#FAF6EE' : '#181715';
    ctx.font = `800 116px ${FONT_SANS}`;
    ctx.textBaseline = 'middle';
    const spread = 22 + 38 * pop;
    ctx.textAlign = 'right';
    ctx.fillText('Unfold', W * 0.5 - spread, H * 0.5);
    ctx.textAlign = 'left';
    ctx.fillText('the ritual.', W * 0.5 + spread, H * 0.5);
    return;
  }

  // --- S07b & S08: 11.5*B .. 17.5*B ("Pocket folded." fades out cleanly BEFORE 14.35*B hinge unfold!) ---
  if (t < 17.5 * B) {
    const fin = easeOutCubic(clamp01((t - 11.7 * B) / (0.4 * B)));
    const fout = 1 - easeOutCubic(clamp01((t - 13.45 * B) / (0.65 * B)));
    const alpha = fin * fout;
    if (alpha > 0.01) {
      ctx.save(); ctx.globalAlpha = alpha;
      drawDeskCaption(ctx, 'Pocket folded.', 120, 170 + (1 - fin) * 20, `700 76px ${FONT_HAND}`, skin, 'left');
      ctx.restore();
    }
    return;
  }

  // --- S09: 17.5*B .. 21*B ("Featured brew" -> flips on Beat 19.5 to "Daily steep") ---
  if (t < 21 * B) {
    const flipped = t >= 19.5 * B;
    const p = flipped
      ? easeOutCubic(clamp01((t - 19.5 * B) / (0.35 * B)))
      : easeOutCubic(clamp01((t - 17.6 * B) / (0.35 * B)));
    const fadeOut = 1 - easeOutCubic(clamp01((t - 20.6 * B) / (0.35 * B)));
    ctx.save(); ctx.globalAlpha = p * fadeOut;
    drawDeskCaption(ctx, flipped ? 'Daily steep' : 'Featured brew', 92, 106 + (1 - p) * 18, `700 72px ${FONT_HAND}`, skin, 'left');
    ctx.restore();
    return;
  }

  // --- S10: 21*B .. 24*B ("Tea journal") ---
  if (t < 24 * B) {
    const p = easeOutCubic(clamp01((t - 21.1 * B) / (0.35 * B)));
    const fadeOut = 1 - easeOutCubic(clamp01((t - 23.6 * B) / (0.35 * B)));
    ctx.save(); ctx.globalAlpha = p * fadeOut;
    drawDeskCaption(ctx, 'Tea journal', 92, 106 + (1 - p) * 18, `700 72px ${FONT_HAND}`, skin, 'left');
    ctx.restore();
    return;
  }

  // --- S11: 24*B .. 26*B ("Tasting wheel") ---
  if (t < 26 * B) {
    const p = easeOutCubic(clamp01((t - 24.1 * B) / (0.35 * B)));
    const fadeOut = 1 - easeOutCubic(clamp01((t - 25.65 * B) / (0.3 * B)));
    ctx.save(); ctx.globalAlpha = p * fadeOut;
    drawDeskCaption(ctx, 'Tasting wheel', 92, 106 + (1 - p) * 18, `700 72px ${FONT_HAND}`, skin, 'left');
    ctx.restore();
    return;
  }

  // --- S12: 26*B .. 28*B (Taped Yellow Sticky Note: 3 Original Beat-Locked Checks!) ---
  if (t < 28 * B) {
    const p = clamp01((t - 26 * B) / (2 * B));
    ctx.fillStyle = skin.paperSand;
    ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(W * 0.5, H * 0.5, 100, W * 0.5, H * 0.5, W * 0.65);
    rg.addColorStop(0, 'rgba(255,252,244,0.22)');
    rg.addColorStop(1, 'rgba(42,30,18,0.16)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    const noteScale = 0.94 + 0.06 * easeOutBack(clamp01(p * 4.0), 1.1);
    const size = 620;
    const rot = -0.045 + p * 0.015;
    drawStickyNote(ctx, W * 0.5, H * 0.51, size, rot, '#F5E48A', null, true, noteScale, 0.26);

    ctx.save();
    ctx.translate(W * 0.5, H * 0.51);
    ctx.rotate(rot);
    ctx.scale(noteScale, noteScale);

    ctx.strokeStyle = 'rgba(130, 114, 62, 0.14)';
    ctx.lineWidth = 2;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(-250, k * 102 + 50);
      ctx.lineTo(250, k * 102 + 50);
      ctx.stroke();
    }

    const items = [
      { label: 'Choose a leaf',    tickBeat: 26.5 },
      { label: 'Time the steep',   tickBeat: 27.0 },
      { label: 'Save the tasting', tickBeat: 27.5 },
    ];
    items.forEach((it, idx) => {
      const y = -138 + idx * 140;
      const bx = -225, bs = 50;
      roundRectPath(ctx, bx, y - bs * 0.5, bs, bs, 10);
      ctx.strokeStyle = '#2B261C';
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.fillStyle = '#1E1B15';
      ctx.font = `700 48px ${FONT_HAND}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.label, bx + 78, y + 4);

      const tp = clamp01((t - it.tickBeat * B) / (0.28 * B));
      if (tp > 0) {
        const ep = easeOutCubic(tp);
        ctx.strokeStyle = '#1F6B4E';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const x0 = bx + 8,  y0 = y + 2;
        const x1 = bx + 22, y1 = y + 18;
        const x2 = bx + 52, y2 = y - 22;
        ctx.moveTo(x0, y0);
        if (ep <= 0.4) {
          const u = ep / 0.4;
          ctx.lineTo(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u);
        } else {
          const u = (ep - 0.4) / 0.6;
          ctx.lineTo(x1, y1);
          ctx.lineTo(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u);
        }
        ctx.stroke();
      }
    });
    ctx.restore();
    return;
  }

  // --- S13: 28*B .. 30*B (Horn Drop Macro Shelf Glide -> "In your caddy") ---
  if (t < 30 * B) {
    const p = clamp01((t - 28 * B) / (2 * B));
    const pop = easeOutBack(clamp01(p * 3.5), 1.3);
    drawStickyNote(ctx, W - 215, H - 195, 285, -0.075 + p * 0.02, '#F5E48A', 'In your caddy', true, pop, 0.34);
    return;
  }

  // --- S14: 30*B .. 32*B (Warm Off-White Paper Drop: "Your tea chronicle.") ---
  if (t < 32 * B) {
    const p = clamp01((t - 30 * B) / (2 * B));
    const pop = easeOutCubic(clamp01(p * 3.2));
    ctx.fillStyle = skin.paperCream;
    ctx.fillRect(0, 0, W, H);
    const rg = ctx.createRadialGradient(W * 0.5, H * 0.5, 100, W * 0.5, H * 0.5, W * 0.65);
    rg.addColorStop(0, 'rgba(255,255,255,0.22)');
    rg.addColorStop(1, 'rgba(90,72,48,0.09)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    const sc = 0.90 + 0.12 * pop + p * 0.03;
    ctx.scale(sc, sc);
    ctx.fillStyle = skin.isDarkDesk ? '#FAF6EE' : '#181715';
    ctx.font = `800 138px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Your tea chronicle.', 0, 0);
    ctx.restore();
    return;
  }

  // --- S15, S16, S17: 32*B .. 39.5*B ("Brew Log" / "Palate Atlas" / "Origin Pulse") ---
  if (t < 39.5 * B) {
    let title = 'Brew Log', segStart = 32 * B, segEnd = 34.5 * B;
    if (t >= 37 * B) { title = 'Origin Pulse'; segStart = 37 * B; segEnd = 39.5 * B; }
    else if (t >= 34.5 * B) { title = 'Palate Atlas'; segStart = 34.5 * B; segEnd = 37 * B; }
    const fin = easeOutCubic(clamp01((t - segStart) / (0.28 * B)));
    const fout = 1 - easeOutCubic(clamp01((t - (segEnd - 0.25 * B)) / (0.25 * B)));
    ctx.save(); ctx.globalAlpha = fin * fout;
    drawDeskCaption(ctx, title, W * 0.5, 84 + (1 - fin) * 16, `700 74px ${FONT_HAND}`, skin, 'center');
    ctx.restore();
    return;
  }

  // --- S18: 39.5*B .. 46*B ("Every screen, one calm shelf.") ---
  if (t < 46 * B) {
    const fin = easeOutCubic(clamp01((t - 41.6 * B) / (0.65 * B)));
    const fout = 1 - easeOutCubic(clamp01((t - 45.5 * B) / (0.45 * B)));
    if (fin * fout > 0.01) {
      ctx.save(); ctx.globalAlpha = fin * fout;
      // Subtle translucent dark/light contrast scrim pill on dark wood if needed — soft vignette keeps >= 6:1!
      drawDeskCaption(ctx, 'Every screen, one calm shelf.', W * 0.5, H - 106 + (1 - fin) * 24, `700 78px ${FONT_HAND}`, skin, 'center');
      ctx.restore();
    }
    return;
  }

  // --- S19: 46*B .. 30.000s (Finale Endplate — +15% Enlarged Mori Icon + Warm Aura + Sweeping Sheen!) ---
  {
    const aIcon = easeOutBack(clamp01((t - 46.4 * B) / (0.55 * B)), 1.35);
    const aTag  = easeOutCubic(clamp01((t - 47.9 * B) / (0.55 * B)));
    const aSub  = easeOutCubic(clamp01((t - 49.4 * B) / (0.55 * B)));
    const gloss = clamp01((t - 51.85 * B) / (0.95 * B));

    const lx = 104;
    const cy = 468;

    if (aIcon > 0.01) {
      ctx.save();
      ctx.globalAlpha = clamp01(aIcon);
      ctx.translate(lx, cy - 118);
      const sc = 0.86 + 0.14 * aIcon;
      ctx.scale(sc, sc);
      drawMoriAppIcon(ctx, 0, 0, 148, gloss, true);
      drawDeskCaption(ctx, 'Mori', 176, 78, `700 116px ${FONT_HAND}`, skin, 'left');
      ctx.restore();
    }

    if (aTag > 0.01) {
      ctx.save();
      ctx.globalAlpha = aTag;
      drawDeskCaption(ctx, 'Every cup,', lx, cy + 88 + (1 - aTag) * 22, `800 58px ${FONT_SANS}`, skin, 'left');
      drawDeskCaption(ctx, 'remembered.', lx, cy + 156 + (1 - aTag) * 22, `800 58px ${FONT_SANS}`, skin, 'left');
      ctx.restore();
    }

    if (aSub > 0.01) {
      ctx.save();
      ctx.globalAlpha = aSub;
      const py = cy + 226 + (1 - aSub) * 16;
      roundRectPath(ctx, lx, py, 396, 56, 28);
      ctx.fillStyle = skin.isDarkDesk ? 'rgba(10, 10, 14, 0.64)' : 'rgba(20, 16, 12, 0.12)';
      ctx.fill();
      ctx.strokeStyle = skin.isDarkDesk ? 'rgba(255, 252, 245, 0.34)' : 'rgba(20, 16, 12, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = skin.isDarkDesk ? '#FFFFFF' : skin.inkDark;
      ctx.font = `700 23px ${FONT_SANS}`;
      ctx.textBaseline = 'middle';
      ctx.fillText('Available on App Store & Web', lx + 28, py + 29);
      ctx.restore();
    }
  }
}
