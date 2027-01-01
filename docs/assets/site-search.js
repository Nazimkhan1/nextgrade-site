/* Site search + the "Sab kuch" menu. Loaded on site pages and on app pages (tools, games). */
// Site search (home box + header box + the "Sab kuch" menu box): loads /assets/search-<lang>.json on first focus,
// matches every word (accents/case ignored). Every .site-search form works on its own.
(() => {
  let rowsP = null; // one fetch for every box; results of an older, slower keystroke are dropped
  const norm = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  document.querySelectorAll('.site-search').forEach((form) => {
    const q = form.querySelector('input[data-index]'), box = form.querySelector('.ss-r');
    if (!q || !box) return;
    let sel = -1;
    const load = () => (rowsP ||= fetch(q.dataset.index).then((r) => r.json()).then((d) => d.map(([t, u]) => [t, u, norm(`${t} ${u.replace(/[-/]/g, ' ')}`)])).catch(() => { rowsP = null; return []; }));
    const show = async () => {
      const v = norm(q.value).trim();
      if (!v) { box.hidden = true; return; }
      const all = await load(), words = v.split(/\s+/);
      if (norm(q.value).trim() !== v) return;
      const hits = all.filter((r) => words.every((w) => r[2].includes(w)))
        .sort((a, b) => (norm(a[0]).startsWith(words[0]) ? 0 : 1) - (norm(b[0]).startsWith(words[0]) ? 0 : 1) || a[0].length - b[0].length).slice(0, 12);
      sel = -1;
      box.innerHTML = hits.length ? hits.map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}<small>nextgrade.in${esc(u)}</small></a></li>`).join('') : `<li class="none">${esc(q.dataset.none)}</li>`;
      box.hidden = false;
    };
    q.addEventListener('focus', load, { once: true });
    q.addEventListener('input', show);
    q.addEventListener('keydown', (e) => {
      const links = [...box.querySelectorAll('a')];
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(links.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); links.forEach((a, i) => a.classList.toggle('on', i === sel)); }
      if (e.key === 'Enter' && links.length) { e.preventDefault(); location.href = (links[sel] || links[0]).href; }
      if (e.key === 'Escape') box.hidden = true;
    });
    document.addEventListener('click', (e) => { if (!form.contains(e.target)) box.hidden = true; });
  });
  // 🔍 in the header opens the "Sab kuch" menu with its search box ready to type in
  // (app pages carry one header per language, so wire every header)
  document.querySelectorAll('.site-head').forEach((head) => {
    const mega = head.querySelector('details.mega'), sb = head.querySelector('.srch-btn');
    if (!mega) return;
    if (sb) sb.addEventListener('click', () => { mega.open = true; const i = mega.querySelector('.mm-s input'); if (i) i.focus(); });
    document.addEventListener('click', (e) => { if (mega.open && !mega.contains(e.target) && !(sb && sb.contains(e.target))) mega.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') mega.open = false; });
  });
})();

