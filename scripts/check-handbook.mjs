import { readFileSync, readdirSync, statSync } from 'node:fs';
import assert from 'node:assert/strict';
import { chapters, studies } from '../src/lib/reader.ts';
import { groups } from '../src/studies/atelier/terms.ts';

const read = path => readFileSync(path, 'utf8');
const sources = readdirSync('src', { recursive: true })
  .filter(file => /\.(tsx?|css)$/.test(file))
  .map(file => read('src/' + file)).join('\n');
const sections = new Map();
for (const [,slug,file] of read('src/App.tsx').matchAll(/'([a-z-]+)': lazy\(\(\) => import\('\.\/components\/(\w+Lesson)'/g)) {
  const lesson = read('src/components/' + file + '.tsx');
  const count = (lesson.match(/className="lesson-section-title"/g) || []).length;
  assert.ok(count && lesson.includes('<h1'), 'Missing chapter title or sections in ' + file);
  sections.set(slug, count);
}
assert.deepEqual([...sections.keys()], chapters.map(c => c.id));
chapters.forEach((chapter,i) => assert.equal(chapter.number, i+1));
assert.deepEqual(Object.keys(studies).sort(), [...sections.keys()].sort());
for (const [,slug,part] of sources.matchAll(/(?:href=|(?:href|link):\s*)["']#([a-z-]+)(?:\/(\w+))?["']/g)) {
  if (slug === 'catalog') continue;
  assert.ok(sections.has(slug), 'Unknown chapter ' + slug);
  if (part === 'study') assert.ok(studies[slug], 'Missing study in ' + slug);
  else if (part) assert.ok(/^s[1-9]\d*$/.test(part) && Number(part.slice(1)) <= sections.get(slug), slug + '/' + part);
}

const glossary = groups.flatMap(group => group.terms);
assert.ok(glossary.length >= 188);
assert.ok(glossary.every(row => row.length === 3 && row.every(value => value.trim())));
assert.ok(!/\uFFFD|绑画/.test(sources), 'Broken character in the manuscript');
const paths = new Set(Array.from(sources.matchAll(/['"]\/?(images\/[^'" \n]+\.(?:png|jpe?g|webp|svg))['"]/g), m => m[1]));
for (const path of paths) {
  assert.ok(statSync('public/' + path).size, path);
  if (path.endsWith('.svg')) assert.ok(/<svg\b/.test(read('public/' + path)), 'Invalid SVG ' + path);
}
const folder = 'public/images/studies/';
const records = read(folder + 'SOURCES.md');
const plates = readdirSync(folder).filter(f => f.endsWith('.webp'));
for (const file of plates) {
  assert.ok(records.includes('](./' + file + ')'), 'Missing source for ' + file);
  assert.ok(sources.includes(file) || sources.includes("'" + file.split('.')[0] + "'"), 'Unused plate ' + file);
}
console.log(chapters.length, 'chapters,', Object.keys(studies).length, 'study links,', glossary.length, 'terms,', plates.length, 'documented plates');
