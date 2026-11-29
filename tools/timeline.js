(() => {
  const root = document.getElementById('atlas');
  const controls = root.querySelector('.atlas-controls');
  const range = document.getElementById('resolution');
  const volume = document.getElementById('volume-choice');
  const query = document.getElementById('unlock-search');
  const output = document.getElementById('level-name');
  const viewNote = document.getElementById('view-note');
  const count = document.getElementById('match-count');
  const noRecords = document.getElementById('no-records');
  const catalog = document.getElementById('atlas-catalog');
  const board = document.getElementById('wishbone');
  const wishbone = createWishbone(board);
  const chapters = [...root.querySelectorAll('.atlas-era')].map(section => ({
    section,
    overview: section.querySelector('.era-overview'),
    rows: [...section.querySelectorAll('.atlas-record')].map(element => ({
      element,
      id: element.id,
      volume: element.dataset.volume,
      searchable: element.textContent.toLowerCase(),
      research: element.querySelector('.record-research'),
      back: element.querySelector('.wishbone-return'),
    })),
  }));
  const rows = chapters.flatMap(chapter => chapter.rows);
  const records = new Map(rows.map(row => [row.id, row.element]));
  const previousViews = new Map();
  const labels = ['Milestones', 'Workstreams', 'Unlocks', 'Evidence', 'Components'];
  const notes = [
    'Show a few pivotal innovation names. Select a name to see its research card.',
    'Add examples from each workstream, grouped by the year their estimated window opens.',
    'Show every matching innovation name at its opening year.',
    'Show the full window beside every name and the supporting evidence in each card.',
    'Open a component under its mission gate for applicability, likely provider, failure and acceptance evidence.'
  ];
  let shown;

  function showView(selectedId = '') {
    const level = Number(range.value);
    const term = query.value.trim().toLowerCase();
    const matches = new Set(rows.filter(row =>
      (!volume.value || row.volume === volume.value) && row.searchable.includes(term)
    ).map(row => row.id));
    shown = wishbone.render(level, matches);
    output.value = level + ' / 5 · ' + labels[level - 1];
    range.setAttribute('aria-valuetext', labels[level - 1]);
    viewNote.textContent = notes[level - 1];
    let anyCards = false;
    for (const chapter of chapters) {
      chapter.overview.hidden = level !== 2;
      const relevantVolumes = new Set(chapter.rows.filter(row => matches.has(row.id)).map(row => row.volume));
      for (const item of chapter.overview.children) {
        item.hidden = !relevantVolumes.has(item.dataset.volume);
      }
      let anyInChapter = false;
      for (const row of chapter.rows) {
        const selected = row.id === selectedId;
        row.element.hidden = !shown.has(row.id) && !selected;
        row.research.hidden = level < 4 && !selected;
        const canReturn = shown.has(row.id) || previousViews.has(row.id);
        row.back.setAttribute('href', canReturn ? '#branch-' + row.id : '#wishbone');
        row.back.textContent = canReturn ? 'Back to timeline branch' : 'Back to innovation timeline';
        anyInChapter ||= !row.element.hidden;
      }
      chapter.section.hidden = !anyInChapter;
      anyCards ||= anyInChapter;
    }
    catalog.hidden = !anyCards;
    noRecords.hidden = matches.size > 0;
    count.textContent = shown.size + ' names shown · ' + matches.size + ' of ' + rows.length + ' unlocks match';
  }

  function focusTarget(target, block) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block });
  }

  function revealHash() {
    const id = location.hash.slice(1);
    const component = document.getElementById(id);
    if (component?.classList.contains('audit-component')) {
      showView(component.closest('.atlas-record').id);
      component.closest('.audit-panel').open = true;
      component.open = true;
      focusTarget(component.querySelector('summary'), 'start');
      return;
    }
    if (records.has(id)) {
      showView(id);
      focusTarget(records.get(id), 'start');
      return;
    }
    if (id.startsWith('branch-')) {
      const key = id.slice(7);
      const branch = wishbone.links.get(key);
      if (!branch) return;
      const view = previousViews.get(key);
      if (view) {
        range.value = view.level;
        volume.value = view.volume;
        query.value = view.query;
      }
      showView();
      if (!shown.has(key)) {
        range.value = '3';
        volume.value = '';
        query.value = '';
        showView();
      }
      focusTarget(branch, 'center');
    }
    if (id === 'wishbone') focusTarget(board, 'start');
  }

  root.addEventListener('click', event => {
    const link = event.target.closest('.wishbone-link, .wishbone-return, a.ref, a.audit-ref');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.classList.contains('wishbone-link')) {
      previousViews.set(link.hash.slice(1), { level: range.value, volume: volume.value, query: query.value });
    }
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    revealHash();
  });
  for (const [element, eventName] of [[range, 'input'], [volume, 'change'], [query, 'input']]) {
    element.addEventListener(eventName, () => showView());
  }
  window.addEventListener('hashchange', revealHash);
  controls.hidden = false;
  showView();
  revealHash();
})();
