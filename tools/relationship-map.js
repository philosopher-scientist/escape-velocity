(function () {
  "use strict";

  const svgNamespace = "http://www.w3.org/2000/svg";
  const types = {
    scope: {label: "Component scope", color: "#eed995", dash: "2 3", directed: false},
    prerequisite: {label: "Prerequisite", color: "#82d9ba", dash: "", directed: true},
    influence: {label: "Influence", color: "#a5bdf6", dash: "6 4", directed: true},
    alternative: {label: "Alternative", color: "#d6b9f3", dash: "2 4", directed: false},
    tradeoff: {label: "Tradeoff", color: "#f0bd8a", dash: "8 4 2 4", directed: false},
    mixed: {label: "Mixed types", color: "#adbed5", dash: "", directed: false}
  };
  const accents = {
    flight: "var(--flight, #85d8ee)",
    industry: "var(--industry, #e9bb76)",
    continuity: "var(--continuity, #87d8ae)",
    intelligence: "var(--intelligence, #bea9f1)",
    program: "var(--program, #f19c9a)"
  };
  const instances = new WeakMap();
  let markerSequence = 0;

  const styles = `
    .rm-map { --rm-ink:#edf3fb; --rm-muted:#b0bfd2; --rm-base:#0a1422; --rm-panel:#111e30; --rm-border:#334760; --rm-selection:#a2efd0; color:var(--rm-ink); min-width:0; }
    .rm-map, .rm-map * { box-sizing:border-box; }
    .rm-map .rm-intro { margin:0 0 .75rem; color:var(--rm-muted); font-size:.875rem; line-height:1.45; }
    .rm-map button { font:inherit; color:inherit; text-align:left; cursor:pointer; }
    .rm-map button:focus-visible, .rm-map .rm-hub:focus { outline:2px solid var(--rm-selection); outline-offset:3px; }
    .rm-map .rm-surface { border:1px solid var(--rm-border); border-radius:1rem; isolation:isolate; position:relative; background:radial-gradient(ellipse at 50% 32%,#182944 0%,transparent 74%),var(--rm-base); }
    .rm-map .rm-network { min-height:20rem; height:clamp(20rem,44vw,26rem); }
    .rm-map .rm-lines { width:100%; height:100%; position:absolute; inset:0; pointer-events:none; overflow:visible; z-index:-1; }
    .rm-map .rm-sector { transform:translate(-50%,-50%); position:absolute; width:clamp(0px,37%,11.5rem); min-width:0; min-height:4.45rem; padding:.45rem .36rem; display:grid; align-content:center; gap:.15rem; text-align:center; border:1px solid var(--rm-border); border-top:2px solid var(--rm-accent); border-radius:.65rem; background:var(--rm-panel); line-height:1.21; }
    .rm-map .rm-sector:hover, .rm-map .rm-neighbor:hover, .rm-map .rm-page-button:hover { border-color:var(--rm-accent,var(--rm-selection)); background:#1b2d44; }
    .rm-map .rm-sector-title { display:block; color:var(--rm-accent); font-size:clamp(.77rem,2.8vw,.98rem); font-weight:720; overflow-wrap:anywhere; }
    .rm-map .rm-sector-count { display:block; font-size:.75rem; }
    .rm-map .rm-sector-within { display:block; color:var(--rm-muted); font-size:.71rem; }
    .rm-map .rm-key { list-style:none; padding:0; margin:.7rem 0 0; display:flex; align-items:center; flex-wrap:wrap; column-gap:1rem; row-gap:.45rem; }
    .rm-map .rm-key li { display:flex; align-items:center; gap:.37rem; color:var(--rm-muted); font-size:.77rem; }
    .rm-map .rm-key-symbol { display:block; overflow:visible; flex:none; }
    .rm-map .rm-totals { margin:.6rem 0 0; color:var(--rm-muted); font-size:.8rem; }
    .rm-map .rm-totals summary { width:fit-content; cursor:pointer; padding:.15rem 0; }
    .rm-map .rm-totals ul { margin:.4rem 0 0; padding-left:1.15rem; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr)); gap:.2rem 1rem; }
    .rm-map .rm-focused { padding:clamp(.65rem,2vw,1rem); }
    .rm-map .rm-hub { margin:0 auto; width:min(100%,27rem); background:#162d36; border:1px solid var(--rm-selection); border-radius:.68rem; padding:.65rem .8rem .75rem; line-height:1.27; }
    .rm-map .rm-hub-title { display:block; color:var(--rm-ink); font-size:1rem; font-weight:710; }
    .rm-map .rm-id { display:block; color:var(--rm-accent,var(--rm-selection)); font-family:ui-monospace,monospace; font-size:.74rem; margin-bottom:.2rem; }
    .rm-map .rm-lanes { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,12.8rem),1fr)); align-items:start; gap:.65rem; margin-top:1.15rem; }
    .rm-map .rm-lane { min-width:0; padding-left:1.75rem; }
    .rm-map .rm-lane-head { margin:0 0 .3rem; min-height:2.35rem; display:flex; gap:.35rem; justify-content:space-between; align-items:center; }
    .rm-map .rm-lane-title { font-size:.84rem; font-weight:700; line-height:1.2; color:var(--rm-ink); }
    .rm-map .rm-count { color:var(--rm-muted); font: .74rem ui-monospace,monospace; white-space:nowrap; }
    .rm-map .rm-neighbors { display:grid; gap:.35rem; }
    .rm-map .rm-neighbor { width:100%; min-height:3.85rem; border:1px solid var(--rm-border); border-left:2px solid var(--rm-edge); border-radius:.5rem; padding:.42rem .48rem; background:var(--rm-panel); overflow-wrap:anywhere; }
    .rm-map .rm-neighbor-key { display:flex; gap:.27rem .5rem; align-items:baseline; flex-wrap:wrap; font-size:.72rem; line-height:1.2; }
    .rm-map .rm-neighbor-id { color:var(--rm-accent); font-family:ui-monospace,monospace; }
    .rm-map .rm-edge-name { color:var(--rm-edge); }
    .rm-map .rm-neighbor-title { display:block; font-size:.8rem; font-weight:650; line-height:1.22; margin-top:.22rem; }
    .rm-map .rm-pager { display:flex; align-items:center; justify-content:space-between; gap:.28rem; margin:.45rem 0 .1rem; flex-wrap:wrap; }
    .rm-map .rm-page-button { background:var(--rm-panel); border:1px solid var(--rm-border); border-radius:.35rem; padding:.26rem .4rem; font-size:.74rem; min-height:2rem; }
    .rm-map .rm-page-button:disabled { cursor:default; opacity:.54; }
    .rm-map .rm-empty { margin:.85rem 0 .15rem; color:var(--rm-muted); font-size:.85rem; text-align:center; }
    @media(max-width:450px) { .rm-map .rm-network { height:21.5rem; } .rm-map .rm-sector { min-height:4.3rem; } }
  `;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function svgElement(tag, attributes) {
    const node = document.createElementNS(svgNamespace, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    return node;
  }

  function button(className) {
    const node = element("button", className);
    node.type = "button";
    return node;
  }

  function accent(node, sector) {
    node.style.setProperty("--rm-accent", accents[sector] || "#c4d9e8");
  }

  function sceneSvg() {
    return svgElement("svg", {class: "rm-lines", "aria-hidden": "true", focusable: "false"});
  }

  function makeEdge(d, type, width, opacity = 1) {
    const style = types[type];
    return svgElement("path", {
      d, fill: "none", stroke: style.color, "stroke-width": width,
      "stroke-dasharray": style.dash, "stroke-linecap": "round", opacity,
      "vector-effect": "non-scaling-stroke", "data-rm-type": type
    });
  }

  function legend(kinds, showArrows) {
    const list = element("ul", "rm-key");
    list.setAttribute("aria-label", "Relationship line key");
    for (const kind of Object.keys(types).filter(key => kinds.has(key))) {
      const row = element("li");
      const icon = svgElement("svg", {class: "rm-key-symbol", width: 28, height: 12, viewBox: "0 0 28 12", "aria-hidden": "true"});
      icon.append(makeEdge("M1 6H26", kind, 1.7));
      if (showArrows && types[kind].directed) {
        icon.append(svgElement("path", {d: "m22 2 5 4-5 4", fill: "none", stroke: types[kind].color, "stroke-width": 1.8}));
      }
      row.append(icon, element("span", "", types[kind].label));
      list.append(row);
    }
    return list;
  }

  function overview(root, records, byId, relations, volumes, onSector) {
    const sectors = Object.keys(volumes);
    const positions = [[50, 15], [22, 41], [23, 81], [77, 81], [78, 41]];
    const points = new Map(sectors.map((sector, index) => [sector, positions[index]]));
    const within = new Map(sectors.map(sector => [sector, 0]));
    const totals = new Map(sectors.map(sector => [sector, 0]));
    const pairs = new Map();
    for (const row of records) totals.set(row.volume, (totals.get(row.volume) || 0) + 1);
    for (const link of relations) {
      const [start, end] = [byId.get(link.from).volume, byId.get(link.to).volume].sort();
      if (!points.has(start) || !points.has(end)) continue;
      if (start === end) {
        within.set(start, within.get(start) + 1);
        continue;
      }
      const key = `${start}/${end}`;
      if (!pairs.has(key)) pairs.set(key, {start, end, count: 0, kinds: new Set()});
      const pair = pairs.get(key);
      pair.count++;
      pair.kinds.add(link.type);
    }

    const stage = element("div", "rm-surface rm-network");
    const svg = sceneSvg();
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    stage.append(svg);
    const edgeKinds = new Set();
    const sortedPairs = [...pairs.values()].sort((a, b) => b.count - a.count);
    for (const pair of sortedPairs.slice().reverse()) {
      const [x1, y1] = points.get(pair.start);
      const [x2, y2] = points.get(pair.end);
      const kind = pair.kinds.size === 1 ? [...pair.kinds][0] : "mixed";
      edgeKinds.add(kind);
      const scale = pair.count / sortedPairs[0].count;
      const line = makeEdge(`M${x1} ${y1}L${x2} ${y2}`, kind, 1.3 + 3.7 * scale, .86);
      line.setAttribute("data-rm-count", pair.count);
      svg.append(line);
    }
    for (const sector of sectors) {
      const [left, top] = points.get(sector);
      const card = button("rm-sector");
      card.dataset.rmSector = sector;
      card.style.left = `${left}%`;
      card.style.top = `${top}%`;
      accent(card, sector);
      const recordCount = totals.get(sector);
      card.append(
        element("span", "rm-sector-title", volumes[sector]),
        element("span", "rm-sector-count", `${recordCount} ${recordCount === 1 ? "record" : "records"}`),
        element("span", "rm-sector-within", `${within.get(sector)} ${within.get(sector) === 1 ? "link" : "links"} within`)
      );
      card.addEventListener("click", () => onSector(sector));
      stage.append(card);
    }
    const description = pairs.size
      ? "Select a workstream to browse its innovations. The cards count links within each workstream. Thicker lines group more links between workstreams."
      : "Select a workstream to browse its innovations. The active relationship filter has no links between workstreams. The cards count links within each workstream.";
    root.append(element("p", "rm-intro", description), stage);
    if (pairs.size) {
      root.append(legend(edgeKinds, false));
      const exactCounts = element("details", "rm-totals");
      exactCounts.append(element("summary", "", "Exact counts between workstreams"));
      const list = element("ul");
      for (const pair of sortedPairs) {
        list.append(element("li", "", `${volumes[pair.start]} and ${volumes[pair.end]} · ${pair.count}`));
      }
      exactCounts.append(list);
      root.append(exactCounts);
    }
  }

  function markers(scene, id) {
    const defs = svgElement("defs", {});
    for (const [kind, style] of Object.entries(types)) {
      if (!style.directed) continue;
      const marker = svgElement("marker", {
        id: `${id}-${kind}`, viewBox: "0 0 8 8", refX: 7, refY: 4,
        markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse", markerUnits: "userSpaceOnUse"
      });
      marker.append(svgElement("path", {d: "M0 0 8 4 0 8z", fill: style.color}));
      defs.append(marker);
    }
    scene.append(defs);
  }

  function focusLines(scene, stage, hub, lanes, id) {
    const surface = stage.getBoundingClientRect();
    if (!surface.width || !surface.height) return;
    scene.replaceChildren();
    markers(scene, id);
    const current = hub.getBoundingClientRect();
    const y = current.bottom - surface.top;
    const typesInOrder = Object.keys(types);
    const tops = lanes.map(lane => lane.section.getBoundingClientRect().top);
    for (const [index, {section, cards, direction}] of lanes.entries()) {
      const row = section.getBoundingClientRect();
      const orderInColumn = tops.slice(0, index).filter(top => top < row.top - 3).length;
      const rail = row.left - surface.left + 5 + 4 * orderInColumn;
      const port = current.left - surface.left + current.width * (index + 1) / (lanes.length + 1);
      for (const card of cards.children) {
        const type = card.dataset.rmType;
        const destination = card.getBoundingClientRect();
        const targetX = destination.left - surface.left - 2;
        const targetY = destination.top - surface.top + destination.height / 2;
        const gutterX = rail + 3 * typesInOrder.indexOf(type);
        const joinY = y + 5 + index * 4;
        const line = makeEdge(`M${port} ${y + 1} V${joinY} H${gutterX} V${targetY} H${targetX}`, type, 1.7, .86);
        if (document.getElementById("kind").value === "schedule") {
          const k = card.dataset.rmTarget, center = hub.dataset.rmFocused;
          if (window.scheduleView.drivingLink(k,center) || window.scheduleView.drivingLink(center,k)) {
            line.setAttribute("stroke","#ebc385");
            line.setAttribute("stroke-width","3");
            line.dataset.driving = "true";
          }
        }
        if (types[type].directed) {
          line.setAttribute(direction === "incoming" ? "marker-start" : "marker-end", `url(#${id}-${type})`);
        }
        scene.append(line);
      }
    }
  }

  function neighborLane(label, edges, direction, onSelect, repaint) {
    const pageSize = 3;
    const section = element("div", "rm-lane");
    const heading = element("div", "rm-lane-head");
    heading.append(element("span", "rm-lane-title", label), element("span", "rm-count", edges.length));
    const cards = element("div", "rm-neighbors");
    section.append(heading, cards);
    let page = 0;

    function renderCards() {
      const shown = edges.slice(page * pageSize, (page + 1) * pageSize).map(({row, type}) => {
        const card = button("rm-neighbor");
        card.dataset.rmType = type;
        card.dataset.rmTarget = row.key;
        accent(card, row.volume);
        card.style.setProperty("--rm-edge", types[type].color);
        const key = element("span", "rm-neighbor-key");
        key.append(element("span", "rm-neighbor-id", row.key), element("span", "rm-edge-name", types[type].label));
        card.append(key, element("span", "rm-neighbor-title", row.title));
        card.addEventListener("click", () => onSelect(row.key));
        return card;
      });
      cards.replaceChildren(...shown);
      repaint();
    }

    if (edges.length > pageSize) {
      const pageCount = Math.ceil(edges.length / pageSize);
      const pager = element("div", "rm-pager");
      const previous = button("rm-page-button");
      previous.textContent = "Back";
      previous.setAttribute("aria-label", `Previous connections in ${label}`);
      const next = button("rm-page-button");
      next.textContent = "Next";
      next.setAttribute("aria-label", `Next connections in ${label}`);
      const info = element("span", "rm-count");
      info.setAttribute("aria-live", "polite");
      function updatePager() {
        previous.disabled = page === 0;
        next.disabled = page === pageCount - 1;
        info.textContent = `${page + 1} / ${pageCount}`;
      }
      function changePage(by, control, fallback) {
        page += by;
        renderCards();
        updatePager();
        window.scheduleView.refreshMarks();
        if (control.disabled) fallback.focus();
      }
      previous.addEventListener("click", () => changePage(-1, previous, next));
      next.addEventListener("click", () => changePage(1, next, previous));
      updatePager();
      pager.append(previous, info, next);
      section.append(pager);
    }
    renderCards();
    return {section, cards, direction};
  }

  function focus(root, row, byId, relations, volumes, onSelect) {
    const groups = [
      {name: "Points to this innovation", direction: "incoming", edges: []},
      {name: "Points from this innovation", direction: "outgoing", edges: []},
      {name: "Alternatives and tradeoffs", direction: "undirected", edges: []},
      {name: "Component scope", direction: "scope", edges: []}
    ];
    const kinds = new Set();
    for (const relation of relations) {
      const {from, to, type} = relation;
      if (from !== row.key && to !== row.key) continue;
      let direction = to === row.key ? 0 : 1;
      if (!types[type].directed) direction = type === "scope" ? 3 : 2;
      groups[direction].edges.push({type, row: byId.get(from === row.key ? to : from)});
      kinds.add(type);
    }

    const stage = element("div", "rm-surface rm-focused");
    const scene = sceneSvg();
    const hub = element("div", "rm-hub");
    hub.tabIndex = -1;
    hub.dataset.rmFocused = row.key;
    hub.append(element("span", "rm-id", `${row.key} · ${volumes[row.volume]}`), element("strong", "rm-hub-title", row.title));
    stage.append(scene, hub);
    root.append(element("p", "rm-intro", "Arrows show the direction of prerequisites and influences. Select a connected innovation to explore its own links."), stage);
    if (!kinds.size) {
      stage.append(element("p", "rm-empty", "No direct connections match this relationship type."));
      return null;
    }

    const lanesContainer = element("div", "rm-lanes");
    const lanes = [];
    const markerId = `rm-arrow-${++markerSequence}`;
    let frame;
    function repaint() {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => focusLines(scene, stage, hub, lanes, markerId));
    }
    for (const group of groups) {
      if (!group.edges.length) continue;
      group.edges.sort((a, b) => a.type.localeCompare(b.type) || a.row.key.localeCompare(b.row.key));
      const lane = neighborLane(group.name, group.edges, group.direction, onSelect, repaint);
      lanes.push(lane);
      lanesContainer.append(lane.section);
    }
    stage.append(lanesContainer);
    root.append(legend(kinds, true));
    const observer = new ResizeObserver(repaint);
    observer.observe(stage);
    for (const lane of lanes) observer.observe(lane.section);
    repaint();
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }

  window.drawRelationshipMap = function ({host, records, relations, volumes, selected, kind, onSelect, onSector}) {
    if (!document.getElementById("relationship-map-styles")) {
      const style = element("style", "", styles);
      style.id = "relationship-map-styles";
      document.head.append(style);
    }
    const active = host.contains(document.activeElement) ? document.activeElement : null;
    const previous = instances.get(host);
    if (previous) previous();
    const byId = new Map(records.map(row => [row.key, row]));
    const prerequisites = records.flatMap(row => row.prerequisites.map(key => ({from: key, to: row.key, type: "prerequisite"})));
    const visible = [...prerequisites, ...relations].filter(edge => (
      edge.from !== edge.to && byId.has(edge.from) && byId.has(edge.to)
      && Object.hasOwn(types, edge.type) && (kind === "all" || kind === edge.type)
    ));
    const root = element("div", "rm-map");
    host.replaceChildren(root);
    const row = byId.get(selected);
    if (row) {
      instances.set(host, focus(root, row, byId, visible, volumes, onSelect));
      if (active) root.querySelector("[data-rm-focused]").focus({preventScroll: true});
    } else {
      instances.delete(host);
      overview(root, records, byId, visible, volumes, onSector);
      if (active) {
        const cards = [...root.querySelectorAll("[data-rm-sector]")];
        (cards.find(card => card.dataset.rmSector === active.dataset.rmSector) || cards[0])?.focus({preventScroll: true});
      }
    }
  };
}());
