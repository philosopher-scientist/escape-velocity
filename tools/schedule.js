(() => {
  const data = JSON.parse(document.getElementById('schedule-data').textContent);
  const nodes = data.nodes, order = Object.keys(nodes), byId = id => document.getElementById(id);
  const goal = byId('schedule-goal'), scenario = byId('schedule-case'), result = byId('schedule-result');
  const graph = !!byId('dataset');
  const elem = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
  const lag = (n, p) => n.edgeLags?.[p] ?? n.lag;
  function link(id, short=false) {
    const a = elem('a',short ? id : id+' · '+nodes[id].title,'audit-ref');
    a.href = '#' + id;
    if (graph) a.dataset.key = id;
    return a;
  }
  function group(label, keys) {
    const g = elem('optgroup');
    g.label = label;
    for (const id of keys) g.append(new Option(id + ' · ' + nodes[id].title,id));
    goal.append(g);
  }
  group('Mission outcomes',data.outcomes);
  for (const [letter,title] of Object.entries({F:'Flight and capture',I:'Industry and materials',H:'Human continuity',A:'Science and computation',P:'Institutions and integration'})) {
    group(title,order.filter(k=>k[0]===letter && !data.outcomes.includes(k)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})));
  }
  let floats, critical, selected, ci;
  function role(id) {
    if (!floats.has(id)) return 'Outside the selected outcome’s modeled prerequisites.';
    if (floats.get(id) === null) return nodes[id].years ? 'Dated input to an open outcome. Float is unknown.' : 'Open requirement. Calendar leverage is unknown.';
    const slack = floats.get(id), gain = nodes[selected].gains[id]?.[ci] || 0;
    return (slack ? slack+' years of float' : 'Critical · zero float') + (data.investments[id] ? ' · '+gain+' years gained at the outcome if only this check’s standalone finish assumption moves five years earlier.' : '.');
  }
  function mark() {
    document.querySelectorAll('[data-rm-target], [data-rm-focused], .wishbone-link, .component-branches a').forEach(e=>{
      const id = e.dataset.rmTarget || e.dataset.rmFocused || e.hash?.slice(1);
      e.classList.toggle('sched-critical',critical.has(id));
    });
    for (const e of document.querySelectorAll('[data-clearance-key]')) {
      const year = nodes[e.dataset.clearanceKey].years?.[ci] || 'Open';
      e.textContent = scenario.selectedOptions[0].text + ' clearance · ' + year;
    }
    for (const e of document.querySelectorAll('[data-schedule-role]')) e.textContent = role(e.dataset.scheduleRole);
  }
  function details(title) {
    const el = elem('details'); el.append(elem('summary',title)); return el;
  }
  function refs(parent,ids) {
    ids.forEach((id,i)=>{ if(i) parent.append(' · '); parent.append(link(id,true)); });
  }
  function openResults() {
    const unknown = [...floats.keys()].filter(k=>!nodes[k].floor);
    const open = details('All '+unknown.length+' requirements without a standalone date');
    const list = elem('ul','', 'schedule-flow');
    for (const k of unknown.reverse()) { const li = elem('li'); li.append(link(k)); list.append(li); }
    open.append(list);
    result.append(elem('p','There is no defensible finish year for this outcome. Its required route still contains evidence with no bounded completion date. A calendar critical path and years saved are indeterminate.'),open);
    const chain = ['F12','P11','P10','F21.1','F21.2','F21.3','P12.1','P12.2','P12.3','P12','H24.2','H24.1','H24'].filter(k=>floats.has(k));
    if (chain.length) {
      result.append(elem('h3','Mission decision gates'));
      const flow=elem('ol','','schedule-flow');
      for (const k of chain) {
        const li=elem('li'); li.append(link(k));
        const earlier=nodes[k].deps.filter(p=>chain.includes(p));
        const note=elem('small',earlier.length?'Requires ':'Also requires evidence from its own workstream.');
        if(earlier.length) refs(note,earlier);
        li.append(note); flow.append(li);
      }
      result.append(flow);
    }
    const opportunities = Object.entries(data.experiments).filter(([key]) => floats.has(key));
    if (opportunities.length) {
      result.append(elem('h3','Experiments that could date this decision'));
      const list = elem('ul','','schedule-money');
      for (const [key,[title,tier,cost,elapsed]] of opportunities) {
        const item = elem('li'), experiment = elem('a',key+' · '+title);
        experiment.href = '#experiment-'+key;
        item.append(experiment,elem('small','Priority '+tier+' · '+cost+' · '+elapsed));
        list.append(item);
      }
      result.append(list,elem('p','Costs cover the evidence campaign. Open a proposal for its start conditions and the result needed to date the original blocker.'));
    }
  }
  function boundedResults() {
    const flow = elem('ol','','schedule-flow');
    for (const k of order.filter(k=>critical.has(k))) {
      const n=nodes[k], prev=n.deps.filter(p=>critical.has(p) && nodes[p].years[ci]+lag(n,p)===n.years[ci]);
      const li=elem('li'); li.append(elem('span',String(n.years[ci]),'sched-date'),link(k));
      const note=elem('small');
      if (prev.length) { note.append('After '); prev.forEach((p,i)=>{if(i) note.append(', ');note.append(link(p,true),' + '+lag(n,p)+' yr');}); }
      if(n.floor[ci]===n.years[ci]) note.append((prev.length?' · ':'')+(prev.length?'Own readiness date also binds':'Standalone readiness sets this date'));
      li.append(note);flow.append(li);
    }
    result.append(elem('h3','Controlling path'),flow);
    const near=[...floats.keys()].filter(k=>floats.get(k)>0 && floats.get(k)<=5).sort((a,b)=>floats.get(a)-floats.get(b));
    if(near.length) {
      const nearList=details(near.length+' checks or gates within five years of becoming critical');
      const ul=elem('ul');
      for(const k of near){ const li=elem('li');li.append(link(k),' · '+floats.get(k)+' years of float');ul.append(li); }
      nearList.append(ul);result.append(nearList);
    }
    const gains=nodes[selected].gains, maximum=gains['All component floors']?.[ci]||0;
    result.append(elem('h3','Where earlier research buys time'),elem('p','Each trial advances only the named component or package readiness dates by five years. Moving every dated component together would bring this outcome forward by '+maximum+' years in this case.'));
    const ranking=Object.entries(gains).filter(([k,v])=>k!=='All component floors' && v[ci]>0)
      .sort(([a,x],[b,y])=>y[ci]-x[ci] || a.localeCompare(b));
    const list=elem('ul','','schedule-money');
    for(const [k,v] of ranking){
      const li=elem('li'),pack=data.packages[k];
      li.append(elem('strong',v[ci]+' yr gain · '),pack ? document.createTextNode(k) : link(k));
      li.append(elem('small',pack ? pack[1] : data.investments[k]));
      if(pack){ const items=elem('small');refs(items,pack[0]);li.append(items); }
      list.append(li);
    }
    result.append(list);
    if(!ranking.length) result.append(elem('p',maximum?'No individual check or listed package moves this outcome alone. Parallel constraints require joint progress.':'A five-year advance in component readiness cannot move this finish under the modeled integration and qualification constraints.'));
    const candidates=order.filter(k=>data.investments[k] && floats.has(k) && nodes[k].floor && nodes[k].years[ci]-nodes[k].floor[ci]+floats.get(k)<5);
    if(candidates.length) {
      const joint=details('Joint funding candidates for the five-year sensitivity');
      joint.append(elem('p','These component readiness floors lie within five years of controlling the outcome. Funding only one can expose a tie or a new controlling path.'));
      const p=elem('p');refs(p,candidates);joint.append(p);result.append(joint);
    }
  }
  function render() {
    selected=goal.value;ci=Number(scenario.value);
    const years=nodes[selected].years;
    const latest=new Map([[selected,years ? years[ci] : null]]);
    for(const k of order.slice().reverse()){
      if(!latest.has(k)) continue;
      for(const p of nodes[k].deps){
        const t=latest.get(k)===null ? null : latest.get(k)-lag(nodes[k],p);
        if(!latest.has(p) || (t!==null && t<latest.get(p))) latest.set(p,t);
      }
    }
    floats=new Map([...latest].map(([k,t])=>[k,t===null ? null : t-nodes[k].years[ci]]));
    critical=new Set([...floats].filter(([,v])=>v===0).map(([k])=>k));
    result.replaceChildren(); const head=elem('div','','schedule-result-head');
    head.append(elem('strong',years ? String(years[ci]) : 'Open'),elem('span',selected+' · '+nodes[selected].title));
    result.append(head);
    const scope = {F12:'Solar System validation of a flyby and its data return. Actual stellar science has a separate gate, P11.',
      F19:'Solar System capture, surface delivery and cargo commissioning. Stopped extrasolar operations have a separate gate, F21.',
      F20:'Solar System crew transport and recovery trial. An interstellar passenger release also needs a qualified destination, transport at crew burden and long-term health evidence.',
      I25:'Restart an existing production cell during a declared supply interruption. Industrial replication and indefinite self-sufficiency require further evidence.',
      H11:'Integrated multi-year operation of a repairable habitat in a ground or Solar System demonstrator.',
      H23:'A ten-year continuity trial with audited reserves, critical replacement and local services.'};
    if(scope[selected]) result.append(elem('p',scope[selected]));
    const evidence=link(selected);
    evidence.textContent=data.investments[selected]?'Open this check’s acceptance test, organizations and proposed research':'Open the mission gate and its component evidence';
    result.append(evidence);
    if(years){
      result.append(elem('p',years.join(' / ')+' · early / reference / delayed clearance. Gold outlines identify zero-float records. In the graph, gold connections identify controlling schedule links.'));
      boundedResults();
    }else openResults();
    mark();
    document.dispatchEvent(new Event('schedule-change'));
  }
  window.scheduleView = {
    nodes,
    refreshMarks: mark,
    drivingLink(a,b) {
      if(!critical.has(a) || !critical.has(b) || !nodes[b].deps.includes(a)) return false;
      return nodes[a].years[ci]+lag(nodes[b],a)===nodes[b].years[ci];
    }
  };
  goal.addEventListener('change',render);scenario.addEventListener('change',render);
  function revealExplorer() {
    const key = location.hash.slice(1);
    if (key==='critical-paths' || key==='open-experiments') byId(key).open=true;
    if (key.startsWith('experiment-') && byId(key)?.classList.contains('experiment')) {
      byId('open-experiments').open=true;
      byId(key).open=true;
      byId(key).querySelector('summary').focus({preventScroll:true});
      byId(key).scrollIntoView({block:'start'});
    }
  }
  goal.closest('.schedule-controls').hidden=false;render();
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && anchor.hash === location.hash) revealExplorer();
  });
  window.addEventListener('hashchange',revealExplorer);revealExplorer();
})();
