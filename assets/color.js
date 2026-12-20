/* 余光 Yuguang 2.5 · 富士银盐分光、竹尾纸感与 OKLCH 感知环境光引擎
 * 吸收精华：
 * 1. 濱田英明 / 川内倫子 / 竹尾見本帖：不刺眼的无酸棉纸白（高光柔和肩部滚落，绝不死白 #FFF）
 * 2. 奥山由之 / 富士胶片三配方：
 *    - Classic Chrome：压低洋红、纪实冷青暗部与沉稳中调
 *    - Classic Neg.：鲜明的冷青绿暗部（Shadow Cyan）× 暖琥珀/洋红亮部（Highlight Amber）分离
 *    - Nostalgic Neg.：暖琥珀渗入中暗部，柔和的高光肩部压缩
 * 3. 感知均匀 OKLCH 空间 + WCAG 对比度硬锁，支持 0ms 离线种子、全图提取与 15×15 局部点取光
 */
window.YuguangColor = (() => {
  const photoSeeds = {
    3192: ['#3d6e95', '#526273', '#1f3441', '#d68c65'], // 雪脊余晖：冷钴蓝天 × 暖金雪脊
    3108: ['#4b7fa6', '#9b825b', '#263a44', '#e09e58'], // 雪岭木屋：晴空蓝 × 暖杉木墙
    3154: ['#5b8fb3', '#7a8586', '#283842', '#c49d76'], // 村庄木屋：雾蓝山天 × 原木棕
    3141: ['#4d6e6c', '#50603a', '#1c3831', '#b08652'], // 松林木屋：冷松绿 × 暖木窗
    3080: ['#737863', '#6b5e3f', '#2c3627', '#b8553c'], // 林间红车：林荫灰绿 × 红拖拉机
    3567: ['#3b759a', '#4f6838', '#124361', '#dc7c1e'], // 湖畔野花：赛里木蓝 × 橙黄金莲花
    3536: ['#5489ab', '#52736f', '#234245', '#a47d43'], // 湖岸草坡：清湖蓝 × 草坡金光
    3458: ['#437fa3', '#566d74', '#1b4258', '#b84334'], // 红色湖岸跑道：冷蓝湖山 × 朱砂跑道
    3335: ['#6395b2', '#396f7d', '#0c4e66', '#9c8b4e'], // 湖岸雪线：冰川蓝 × 岸草暖光
    3615: ['#35769e', '#6f8ea2', '#154d6a', '#c8875a'], // 湖面飞鸟：深松石蓝 × 远山淡赭与天鹅喙微光
    3780: ['#7da5bc', '#8b9ba5', '#13526e', '#a9855c'], // 蓝湖云舟：天水一色 × 船舷暖木
    3444: ['#2e78a8', '#4d7c94', '#19455f', '#b48a5b']  // 深蓝远岸：深钴湖水 × 浅岸砾石
  };

  const productSeeds = {
    afr:      ['#5f7870', '#818c81', '#213530', '#965337'],
    trading:  ['#466478', '#687984', '#192f3e', '#b85a38'],
    autoloop: ['#566d7c', '#7c878e', '#1c2c36', '#b06028'],
    wearwise: ['#5c7869', '#828e84', '#1f332a', '#a6603c']
  };

  // 四种光学胶片配方（既用于暗房实验台对比，也可调节环境显影气质）
  const filmProfiles = {
    'classic-neg': {
      name: 'Classic Neg.',
      tag: '青绿暗部 × 琥珀高光',
      desc: '源自 90 年代日常彩色负片（Superia）。暗部向冷青绿偏移，亮部保留温暖琥珀与微洋红，反差利落而有生活颗粒感。',
      cssFilter: 'contrast(1.045) saturate(.96)',
      shadowHueShift: -8,   // 拉向冷青绿 ~196°-210°
      airChromaMul: 1.06,
      warmReflectMul: 1.08,
      stockWarmth: 0.012
    },
    'classic-chrome': {
      name: 'Classic Chrome',
      tag: '纪实画报 · 低洋红冷调',
      desc: '源自 20 世纪纪实杂志印刷色。压低洋红与高饱和暖红，拉平中调过渡，让构图轮廓与深沉冷影承担叙事。',
      cssFilter: 'saturate(.86) contrast(1.03)',
      shadowHueShift: +4,
      airChromaMul: 0.88,
      warmReflectMul: 0.78,
      stockWarmth: 0.009
    },
    'nostalgic-neg': {
      name: 'Nostalgic Neg.',
      tag: '新彩色主义 · 琥珀柔肩',
      desc: '致敬 70 年代美国新彩色摄影（Stephen Shore）。琥珀金光渗入中调，高光肩部柔和滚落不死白，暗部依然保有一层通透色深。',
      cssFilter: 'saturate(1.02) contrast(.985) sepia(.035)',
      shadowHueShift: -16,
      airChromaMul: 0.92,
      warmReflectMul: 1.28,
      stockWarmth: 0.018
    },
    'pure': {
      name: 'Optical Pure',
      tag: '原片直出 · 竹尾棉纸',
      desc: '不对原片施加任何曲线偏移，仅将画面原有的远天、中调、冷影与光点投射到无酸棉纸衬底上。',
      cssFilter: 'none',
      shadowHueShift: 0,
      airChromaMul: 1.0,
      warmReflectMul: 1.0,
      stockWarmth: 0.011
    }
  };

  let currentProfile = 'classic-neg';

  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;

  const hexToRgb = hex => {
    const clean = hex.replace('#', '');
    return [0, 2, 4].map(i => parseInt(clean.slice(i, i + 2), 16) / 255);
  };
  const rgbToHex = rgb => '#' + rgb.map(v => clamp(Math.round(v * 255), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase();
  const srgbToLin = c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const linToSrgb = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(0, c), 1 / 2.4) - 0.055);

  function rgbToOklch([r, g, b]) {
    const lr = srgbToLin(r), lg = srgbToLin(g), lb = srgbToLin(b);
    const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
    const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
    const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
    const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s;
    const C = Math.hypot(A, B);
    const H = C < 1e-5 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
    return [L, C, H];
  }

  function oklchToRgb([L, C, H]) {
    const rad = (H * Math.PI) / 180;
    const A = C * Math.cos(rad), B = C * Math.sin(rad);
    const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
    const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
    const s_ = L - 0.0894841775 * A - 1.2914855480 * B;
    const l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
    const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    return [clamp(linToSrgb(lr), 0, 1), clamp(linToSrgb(lg), 0, 1), clamp(linToSrgb(lb), 0, 1)];
  }

  function oklchToCss(lch, alpha = 1) {
    const [r, g, b] = oklchToRgb(lch).map(v => Math.round(v * 255));
    return alpha >= 0.999 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
  }

  function mixLch(c1, c2, t) {
    const [L1, C1, H1] = c1, [L2, C2, H2] = c2;
    const a1 = C1 * Math.cos((H1 * Math.PI) / 180), b1 = C1 * Math.sin((H1 * Math.PI) / 180);
    const a2 = C2 * Math.cos((H2 * Math.PI) / 180), b2 = C2 * Math.sin((H2 * Math.PI) / 180);
    const L = lerp(L1, L2, t), A = lerp(a1, a2, t), B = lerp(b1, b2, t);
    const C = Math.hypot(A, B);
    const H = C < 1e-5 ? H1 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
    return [L, C, H];
  }

  function relLum(lch) {
    const [r, g, b] = oklchToRgb(lch).map(srgbToLin);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrastRatio(a, b) {
    const l1 = relLum(a), l2 = relLum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function lockContrast(fg, bg, minRatio, darken = true) {
    let [L, C, H] = fg;
    for (let k = 0; k < 28; k++) {
      if (contrastRatio([L, C, H], bg) >= minRatio) break;
      L = clamp(L + (darken ? -0.022 : 0.022), 0.12, 0.98);
      if (L < 0.24 || L > 0.92) C *= 0.92;
    }
    return [L, C, H];
  }

  function paperHueGuard(H) {
    if (H < 38 || H > 338) return 72;
    return H;
  }

  function dominantLch(list, preferCool = false) {
    if (!list.length) return [0.7, 0.02, 220];
    if (list.length === 1) return list[0];
    let wSum = 0, L = 0, A = 0, B = 0;
    for (const [l, c, h] of list) {
      const coolBonus = preferCool && h > 165 && h < 265 ? 1.55 : 1.0;
      const w = (0.04 + c * 2.4) * coolBonus;
      wSum += w; L += l * w;
      A += c * Math.cos((h * Math.PI) / 180) * w;
      B += c * Math.sin((h * Math.PI) / 180) * w;
    }
    const avgA = A / wSum, avgB = B / wSum;
    const C = Math.hypot(avgA, avgB);
    const H = C < 1e-5 ? list[0][2] : ((Math.atan2(avgB, avgA) * 180) / Math.PI + 360) % 360;
    return [L / wSum, C, H];
  }

  const decodeSeed = hexQuad => hexQuad.map(h => rgbToOklch(hexToRgb(h)));

  function read(photoIds, productSlug = null) {
    const valid = (photoIds || []).filter(id => photoSeeds[id]).map(id => decodeSeed(photoSeeds[id]));
    const neutralPaper = decodeSeed(['#8a8e8d', '#91908a', '#3b4042', '#7d6e60']);
    let far, subject, shade, glint;
    if (!valid.length) {
      [far, subject, shade, glint] = productSlug && productSeeds[productSlug]
        ? decodeSeed(productSeeds[productSlug])
        : neutralPaper;
    } else {
      far = dominantLch(valid.map(r => r[0]), true);
      subject = dominantLch(valid.map(r => r[1]), false);
      shade = dominantLch(valid.map(r => r[2]), true);
      glint = valid.map(r => r[3]).reduce((best, cur) => (cur[1] > best[1] ? cur : best));
    }
    if (productSlug && productSeeds[productSlug]) {
      const prod = decodeSeed(productSeeds[productSlug]);
      far = mixLch(far, prod[0], 0.54);
      subject = mixLch(subject, prod[1], 0.58);
      shade = mixLch(shade, prod[2], 0.52);
      glint = mixLch(glint, prod[3], 0.56);
    }
    return { far, subject, shade, glint };
  }

  function buildTokens({ far, subject, shade, glint }, profileKey = currentProfile) {
    const prof = filmProfiles[profileKey] || filmProfiles['classic-neg'];
    // 竹尾見本帖「白百」启发：不刺眼的棉纸基底，随胶片配方微调暖度
    const cottonPaper = [0.958, prof.stockWarmth, 84];
    const safeSubjHue = paperHueGuard(subject[2]);
    const safeFarHue = paperHueGuard((far[2] + prof.shadowHueShift + 360) % 360);
    const safeShadeHue = paperHueGuard((shade[2] + prof.shadowHueShift + 360) % 360);

    const stock = mixLch(cottonPaper, [0.938, clamp(subject[1] * 0.30, 0.012, 0.025), safeSubjHue], 0.50);
    const air = [0.884, clamp(far[1] * 0.48 * prof.airChromaMul, 0.018, 0.052), safeFarHue];
    const edge = [0.848, clamp(shade[1] * 0.44 * prof.airChromaMul, 0.016, 0.048), safeShadeHue];
    const reflection = [0.904, clamp(glint[1] * 0.42 * prof.warmReflectMul, 0.018, 0.054), glint[2]];
    const card = mixLch([0.974, 0.008, 85], stock, 0.35);
    const mat = mixLch(stock, air, 0.48);

    const inkHue = (shade[2] > 145 && shade[2] < 265)
      ? (shade[2] + prof.shadowHueShift * 0.5 + 360) % 360
      : lerp(212, far[2], 0.3);
    const ink = lockContrast([0.236, 0.024, inkHue], stock, 9.2, true);
    const muted = lockContrast([0.435, 0.021, inkHue], stock, 5.1, true);
    const accent = lockContrast([0.472, clamp(glint[1] * 0.96, 0.092, 0.142), glint[2]], stock, 4.7, true);
    const coverGlint = [0.896, clamp(glint[1] * 0.78, 0.060, 0.104), glint[2]];

    const fmtLch = ([l, c, h]) => `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${Math.round(h)}°)`;

    return {
      air: oklchToCss(air),
      center: oklchToCss(stock),
      edge: oklchToCss(edge),
      reflection: oklchToCss(reflection),
      card: oklchToCss(card),
      mat: oklchToCss(mat),
      ink: oklchToCss(ink),
      muted: oklchToCss(muted),
      accent: oklchToCss(accent),
      rule: oklchToCss(ink, 0.13),
      'rule-strong': oklchToCss(ink, 0.25),
      'cover-glint': oklchToCss(coverGlint),
      _meta: {
        profile: profileKey,
        inkContrast: +contrastRatio(ink, stock).toFixed(2),
        accentContrast: +contrastRatio(accent, stock).toFixed(2),
        specs: {
          air: { css: oklchToCss(air), hex: rgbToHex(oklchToRgb(air)), lch: fmtLch(air), role: 'Air · 天光余韵' },
          stock: { css: oklchToCss(stock), hex: rgbToHex(oklchToRgb(stock)), lch: fmtLch(stock), role: 'Stock · 竹尾棉纸' },
          ink: { css: oklchToCss(ink), hex: rgbToHex(oklchToRgb(ink)), lch: fmtLch(ink), role: 'Ink · 青石暗墨' },
          glint: { css: oklchToCss(accent), hex: rgbToHex(oklchToRgb(accent)), lch: fmtLch(accent), role: 'Glint · 唯一余光' }
        }
      }
    };
  }

  function paint(el, quad, profileKey = currentProfile) {
    if (!el || !quad) return null;
    const tokens = buildTokens(quad, profileKey);
    for (const [k, v] of Object.entries(tokens)) {
      if (!k.startsWith('_')) el.style.setProperty('--scene-' + k, v);
    }
    return tokens;
  }

  function setProfile(key) {
    if (filmProfiles[key]) currentProfile = key;
    return filmProfiles[currentProfile];
  }
  function getProfile() { return currentProfile; }

  // 供暗房显影台绘制富士胶片 H&D 特性曲线（返回 [luminanceY, cyanShadowChannel, amberHighlightChannel]）
  function evalFilmCurve(profileKey, x) {
    const t = clamp(x, 0, 1);
    if (profileKey === 'classic-neg') {
      // S 型硬调反差 + 暗部青绿抬升 + 高光暖琥珀分离
      const lum = clamp(1 / (1 + Math.exp(-5.4 * (t - 0.49))) * 1.04 - 0.02, 0.03, 0.96);
      const cyan = clamp(lum + (1 - t) * 0.095 - t * 0.03, 0.06, 0.94);
      const amber = clamp(lum - (1 - t) * 0.055 + Math.sin(t * Math.PI) * 0.045 + t * 0.04, 0.02, 0.97);
      return [lum, cyan, amber];
    }
    if (profileKey === 'classic-chrome') {
      // 低饱和中调压平，暗部深沉偏冷，高光克制
      const lum = clamp(Math.pow(t, 1.08) * 0.90 + 0.035, 0.035, 0.935);
      const cyan = clamp(lum + (1 - t) * 0.055, 0.05, 0.93);
      const amber = clamp(lum - 0.02 * Math.sin(t * Math.PI), 0.03, 0.92);
      return [lum, cyan, amber];
    }
    if (profileKey === 'nostalgic-neg') {
      // 柔和肩部滚落（Highlight Roll-off），琥珀暖意渗入中暗部
      const lum = clamp(1 - Math.exp(-2.85 * t) * 0.95, 0.05, 0.93);
      const cyan = clamp(lum - 0.045, 0.03, 0.89);
      const amber = clamp(lum + 0.065 * Math.pow(1 - Math.abs(t - 0.52), 1.4), 0.07, 0.95);
      return [lum, cyan, amber];
    }
    // Optical Pure 线性带轻微胶片高光保护
    const lum = clamp(t * 0.94 + 0.025, 0.025, 0.965);
    return [lum, lum, lum];
  }

  // 15×15 像素邻域通道中位数局部点取光（用于暗房互动台点击照片任意位置实时显影）
  function samplePointFromImage(img, normX, normY) {
    try {
      const w = 140, h = Math.max(80, Math.round(140 * (img.naturalHeight || 2) / (img.naturalWidth || 3)));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      const cx = clamp(Math.round(normX * (w - 1)), 0, w - 1);
      const cy = clamp(Math.round(normY * (h - 1)), 0, h - 1);
      const rs = [], gs = [], bs = [];
      const rad = 3;
      const { data } = ctx.getImageData(Math.max(0, cx - rad), Math.max(0, cy - rad), Math.min(w - 1, cx + rad) - Math.max(0, cx - rad) + 1, Math.min(h - 1, cy + rad) - Math.max(0, cy - rad) + 1);
      for (let i = 0; i < data.length; i += 4) {
        rs.push(data[i]); gs.push(data[i + 1]); bs.push(data[i + 2]);
      }
      rs.sort((a, b) => a - b); gs.sort((a, b) => a - b); bs.sort((a, b) => a - b);
      const mid = Math.floor(rs.length / 2);
      const rgb = [rs[mid] / 255, gs[mid] / 255, bs[mid] / 255];
      return { hex: rgbToHex(rgb), lch: rgbToOklch(rgb) };
    } catch {
      return { hex: '#C8875A', lch: [0.64, 0.10, 52] };
    }
  }

  return {
    read, paint, buildTokens, mixLch, contrastRatio,
    filmProfiles, setProfile, getProfile, evalFilmCurve, samplePointFromImage,
    photoSeeds, productSeeds, rgbToOklch, oklchToCss
  };
})();
