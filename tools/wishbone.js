function createWishbone(root) {
  const eras = [...root.querySelectorAll('.wishbone-era')].map(section => ({
    section,
    decade: Number(section.dataset.decade || 0),
    chart: section.querySelector('.wishbone-chart'),
    items: [...section.querySelectorAll('.wishbone-branch')].map(branch => ({
      branch,
      link: branch.querySelector('.wishbone-link'),
      line: branch.querySelector('.wishbone-connector'),
      pin: branch.querySelector('.wishbone-pin'),
      year: Number(branch.dataset.year),
      volume: branch.dataset.volume,
      milestone: branch.hasAttribute('data-milestone'),
    })),
  }));
  const links = new Map(eras.flatMap(era => era.items.map(item => [item.link.hash.slice(1), item.link])));
  let frame;

  function drawBranches() {
    const geometry = [];
    for (const { section, decade, chart, items } of eras) {
      if (!chart || section.hidden) continue;
      const bounds = chart.getBoundingClientRect();
      const rail = chart.querySelector('.wishbone-rail').getBoundingClientRect();
      const spineX = rail.left - bounds.left + rail.width / 2;
      for (const { branch, link, line, pin, year } of items) {
        if (branch.hidden) continue;
        const label = link.getBoundingClientRect();
        const edgeX = (label.right < rail.left ? label.right : label.left) - bounds.left;
        const edgeY = label.top + label.height / 2 - bounds.top;
        const startY = rail.top - bounds.top + (year - decade) / 10 * rail.height;
        const reachX = edgeX - spineX;
        const reachY = edgeY - startY;
        geometry.push({ line, pin, spineX, startY, reachX, reachY });
      }
    }
    for (const { line, pin, spineX, startY, reachX, reachY } of geometry) {
      line.style.left = spineX + 'px';
      line.style.top = startY + 'px';
      line.style.width = Math.hypot(reachX, reachY) + 'px';
      line.style.transform = 'rotate(' + Math.atan2(reachY, reachX) + 'rad)';
      pin.style.left = spineX + 'px';
      pin.style.top = startY + 'px';
    }
    root.classList.add('wishbone-drawn');
  }

  function scheduleDraw() {
    if (frame !== undefined) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      drawBranches();
    });
  }

  function selectItems(items, level) {
    if (level > 2) return items;
    const sample = items.filter(item => item.milestone);
    if (level === 1) return sample.length ? sample : items.slice(0, 1);
    const represented = new Set(sample.map(item => item.volume));
    for (const item of items) {
      if (represented.has(item.volume)) continue;
      sample.push(item);
      represented.add(item.volume);
    }
    return sample;
  }

  function render(level, matches) {
    const shown = new Set();
    root.dataset.level = String(level);
    for (const { section, items } of eras) {
      const matching = items.filter(item => matches.has(item.link.hash.slice(1)));
      const sample = new Set(selectItems(matching, level));
      let position = 0;
      for (const item of items) {
        const visible = sample.has(item);
        item.branch.hidden = !visible;
        if (!visible) continue;
        item.branch.classList.toggle('wishbone-right', position % 2 === 1);
        shown.add(item.link.hash.slice(1));
        position++;
      }
      section.hidden = sample.size === 0;
    }
    drawBranches();
    return shown;
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleDraw);
    for (const { chart } of eras) if (chart) observer.observe(chart);
  }
  window.addEventListener('resize', scheduleDraw);
  root.classList.add('wishbone-enhanced');
  return { links, render };
}
