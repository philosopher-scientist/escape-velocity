(() => {
  const {records, relations, volumes} = JSON.parse(document.getElementById('dataset').textContent);
  const el = id => document.getElementById(id);
  const byId = new Map(records.map(r => [r.key, r]));
  const sourceNames = new Map(records.flatMap(r => r.sources.map(([label, url]) => [url, label])));
  const children = new Map(records.map(r => [r.key, []]));
  for (const r of records) for (const pred of r.prerequisites) children.get(pred).push(r.key);
  let selected = null;

  function node(tag, content, className) {
    const n = document.createElement(tag);
    if (content) n.textContent = content;
    if (className) n.className = className;
    return n;
  }

  function entryLink(r, directory=false) {
    const a = node('a', '', directory ? 'item' : 'node-link');
    a.href = '#' + r.key;
    a.dataset.key = r.key;
    a.style.setProperty('--sector-color', 'var(--' + r.volume + ')');
    a.append(node('span', r.key, 'code'), node('span', r.title));
    if (directory && r.key === selected) a.setAttribute('aria-current', 'true');
    return a;
  }

  function showIndex() {
    const term = el('search').value.trim().toLowerCase();
    const visible = records.filter(r => (!el('sector').value || r.volume === el('sector').value) &&
      [r.key, r.title, r.Sector, volumes[r.volume]].join(' ').toLowerCase().includes(term));
    el('dir-count').textContent = visible.length + ' of ' + records.length + ' innovations';
    el('innovation-list').replaceChildren(...visible.map(r => entryLink(r,true)));
    if (!visible.length) el('innovation-list').append(node('p','No matches. Try another name or workstream.','empty'));
  }

  function sources(items) {
    const group = node('div','','sources');
    for (const [label,url] of items) {
      const a = node('a',label);
      a.href = url;
      group.append(a);
    }
    return group;
  }

  function edgeList(edges, emptyText, compact=false) {
    if (!edges.length) return node('p',emptyText,'empty');
    const list = node('ul','','links');
    for (const edge of edges) {
      const r = byId.get(edge.key);
      const item = node('li','','connection');
      item.append(entryLink(r),node('span',edge.label + ' · ' + volumes[r.volume] + ' · ' + r.Sector,'edge-meta'));
      if (edge.relation && !compact) {
        item.append(node('p',edge.relation.note,'explanation'),
          sources(edge.relation.evidence.map(url => [sourceNames.get(url),url])));
      }
      list.append(item);
    }
    return list;
  }

  function showEvidence(r) {
    const box = el('evidence');
    const dl = node('dl');
    for (const [name,field] of [['Baseline','Baseline'],['Proposed advance','Advance'],['Experiment steps','Steps'],
      ['Pass condition','Pass'],['Window rationale','Timing'],['Timing confidence','Confidence'],['Mission route','Route']]) {
      dl.append(node('dt',name),node('dd',r[field]));
    }
    const timeline = node('a','View this evidence card on the v2 timeline ↗');
    timeline.href = 'https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html#' + r.key;
    box.replaceChildren(dl, sources(r.sources), timeline);
  }

  function showInspection(r, kind) {
    const hard = kind === 'all' || kind === 'prerequisite';
    const up = hard ? r.prerequisites.map(key => ({key,label:'Required by ' + r.key})) : [];
    const down = hard ? children.get(r.key).map(key => ({key,label:'Requires ' + r.key})) : [];
    const other = [];
    for (const edge of relations) {
      if ((edge.from !== r.key && edge.to !== r.key) || (kind !== 'all' && edge.type !== kind)) continue;
      const forward = edge.from === r.key;
      const label = edge.type === 'influence' ? (forward ? 'May be influenced by ' : 'May influence ') + r.key :
        (edge.type === 'alternative' ? 'Possible alternative to ' : 'Trade-off with ') + r.key;
      other.push({key:forward ? edge.to : edge.from, label, relation:edge});
    }
    const excluded = 'Hidden by the relationship filter.';
    el('upstream').replaceChildren(edgeList(up,hard ? 'No catalog prerequisites recorded.' : excluded));
    el('downstream').replaceChildren(edgeList(down,hard ? 'No later innovation lists this as a direct prerequisite.' : excluded));
    el('related').replaceChildren(edgeList(other,kind === 'prerequisite' ? excluded : 'No matching research hypotheses recorded.'));
    const cross = el('cross-sector');
    cross.replaceChildren();
    const edges = [...up,...down,...other].filter(e => byId.get(e.key).volume !== r.volume);
    for (const [v,name] of Object.entries(volumes)) {
      const group = edges.filter(e => byId.get(e.key).volume === v);
      if (group.length) cross.append(node('h4',name),edgeList(group,'',true));
    }
    if (!edges.length) cross.append(node('p','No direct link to another workstream in this view.','empty'));
    showEvidence(r);
  }

  function openRecord(key) {
    if (location.hash === '#' + key) selectFromHash(true);
    else location.hash = key;
  }

  function focusIndex(v) {
    if (v) {
      el('sector').value = v;
      el('search').value = '';
      showIndex();
    }
    el('search').focus({preventScroll:true});
    el('dir-title').scrollIntoView({block:'start'});
  }

  function showPanel() {
    const r = byId.get(selected);
    const kind = el('kind').value;
    el('identity').hidden = !r;
    el('identity').textContent = r ? r.key + ' · ' + volumes[r.volume] + ' · ' + r.Sector : '';
    el('identity').style.setProperty('--sector-color',r ? 'var(--'+r.volume+')' : 'var(--mint)');
    el('selected-title').textContent = r ? r.title : 'Workstream connections';
    el('description').hidden = !r;
    el('description').textContent = r ? r.Advance : '';
    el('inspection').hidden = !r;
    if (r) showInspection(r,kind);
    window.drawRelationshipMap({host:el('map'),records,relations,volumes,selected,kind,onSelect:openRecord,onSector:focusIndex});
  }

  function selectFromHash(moveFocus) {
    const hash = location.hash.slice(1).toUpperCase();
    const key = byId.has(hash) ? hash : null;
    if (key !== selected) el('research').open = false;
    selected = key;
    // Keep the index scroll position while updating which entry is current.
    for (const a of el('innovation-list').querySelectorAll('[data-key]')) {
      if (a.dataset.key === key) a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    }
    showPanel();
    if (moveFocus) {
      const h = el('selected-title');
      h.focus({preventScroll:true});
      if (h.getBoundingClientRect().top < 0 || h.getBoundingClientRect().top > window.innerHeight * .45)
        h.scrollIntoView({block:'start'});
    }
  }

  for (const [value,name] of Object.entries(volumes)) el('sector').add(new Option(name,value));
  el('search').addEventListener('input',showIndex);
  el('sector').addEventListener('change',showIndex);
  el('kind').addEventListener('change',showPanel);
  el('overview').addEventListener('click',()=>openRecord('overview'));
  el('browse').addEventListener('click',()=>focusIndex());
  document.addEventListener('click',event => {
    const a = event.target.closest('a[data-key]');
    if (a && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      openRecord(a.dataset.key);
    }
  });
  window.addEventListener('hashchange',()=>selectFromHash(true));
  showIndex();
  selectFromHash(byId.has(location.hash.slice(1).toUpperCase()));
})();
