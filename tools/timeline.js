(() => {
  const root = document.getElementById('atlas');
  const controls = root.querySelector('.atlas-controls');
  const range = document.getElementById('resolution');
  const volume = document.getElementById('volume-choice');
  const query = document.getElementById('unlock-search');
  const chapters = [...root.querySelectorAll('.atlas-era')];
  const records = [...root.querySelectorAll('.atlas-record')];
  const searchable = new Map(records.map(row => [row, row.textContent.toLowerCase()]));
  const labels = ['Milestones', 'Workstreams', 'Unlocks', 'Evidence'];
  const notes = [
    'Follow the decisions from the first comparative studies to two independently operating settlements.',
    'Browse the workstreams with demonstrations starting in each decade.',
    'Read each advance and its proposed demonstration window.',
    'Inspect the baseline, steps, pass condition, timing rationale, dependencies and sources.'
  ];

  function showView() {
    const level = Number(range.value);
    const term = level >= 3 ? query.value.trim().toLowerCase() : '';
    let count = 0;
    document.getElementById('level-name').value = level + ' / 4 · ' + labels[level - 1];
    range.setAttribute('aria-valuetext', labels[level - 1]);
    document.getElementById('view-note').textContent = notes[level - 1];
    root.querySelector('.atlas-filters').hidden = level === 1;
    root.querySelector('.text-filter').hidden = level < 3;
    document.getElementById('atlas-milestones').hidden = level !== 1;
    document.getElementById('atlas-catalog').hidden = level === 1;
    root.querySelector('.axis-key').hidden = level < 3;
    for (const chapter of chapters) {
      const groups = chapter.querySelector('.era-overview');
      groups.hidden = level !== 2;
      for (const item of groups.children) item.hidden = !!volume.value && item.dataset.volume !== volume.value;
      const list = chapter.querySelector('.era-records');
      list.hidden = level < 3;
      let matches = 0;
      for (const row of list.children) {
        const relevant = (!volume.value || row.dataset.volume === volume.value) && searchable.get(row).includes(term);
        row.hidden = !relevant;
        row.querySelector('.record-research').hidden = level !== 4;
        if (relevant) matches++;
      }
      chapter.hidden = matches === 0;
      count += matches;
    }
    document.getElementById('no-records').hidden = count > 0;
    document.getElementById('match-count').textContent = level === 1 ? '' : count + ' of ' + records.length + ' unlocks';
  }

  function revealRecord() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.classList.contains('atlas-record')) return;
    range.value = '4';
    query.value = '';
    volume.value = '';
    showView();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }

  root.addEventListener('click', event => {
    const link = event.target.closest('a.ref');
    if (link && location.hash === link.hash) revealRecord();
  });
  range.addEventListener('input', showView);
  volume.addEventListener('change', showView);
  query.addEventListener('input', showView);
  window.addEventListener('hashchange', revealRecord);
  controls.hidden = false;
  showView();
  revealRecord();
})();
