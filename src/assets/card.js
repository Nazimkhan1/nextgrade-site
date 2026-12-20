// Wish Card Maker: draws the card on a <canvas> in the browser; nothing is uploaded.
(() => {
  const list = window.NG_FESTIVALS || [];
  const UI = window.NG_CARD_UI || { dear: '{to},', downloaded: '', cantShare: '' };
  const FONT = '"Noto Sans Devanagari", "Noto Sans Bengali", Inter, sans-serif';
  const $ = (id) => document.getElementById(id);
  const canvas = $('card');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const pick = $('festival');
  const wish = $('wish');
  const status = $('status');

  list.forEach((f) => pick.add(new Option(`${f.emoji} ${f.name} · ${f.alt}`, f.slug)));
  const wanted = new URLSearchParams(location.search).get('f');
  if (wanted && list.some((f) => f.slug === wanted)) pick.value = wanted;

  const current = () => list.find((f) => f.slug === pick.value) || list[0];

  const fillWishes = () => {
    wish.innerHTML = '';
    current().wishes.forEach((w, i) => wish.add(new Option(w.length > 70 ? `${w.slice(0, 70)}…` : w, String(i))));
  };

  // Break text into lines that fit `max` pixels.
  const lines = (text, max) =>
    text.split(/\s+/).reduce((out, word) => {
      const last = out[out.length - 1];
      const test = last ? `${last} ${word}` : word;
      if (last !== undefined && ctx.measureText(test).width > max) out.push(word);
      else out[out.length ? out.length - 1 : 0] = test;
      return out;
    }, []);

  // Gen Z neon style, same look as the Wish Drop app (user 20 Dec 2026: picked design A, "app ka theme jaisa hi sab rakho").
  // Dark card, lime + pink glow, big lowercase title, sticker emoji, a sparkle. The old gradient card stays as "Classic".
  const NEON = {
    wedding: ['just married', 'shaadi mubarak', ['💍', '💃', '🎉']], birthday: ['level up', 'happy birthday', ['🎂', '🎈', '🥳']],
    anniversary: ['still in love', 'happy anniversary', ['💞', '🥂', '✨']], 'new-year': ['new year, new me', 'happy new year', ['🎆', '🥳', '✨']],
    christmas: ['merry & bright', 'merry christmas', ['🎄', '🎅', '🎁']], diwali: ['lit fr', 'happy diwali', ['🪔', '🎆', '✨']],
    holi: ['bura na mano', 'happy holi', ['🎨', '💦', '🌈']], 'eid-ul-fitr': ['eid vibes', 'eid mubarak', ['🌙', '🤗', '✨']],
    'eid-ul-adha': ['eid vibes', 'eid mubarak', ['🌙', '🤗', '✨']], 'raksha-bandhan': ['sibling goals', 'happy rakhi', ['🪢', '🎁', '💖']],
    'happy-valentines-day': ['be mine', 'happy valentine’s', ['💘', '🌹', '✨']], 'rose-day': ['for you', 'happy rose day', ['🌹', '💖', '✨']],
    'propose-day': ['say yes?', 'happy propose day', ['💍', '💘', '🥺']], 'chocolate-day': ['sweet tooth', 'happy chocolate day', ['🍫', '💖', '✨']],
    'teddy-day': ['cuddle mode', 'happy teddy day', ['🧸', '💖', '✨']], 'promise-day': ['pinky promise', 'happy promise day', ['🤞', '💖', '✨']],
    'hug-day': ['big hug', 'happy hug day', ['🤗', '💖', '✨']], 'good-morning': ['rise & shine', 'good morning', ['☀️', '☕', '✨']],
    'good-night': ['sweet dreams', 'good night', ['🌙', '⭐', '😴']], 'thank-you': ['big thanks', 'thank you', ['🙏', '💖', '✨']],
    exam: ['you got this', 'all the best', ['📚', '💯', '✨']], farewell: ['see you soon', 'farewell', ['👋', '🎓', '✨']],
    'happy-womens-day': ['she slays', 'happy women’s day', ['👑', '💪', '✨']],
  };
  const style = $('style');
  if (style && new URLSearchParams(location.search).get('style') === 'classic') style.value = 'classic';
  const pillPath = (x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };
  const sparkle = (x, y, r, col) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -r); ctx.quadraticCurveTo(r * 0.15, -r * 0.15, r, 0); ctx.quadraticCurveTo(r * 0.15, r * 0.15, 0, r); ctx.quadraticCurveTo(-r * 0.15, r * 0.15, -r, 0); ctx.quadraticCurveTo(-r * 0.15, -r * 0.15, 0, -r); ctx.fill(); ctx.restore(); };
  const sticker = (e, x, y, s, rot, ring) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = ring; ctx.beginPath(); ctx.arc(0, 0, s * 0.72, 0, Math.PI * 2); ctx.fill(); ctx.font = `${s}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, 0, s * 0.06); ctx.restore(); };
  // love occasions get the same layout in soft nude tones (user 20 Dec 2026: "thora nude, pyaar wala wishes hai")
  const LOVE = new Set(['wedding', 'anniversary', 'happy-valentines-day', 'rose-day', 'propose-day', 'chocolate-day', 'teddy-day', 'promise-day', 'hug-day']);
  const drawNeon = (f) => {
    const nude = LOVE.has(f.slug);
    const P = nude
      ? { bg: '#f3e6dc', glow: ['#e8a598', '#c9a27e', '#f6c9c0'], a: '#b5838d', b: '#c08a5b', ink: '#3b2a26', mut: '#8a716a', on: '#fff', ring: '#fff', foot: '#a08a82' }
      : { bg: '#0a0a0c', glow: ['#ff3d9a', '#7c3aed', '#c8ff3d'], a: '#c8ff3d', b: '#ff3d9a', ink: '#fff', mut: '#9a9aa8', on: '#0a0a0c', ring: '#fff', foot: '#6b6b78' };
    const H = canvas.height, L0 = 90, LIME = P.a, PINK = P.b;
    const cfg = NEON[f.slug] || [f.emoji + ' for you', String(f.alt || f.name).toLowerCase().replace(/\s*\d{4}$/, ''), [f.emoji, '✨', '🎉']];
    ctx.fillStyle = P.bg; ctx.fillRect(0, 0, W, H);
    [[180, 160, 380, P.glow[0]], [960, 1180, 420, P.glow[1]], [980, 260, 200, P.glow[2]]].forEach(([x, y, r, c]) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c + '66'); g.addColorStop(1, c + '00'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
    ctx.textBaseline = 'alphabetic';
    // tag pill
    ctx.font = `700 34px ${FONT}`; const tw = ctx.measureText(cfg[0]).width + 70;
    ctx.fillStyle = LIME; pillPath(L0, 110, tw, 70, 35); ctx.fill(); ctx.fillStyle = P.on; ctx.textAlign = 'center'; ctx.fillText(cfg[0], L0 + tw / 2, 157);
    // big title on up to two lines, shrunk to fit beside the sticker
    const words = cfg[1].split(' '), cut = words.length > 1 ? Math.ceil(words.length / 2) : 1;
    const tl = words.length > 1 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : [cfg[1]];
    let size = 124; ctx.font = `800 ${size}px ${FONT}`;
    while (size > 60 && Math.max(...tl.map((t) => ctx.measureText(t).width)) > W - L0 - 200) { size -= 4; ctx.font = `800 ${size}px ${FONT}`; }
    ctx.textAlign = 'left'; ctx.fillStyle = P.ink; let y = 240 + size * 0.95;
    tl.forEach((t) => { ctx.fillText(t, L0, y); y += size * 1.05; });
    const ug = ctx.createLinearGradient(L0, 0, L0 + 560, 0); ug.addColorStop(0, LIME); ug.addColorStop(1, PINK); ctx.fillStyle = ug; ctx.fillRect(L0, y - size * 0.75, 560, 14);
    y += 40;
    sparkle(940, 340, 60, LIME); sparkle(860, 450, 28, PINK); sticker(cfg[2][0], 880, 180, 120, 0.25, '#fff');
    ctx.fillStyle = P.mut; ctx.font = `600 44px ${FONT}`; ctx.fillText(f.name, L0, y); y += 40;
    const to = $('to').value.trim();
    if (to) { y += 50; ctx.fillStyle = P.ink; ctx.font = `700 50px ${FONT}`; ctx.fillText(UI.dear.replace('{to}', to), L0, y); }
    y += 90;
    const message = $('custom').value.trim() || (f.wishes[Number(wish.value)] || f.wishes[0]);
    ctx.fillStyle = P.ink; ctx.font = `500 50px ${FONT}`;
    lines(message, W - L0 * 2 - 20).slice(0, 7).forEach((line) => { ctx.fillText(line, L0, y); y += 72; });
    const from = $('from').value.trim();
    if (from) { ctx.fillStyle = PINK; ctx.font = `700 52px ${FONT}`; ctx.fillText(`— ${from} ✦`, L0, Math.max(y + 40, 1020)); }
    sticker(cfg[2][1], 870, 1060, 110, -0.2, PINK); sticker(cfg[2][2], 720, 1170, 90, 0.3, LIME);
    ctx.fillStyle = P.foot; ctx.font = '500 30px Inter, sans-serif'; ctx.fillText('nextgrade.in/wish-card', L0, H - 80);
  };

  const draw = () => {
    const f = current();
    if (!style || style.value !== 'classic') { drawNeon(f); return; }
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, f.colors[0]);
    g.addColorStop(1, f.colors[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // soft circles for texture
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#fff';
    [[160, 180, 220], [940, 300, 160], [880, 1180, 260], [120, 1150, 140]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // inner frame
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 6;
    ctx.strokeRect(50, 50, W - 100, H - 100);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    ctx.font = '160px serif';
    ctx.fillText(f.emoji, W / 2, 290);

    ctx.font = `700 84px ${FONT}`;
    ctx.fillText(f.name, W / 2, 420);
    ctx.font = `600 44px ${FONT}`;
    ctx.fillText(f.alt, W / 2, 485);

    const to = $('to').value.trim();
    let y = 600;
    if (to) {
      ctx.font = `600 50px ${FONT}`;
      ctx.fillText(UI.dear.replace('{to}', to), W / 2, y);
      y += 90;
    }

    const message = $('custom').value.trim() || (f.wishes[Number(wish.value)] || f.wishes[0]);
    ctx.font = `500 50px ${FONT}`;
    lines(message, W - 220).slice(0, 8).forEach((line) => {
      ctx.fillText(line, W / 2, y);
      y += 72;
    });

    const from = $('from').value.trim();
    if (from) {
      ctx.font = `700 52px ${FONT}`;
      ctx.fillText(`— ${from}`, W / 2, Math.max(y + 60, 1130));
    }

    ctx.font = '500 30px Inter, sans-serif';
    ctx.globalAlpha = 0.85;
    ctx.fillText('nextgrade.in/wish-card', W / 2, H - 90);
    ctx.globalAlpha = 1;
  };

  const fileName = () => `${current().slug}-wish-nextgrade.png`;
  const toBlob = () => new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));

  $('download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = fileName();
    a.click();
    status.textContent = UI.downloaded;
  });

  $('share').addEventListener('click', () => {
    toBlob().then((blob) => {
      const file = new File([blob], fileName(), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: current().name, text: 'nextgrade.in/wish-card' }).catch(() => undefined);
      }
      status.textContent = UI.cantShare;
      return undefined;
    });
  });

  pick.addEventListener('change', () => {
    fillWishes();
    draw();
  });
  ['to', 'from', 'custom'].forEach((id) => $(id).addEventListener('input', draw));
  wish.addEventListener('change', draw);
  if (style) style.addEventListener('change', draw);

  fillWishes();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(draw);
  draw();
})();
