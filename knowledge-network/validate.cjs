'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(file, 'utf8');
const graph = vm.runInNewContext(`${read(path.join(__dirname, 'graph-data.js'))}\nKNOWLEDGE_GRAPH;`);
const slug = text => text.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const text = (value, label) => assert(typeof value === 'string' && value.trim(), `${label} is missing`);

function mapById(list, label, fields) {
  assert(Array.isArray(list) && list.length, `${label} must be a non-empty array`);
  const map = new Map();
  for (const record of list) {
    assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.id), `Invalid ${label} ID: ${record.id}`);
    assert(!map.has(record.id), `Duplicate ${label} ID: ${record.id}`);
    for (const key of fields) text(record[key], `${record.id}.${key}`);
    if (fields.includes('color')) assert(/^#[0-9a-f]{6}$/i.test(record.color), `Invalid color: ${record.id}`);
    map.set(record.id, record);
  }
  return map;
}
const groups = mapById(graph.groups, 'group', ['label', 'color']);
const types = mapById(graph.types, 'relation type', ['label', 'description', 'color']);
const nodes = mapById(graph.nodes, 'node', ['label', 'description', 'section', 'group']);

const markdown = new Map();
function page(file) {
  if (!markdown.has(file)) {
    const content = read(file);
    const anchors = new Set([...content.matchAll(/(?:<a |<h[1-6] )id="([^"]+)"/g)].map(m => m[1]));
    for (const m of content.matchAll(/^#{1,6} (.+)$/gm)) anchors.add(slug(m[1]));
    markdown.set(file, { content, anchors });
  }
  return markdown.get(file);
}
const covered = new Set();
for (const node of nodes.values()) {
  assert(groups.has(node.group), `Unknown group for ${node.id}: ${node.group}`);
  assert(/^docs\/[a-z-]+\/[a-z-]+\.md(?:#[a-z0-9_-]+)?$/.test(node.section), `Invalid topic path: ${node.section}`);
  const [relative, anchor] = node.section.split('#');
  assert(relative.startsWith(`docs/${node.group}/`), `Topic and group mismatch: ${node.id}`);
  const file = path.join(root, relative);
  assert(!anchor || page(file).anchors.has(anchor), `Missing topic anchor: ${node.section}`);
  assert(fs.statSync(file).isFile(), `Missing topic file: ${relative}`);
  if (anchor) {
    const heading = page(file).content.match(/^## (.+)$/gm)?.find(line => slug(line.slice(3)) === anchor);
    covered.add(`${relative}#${heading ? slug(heading.slice(3)) : anchor}`);
  }
}
const links = new Set(), adjacency = new Map([...nodes.keys()].map(id => [id, new Set()]));
assert(Array.isArray(graph.edges) && graph.edges.length, 'No relationships');
for (const { source, target, type, note } of graph.edges) {
  const key = `${source} → ${target} (${type})`;
  assert(nodes.has(source) && nodes.has(target) && source !== target, `Invalid endpoints: ${key}`);
  assert(types.has(type), `Unknown relation type: ${key}`);
  assert(!links.has(key), `Duplicate edge: ${key}`);
  text(note, key);
  links.add(key);
  adjacency.get(source).add(target);
  adjacency.get(target).add(source);
}
const queue = [[...nodes.keys()][0]], reachable = new Set(queue);
for (const id of queue) for (const neighbor of adjacency.get(id)) {
  if (!reachable.has(neighbor)) { reachable.add(neighbor); queue.push(neighbor); }
}
assert.equal(reachable.size, nodes.size, `Unreachable nodes: ${[...nodes.keys()].filter(id => !reachable.has(id)).join(', ')}`);

function checkLinks(file) {
  const { content } = page(file);
  const urls = [...content.matchAll(/\]\(([^\s)]+)\)|\b(?:href|src)="([^"]+)"/g)];
  for (const m of urls) {
    const url = m[1] ?? m[2];
    if (/^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) continue;
    const [relative, anchor] = url.split('#');
    const target = relative ? path.resolve(path.dirname(file), decodeURIComponent(relative)) : file;
    assert(fs.existsSync(target), `Broken link in ${path.relative(root, file)}: ${url}`);
    if (anchor && target.endsWith('.md')) assert(page(target).anchors.has(anchor), `Broken anchor in ${path.relative(root, file)}: ${url}`);
  }
}
for (const group of groups.keys()) {
  const dir = path.join(root, 'docs', group);
  for (const name of fs.readdirSync(dir).filter(name => name.endsWith('.md'))) {
    const file = path.join(dir, name);
    checkLinks(file);
    if (name === 'README.md') continue;
    for (const m of page(file).content.matchAll(/^## (.+)$/gm)) {
      const section = `docs/${group}/${name}#${slug(m[1])}`;
      assert(covered.has(section), `Technical subsection missing a graph node: ${section}`);
    }
  }
}
for (const relative of ['README.md', 'docs/surveys.md', 'knowledge-network/README.md', 'knowledge-network/index.html']) {
  checkLinks(path.join(root, relative));
}
console.log(`Validated ${nodes.size} nodes, ${links.size} typed edges, ${covered.size} linked sections, and local navigation.`);
