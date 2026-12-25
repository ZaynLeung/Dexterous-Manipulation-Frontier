/* global d3, KNOWLEDGE_GRAPH */
'use strict';

const { groups, types, nodes, edges } = KNOWLEDGE_GRAPH;
const byId = list => new Map(list.map(item => [item.id, item]));
const groupById = byId(groups), typeById = byId(types), nodeById = byId(nodes);
const $ = id => document.getElementById(id);
const svg = d3.select('#graph');
const view = svg.append('g');
const edgeLayer = view.append('g'), labelLayer = view.append('g'), nodeLayer = view.append('g');
const radius = 12;
const repository = 'https://github.com/ZaynLeung/Dexterous-Manipulation-Frontier/blob/main/';
let visibleNodes = [], visibleEdges = [], selected = null, hovered = null;
let drawnNodes, drawnEdges, drawnLabels;
let autoFit = true;
let simulation;

const zoom = d3.zoom().scaleExtent([0.08, 4]).on('zoom', event => {
  if (event.sourceEvent) autoFit = false;
  view.attr('transform', event.transform);
});
svg.call(zoom).on('dblclick.zoom', null).on('dblclick', event => {
  if (event.target === svg.node()) fit();
}).on('click', event => {
  if (event.target === svg.node()) select(null);
});

const defs = svg.append('defs');
defs.selectAll('marker').data(types).join('marker')
  .attr('id', t => `arrow-${t.id}`).attr('viewBox', '0 0 10 10').attr('refX', 9)
  .attr('refY', 5).attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto')
  .append('path').attr('d', 'M 0 0 L 10 5 L 0 10 z').attr('fill', t => t.color);

function make(tag, text, parent) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (parent) parent.append(el);
  return el;
}
function makeButton(text, parent, action) {
  const el = make('button', text, parent);
  el.type = 'button';
  el.addEventListener('click', action);
  return el;
}
function populate(selectId, legendId, list) {
  for (const item of list) {
    make('option', item.label, $(selectId)).value = item.id;
    const li = make('li', null, $(legendId));
    make('span', null, li).className = 'dot';
    li.firstChild.style.background = item.color;
    li.append(item.description ? `${item.label}：${item.description}` : item.label);
  }
}
populate('groups', 'legend-groups', groups);
populate('types', 'legend-types', types);

function fit() {
  if (!visibleNodes.length) return;
  autoFit = true;
  const { width, height } = svg.node().getBoundingClientRect();
  const bounds = nodeLayer.node().getBBox();
  if (!width || !height) return;
  const k = Math.min(1.5, (width * .9) / Math.max(bounds.width, 40),
    (height * .9) / Math.max(bounds.height, 40));
  svg.call(zoom.transform, d3.zoomIdentity.translate(width / 2, height / 2)
    .scale(k).translate(-bounds.x - bounds.width / 2, -bounds.y - bounds.height / 2));
}
function center(node) {
  const { width, height } = svg.node().getBoundingClientRect();
  const k = Math.max(.95, d3.zoomTransform(svg.node()).k);
  autoFit = false;
  svg.call(zoom.transform, d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-node.x, -node.y));
}
function labelWidth(node) {
  return Array.from(node.label).reduce((w, c) => w + (/[\u0020-\u007e]/.test(c) ? 8 : 14), 0);
}
function edgeGeometry(edge) {
  const { source: s, target: t, bend } = edge;
  const dx = t.x - s.x, dy = t.y - s.y, length = Math.hypot(dx, dy) || 1;
  const nX = -dy / length, nY = dx / length;
  const cx = (s.x + t.x) / 2 + nX * bend;
  const cy = (s.y + t.y) / 2 + nY * bend;
  const inward = (node, inset) => {
    const vx = cx - node.x, vy = cy - node.y, d = Math.hypot(vx, vy) || 1;
    return [node.x + inset * vx / d, node.y + inset * vy / d];
  };
  const [sx, sy] = inward(s, radius + 2), [tx, ty] = inward(t, radius + 4);
  return { path: `M ${sx},${sy} Q ${cx},${cy} ${tx},${ty}`,
    x: (sx + 2 * cx + tx) / 4, y: (sy + 2 * cy + ty) / 4 - 6 };
}
function tick() {
  for (const edge of visibleEdges) edge.geometry = edgeGeometry(edge);
  drawnEdges.selectAll('path').attr('d', edge => edge.geometry.path);
  drawnLabels.attr('x', edge => edge.geometry.x).attr('y', edge => edge.geometry.y);
  drawnNodes.attr('transform', node => `translate(${node.x},${node.y})`);
}
function renderGraph() {
  simulation?.stop();
  hovered = null;
  const group = $('groups').value, type = $('types').value;
  // Group filters show that group's own nodes and internal relations; choose All for cross-group routes.
  const candidates = nodes.filter(node => !group || node.group === group);
  const ids = new Set(candidates.map(node => node.id));
  visibleEdges = edges.filter(e => (!type || e.type === type) && ids.has(e.source) && ids.has(e.target))
    .map(e => ({ ...e }));
  const connected = new Set(visibleEdges.flatMap(e => [e.source, e.target]));
  visibleNodes = candidates.filter(n => !type || connected.has(n.id)).map(n => ({ ...n }));
  const centerFor = new Map(groups.map((g, i) => {
    const a = i * Math.PI * 2 / groups.length - Math.PI * .75;
    return [g.id, group ? [0, 0] : [Math.cos(a) * 225, Math.sin(a) * 225]];
  }));
  const pairs = d3.group(visibleEdges, e => [e.source, e.target].sort().join(':'));
  for (const pair of pairs.values()) pair.forEach((e, i) => {
    e.bend = (i - (pair.length - 1) / 2) * 34 * (e.source < e.target ? 1 : -1);
  });
  selected = null;
  $('empty').hidden = Boolean(visibleNodes.length);
  $('counts').textContent = `${visibleNodes.length} 项技术 · ${visibleEdges.length} 条关系`;

  edgeLayer.selectAll('*').remove();
  labelLayer.selectAll('*').remove();
  nodeLayer.selectAll('*').remove();
  drawnEdges = edgeLayer.selectAll('g').data(visibleEdges).join('g').attr('class', 'edge');
  drawnEdges.append('path').attr('class', 'edge-line').attr('stroke', e => typeById.get(e.type).color)
    .attr('marker-end', e => `url(#arrow-${e.type})`);
  drawnEdges.append('path').attr('class', 'edge-hit').on('click', (_, e) => select({ edge: e }));
  drawnEdges.append('title').text(e => `${nodeById.get(e.source).label} → ${nodeById.get(e.target).label} · ${typeById.get(e.type).label}`);
  drawnLabels = labelLayer.selectAll('text').data(visibleEdges).join('text').attr('class', 'edge-label')
    .text(e => typeById.get(e.type).label);
  drawnNodes = nodeLayer.selectAll('g').data(visibleNodes).join('g').attr('class', 'node')
    .on('click', (_, node) => select({ node }))
    .on('mouseenter', (_, node) => { hovered = node; paint(); })
    .on('mouseleave', () => { hovered = null; paint(); });
  drawnNodes.append('circle').attr('r', radius).attr('stroke', n => groupById.get(n.group).color);
  drawnNodes.append('text').attr('y', radius + 16).text(n => n.label);
  drawnNodes.append('title').text(n => n.label);

  simulation = d3.forceSimulation(visibleNodes)
    .force('link', d3.forceLink(visibleEdges).id(n => n.id).distance(e => e.source.group === e.target.group ? 92 : 200).strength(.22))
    .force('charge', d3.forceManyBody().strength(-235))
    .force('collide', d3.forceCollide(n => Math.max(28, labelWidth(n) * .32 + 8)).iterations(3))
    .force('x', d3.forceX(n => centerFor.get(n.group)[0]).strength(.13))
    .force('y', d3.forceY(n => centerFor.get(n.group)[1]).strength(.13));
  // Make the first frame useful rather than waiting for the simulation to settle.
  simulation.stop().tick(240);
  tick();
  fit();
  drawnNodes.call(d3.drag()
    .on('start', (e, n) => {
      autoFit = false;
      if (!e.active) simulation.alphaTarget(.22).restart();
      n.fx = n.x; n.fy = n.y;
    })
    .on('drag', (e, n) => { n.fx = e.x; n.fy = e.y; })
    .on('end', (e, n) => {
      if (!e.active) simulation.alphaTarget(0);
      n.fx = null; n.fy = null;
    }));
  simulation.on('tick', tick);
  renderDetail();
  renderResults();
  paint();
}

function paint() {
  const focus = hovered ?? selected?.node;
  const edge = hovered ? null : selected?.edge;
  const incident = new Set(edge ? [edge] : focus ? visibleEdges.filter(e => e.source === focus || e.target === focus) : []);
  const neighbors = new Set([...incident].flatMap(e => [e.source, e.target]));
  if (focus) neighbors.add(focus);
  drawnNodes.classed('dim', n => !!(focus || edge) && !neighbors.has(n))
    .classed('active', n => n === focus || n === edge?.source || n === edge?.target);
  drawnEdges.classed('active', e => incident.has(e)).classed('dim', e => !!(focus || edge) && !incident.has(e));
  drawnLabels.attr('display', e => $('labels').checked || incident.has(e) ? null : 'none')
    .classed('dim', e => !!(focus || edge) && !incident.has(e));
}
function select(value) {
  selected = value;
  renderDetail();
  updatePressedResults();
  paint();
}
function renderResults() {
  const search = $('search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = visibleNodes.filter(n => search.every(s => `${n.label} ${n.id} ${n.description}`.toLowerCase().includes(s)));
  const results = $('results');
  results.replaceChildren();
  if (!hits.length) make('li', '当前筛选下没有匹配的技术。', results).className = 'muted';
  for (const node of hits) {
    const li = make('li', null, results);
    const button = makeButton(node.label, li, () => { select({ node }); center(node); });
    button.dataset.node = node.id;
  }
  updatePressedResults();
}
function updatePressedResults() {
  for (const button of $('results').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.node === selected?.node?.id));
  }
}
function renderDetail() {
  const detail = $('detail');
  detail.replaceChildren();
  if (selected?.node) {
    const { node } = selected;
    make('h2', node.label, detail);
    make('p', groupById.get(node.group).label, detail).className = 'muted tag';
    make('p', node.description, detail);
    make('a', '查看对应主题文档 ↗', detail).href = repository + node.section;
    const ul = make('ul', null, detail);
    ul.id = 'relations';
    ul.setAttribute('aria-label', '节点关系');
    for (const edge of visibleEdges.filter(e => e.source === node || e.target === node)) {
      const outgoing = edge.source === node;
      const label = typeById.get(edge.type).label;
      const other = outgoing ? edge.target : edge.source;
      makeButton(`${outgoing ? '→' : '←'} ${other.label} · ${label}`, make('li', null, ul), () => select({ edge }));
    }
  } else if (selected?.edge) {
    const { edge } = selected;
    const type = typeById.get(edge.type);
    make('h2', type.label, detail);
    make('p', `${edge.source.label} → ${edge.target.label}`, detail).className = 'muted';
    make('p', edge.note, detail);
    const actions = make('div', null, detail);
    actions.className = 'actions';
    for (const node of [edge.source, edge.target]) {
      makeButton(node.label, actions, () => { select({ node }); center(node); });
    }
  } else {
    make('h2', '探索一条技术路线', detail);
    make('p', '从图中或技术列表选择节点，再沿相邻关系追踪技术分支。切换到全部技术组可查看跨组关系。', detail);
  }
}

$('groups').addEventListener('change', renderGraph);
$('types').addEventListener('change', renderGraph);
$('labels').addEventListener('change', paint);
$('search').addEventListener('input', renderResults);
$('search').addEventListener('keydown', e => {
  if (e.key === 'Enter') $('results').querySelector('button')?.click();
});
$('zoom-in').addEventListener('click', () => { autoFit = false; svg.call(zoom.scaleBy, 1.3); });
$('zoom-out').addEventListener('click', () => { autoFit = false; svg.call(zoom.scaleBy, 1 / 1.3); });
$('fit').addEventListener('click', fit);
renderGraph();
new ResizeObserver(() => { if (autoFit) fit(); }).observe($('stage'));
