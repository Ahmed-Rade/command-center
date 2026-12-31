/* Icons (24dp, 2px stroke), search chips, AR/EN tile, task progress. DOM only. */
(() => {
  const $ = (s) => document.querySelector(s), root = document.documentElement;
  const P = {
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    theme: '<path d="M12 3a9 9 0 1 0 0 18c2 0 1-2 2-3s7 1 7-5c0-6-4-10-9-10Z"/><path d="M7.5 11h.01M11 7.500h.01M16 9h.01"/>',
    list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/>',
    cloud: '<path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11 1 3.500 3.500 0 0 1-1 7Z"/>',
    rain: '<path d="M7 15a4 4 0 0 1 0-8 6 6 0 0 1 11 1 3.500 3.500 0 0 1-1 7M8 18l-1 3M13 18l-1 3M18 18l-1 3"/>',
    snow: '<path d="M12 3v18M4 7.500l16 9M4 16.500l16-9"/>',
    storm: '<path d="M7 15a4 4 0 0 1 0-8 6 6 0 0 1 11 1 3.500 3.500 0 0 1-1 7M13 12l-3 5h4l-3 5"/>',
    fog: '<path d="M4 9h16M3 13h14M7 17h14"/>',
    temp: '<path d="M14 14V5a2 2 0 0 0-4 0v9a4 4 0 1 0 4 0Z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16Z"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    minus: '<path d="M5 12h14"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
  };
  const svg = (n) => '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + '</svg>';
  const EMOJI = [['🎤', 'mic'], ['🎨', 'theme'], ['☰', 'list'], ['☀', 'sun'], ['🌙', 'moon'], ['⛈', 'storm'], ['🌩', 'storm'], ['🌧', 'rain'], ['🌦', 'rain'], ['❄', 'snow'], ['🌨', 'snow'], ['🌫', 'fog'], ['⛅', 'cloud'], ['🌤', 'cloud'], ['🌥', 'cloud'], ['☁', 'cloud'], ['🌡', 'temp'], ['◌', 'temp'], ['✎', 'edit'], ['⛶', 'full'], ['−', 'minus']];
  const swap = (el) => {
    const t = el.textContent.trim(), hit = EMOJI.find(([e]) => t.startsWith(e));
    if (!hit) return;
    const rest = t.slice(hit[0].length).replace(/^\uFE0F/, '').trim();
    el.innerHTML = svg(hit[1]); if (rest) el.append(' ' + rest);
  };
  const SEL = '#micBtn,#themeTriggerBtn,#secBtn,#darkBtn,#weatherIcon,.panel-edit-btn,.panel-fs-btn,.panel-hide-btn';
  document.querySelectorAll(SEL).forEach((el) => {
    swap(el); new MutationObserver(() => swap(el)).observe(el, { childList: true, characterData: true, subtree: true });
  });

  const click = (id) => document.getElementById(id)?.click();
  const make = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; if (tag === 'button') e.type = 'button'; parent.append(e); return e; };

  const box = $('.cc-search'), time = $('#pomoTime');
  let langChip, pomo;
  if (box) {
    const chips = make('div', 'cc-chips', box.parentNode);
    box.after(chips);
    langChip = make('button', 'cc-chip', chips);
    langChip.onclick = () => click(root.lang === 'ar' ? 'langBtnEn' : 'langBtnAr');
    if (time) {
      pomo = make('button', 'cc-chip', chips);
      pomo.onclick = () => click('pomoStartBtn');
      const show = () => { pomo.innerHTML = svg('timer') + '<bdi></bdi>'; pomo.lastChild.textContent = time.textContent.trim(); };
      show(); new MutationObserver(show).observe(time, { childList: true, characterData: true, subtree: true });
    }
  }
  const grid = $('.main-grid'), weather = $('#weatherHeader');
  let tile;
  if (grid && weather) {
    const side = make('div', 'cc-side', grid); side.append(weather);
    tile = make('button', 'cc-lang', side);
    tile.innerHTML = svg('globe') + '<span>AR/EN</span>';
    tile.onclick = () => langChip?.onclick();
  }
  const list = $('#todoList');
  let bar;
  if (list) {
    bar = make('div', 'cc-progress', list.closest('.panel'));
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', '0'); make('i', '', bar);
    const update = () => {
      const all = list.querySelectorAll('.todo-item').length, done = list.querySelectorAll('.todo-item.done').length;
      bar.setAttribute('aria-valuemax', all); bar.setAttribute('aria-valuenow', done);
      bar.firstChild.style.transform = 'scaleX(' + (all ? done / all : 0) + ')';
    };
    update(); new MutationObserver(update).observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  const paint = () => {
    const ar = root.lang === 'ar';
    if (langChip) { langChip.textContent = ar ? 'EN' : 'عربي'; langChip.setAttribute('aria-label', ar ? 'Switch to English' : 'التبديل إلى العربية'); }
    pomo?.setAttribute('aria-label', ar ? 'بدء أو إيقاف المؤقت' : 'Start or pause focus timer');
    tile?.setAttribute('aria-label', ar ? 'تغيير اللغة' : 'Change language');
    bar?.setAttribute('aria-label', ar ? 'تقدم المهام' : 'Task progress');
  };
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['lang'] });
  paint();
})();
