(() => {
  const {records, relations, volumes, blockers, reviews, sourceLabels, scheduleCards} = JSON.parse(document.getElementById('dataset').textContent);
  const el = id => document.getElementById(id);
  const byId = new Map(records.map(r => [r.key, r]));
  const scopes = [];
  const components = blockers.map(item => {
    const parent = byId.get(item.parents[0]);
    for (const key of item.parents) scopes.push({from:item.id,to:key,type:'scope'});
    const record = {
      key:item.id, title:item.title, volume:parent.volume, Sector:parent.Sector,
      prerequisites:item.requires, Advance:item.failure, audit:item,
      sources:item.sources.map(url => [sourceLabels[url] || new URL(url).hostname, url])
    };
    byId.set(item.id, record);
    return record;
  });
  const allRecords = [...records, ...components];
  const children = new Map(allRecords.map(r => [r.key, []]));
  for (const r of allRecords) for (const pred of r.prerequisites) children.get(pred).push(r.key);

  const scheduleNodes = window.scheduleView.nodes;
  const scheduleRecords = allRecords.map(r=>({...r,prerequisites:scheduleNodes[r.key].deps}));
  const scheduledChildren = new Map(allRecords.map(r=>[r.key,[]]));
  for (const r of scheduleRecords) for (const p of r.prerequisites) scheduledChildren.get(p).push(r.key);

  function withComponents() { return el('components').checked; }
  function visibleRecords() { return withComponents() ? allRecords : records; }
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
    const available = visibleRecords();
    const visible = available.filter(r => (!el('sector').value || r.volume === el('sector').value) &&
      [r.key, r.title, r.Sector, volumes[r.volume], r.audit?.handoff || ''].join(' ').toLowerCase().includes(term));
    el('dir-count').textContent = visible.length + ' of ' + available.length + ' records';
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
          sources(edge.relation.evidence.map(url => [sourceLabels[url],url])));
      }
      list.append(item);
    }
    return list;
  }

  function showAudit(r) {
    const timing = el('schedule-inspection');
    timing.innerHTML = scheduleCards[r.key] || '';
    if (!r.audit) {
      const role = node('p','','schedule-role');
      role.dataset.scheduleRole = r.key;
      timing.append(role);
    }
    const jump = node('a','Compare critical paths and funding ↑');
    jump.href = '#critical-paths';
    timing.append(jump);
    const box = el('audit-links');
    box.replaceChildren();
    if (r.audit) {
      el('audit-review').textContent = r.audit.applies;
      const dl = node('dl', '', 'audit-fields');
      for (const [label, value] of [['Likely provider and handoff',r.audit.handoff],['Acceptance test',r.audit.test]]) {
        dl.append(node('dt', label),node('dd', value));
      }
      box.append(dl, sources(r.sources), node('h4', 'Mission gates using this check'),
        edgeList(r.audit.parents.map(key => ({key, label:'Applicable gate'})), ''));
    } else {
      el('audit-review').textContent = reviews[r.key];
      const links = scopes.filter(e => e.to === r.key).map(e => ({key:e.from, label:'Component check'}));
      box.append(edgeList(links, 'The audit retains the joint gate at this level.'));
    }
  }

  function showEvidence(r) {
    const box = el('evidence');
    const dl = node('dl');
    for (const [name,field] of [['Baseline','Baseline'],['Proposed advance','Advance'],['Experiment steps','Steps'],
      ['Pass condition','Pass'],['Window rationale','Timing'],['Timing confidence','Confidence'],['Mission route','Route']]) {
      if (r[field]) dl.append(node('dt',name),node('dd',r[field]));
    }
    const timeline = node('a','View this evidence card on the v2 timeline ↗');
    timeline.href = 'https://philosopher-scientist.github.io/escape-velocity/unlock-timeline-v2.html#' + r.key;
    if (r.audit) box.replaceChildren(timeline);
    else box.replaceChildren(dl, sources(r.sources), timeline);
  }

  function showInspection(r, kind) {
    const scheduled = kind === 'schedule';
    const hard = scheduled || kind === 'all' || kind === 'prerequisite';
    const inputs = scheduled ? scheduleNodes[r.key].deps : r.prerequisites;
    const outputs = (scheduled ? scheduledChildren : children).get(r.key);
    const up = hard ? inputs.map(key => ({key,label:'Required by ' + r.key})) : [];
    const down = hard ? outputs.filter(key => withComponents() || !byId.get(key).audit).map(key => ({key,label:'Requires ' + r.key})) : [];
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
    if (withComponents() && (kind === 'all' || kind === 'scope')) {
      for (const edge of scopes) {
        if (edge.from !== r.key && edge.to !== r.key) continue;
        const key = edge.from === r.key ? edge.to : edge.from;
        if (byId.get(key).volume !== r.volume) edges.push({key,label:'Component scope'});
      }
    }
    for (const [v,name] of Object.entries(volumes)) {
      const group = edges.filter(e => byId.get(e.key).volume === v);
      if (group.length) cross.append(node('h4',name),edgeList(group,'',true));
    }
    if (!edges.length) cross.append(node('p','No direct link to another workstream in this view.','empty'));
    showAudit(r);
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
    el('identity').textContent = r ? r.key + ' · ' + volumes[r.volume] + (r.audit ? ' · Component check' : ' · ' + r.Sector) : '';
    el('identity').style.setProperty('--sector-color',r ? 'var(--'+r.volume+')' : 'var(--mint)');
    el('selected-title').textContent = r ? r.title : 'Workstream connections';
    el('description').hidden = !r;
    el('description').textContent = r?.audit ? 'If this check fails · ' + r.audit.failure : (r?.Advance || '');
    el('inspection').hidden = !r;
    if (r) showInspection(r,kind);
    const scheduled = kind === 'schedule';
    window.drawRelationshipMap({host:el('map'),records:scheduled ? scheduleRecords : visibleRecords(),
      relations:scheduled ? [] : (withComponents() ? [...relations,...scopes] : relations),
      volumes,selected,kind:scheduled ? 'prerequisite' : kind,onSelect:openRecord,onSector:focusIndex});
    window.scheduleView.refreshMarks();
  }

  function selectFromHash(moveFocus) {
    if (moveFocus && (['#critical-paths','#open-experiments'].includes(location.hash) || location.hash.startsWith('#experiment-'))) return;
    const hash = location.hash.slice(1).toUpperCase();
    const key = byId.has(hash) ? hash : null;
    if (key !== selected) el('research').open = false;
    selected = key;
    if (byId.get(key)?.audit && !withComponents()) {
      el('components').checked = true;
      showIndex();
    }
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
  el('kind').addEventListener('change',() => {
    if (['scope','schedule'].includes(el('kind').value)) el('components').checked = true;
    showIndex();
    showPanel();
  });
  el('components').addEventListener('change',() => {
    if (!withComponents() && ['scope','schedule'].includes(el('kind').value)) el('kind').value = 'all';
    showIndex();
    const item = byId.get(selected)?.audit;
    if (!withComponents() && item) openRecord(item.parents[0]);
    else showPanel();
  });
  el('overview').addEventListener('click',()=>openRecord('overview'));
  el('browse').addEventListener('click',()=>focusIndex());
  document.addEventListener('click',event => {
    const a = event.target.closest('a[data-key]');
    if (a && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      if(a.closest('#critical-paths, #open-experiments')) {
        el('kind').value = 'schedule';
        el('components').checked = true;
        showIndex();
      }
      openRecord(a.dataset.key);
    }
  });
  document.addEventListener('schedule-change',()=>{if(el('kind').value==='schedule') showPanel()});
  window.addEventListener('hashchange',()=>selectFromHash(true));
  showIndex();
  selectFromHash(byId.has(location.hash.slice(1).toUpperCase()));
})();
