import ts from 'typescript';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { groups } from '../src/studies/atelier/terms.ts';

const classes: Record<string, string> = {
  'lesson-section-title': 's',
  'lesson-subsection-title': 'h',
  'lesson-h4': 'h',
  'lesson-paragraph': 'p',
  'artwork-title': 'a',
};

// JSX text is indexed during the build. Do not ship lesson source, instantiate
// canvases or download every chapter just because a reader searches the book.
function content(node: ts.Node): string {
  if (ts.isJsxText(node)) return node.text.replace(/\s*\n\s*/g, '');
  if (ts.isJsxElement(node) || ts.isJsxFragment(node)) return node.children.map(content).join('');
  if (ts.isJsxExpression(node) && node.expression && ts.isStringLiteral(node.expression))
    return node.expression.text;
  return '';
}

export function buildIndex(root: string, watch?: (file: string) => void) {
  const list: { slug: string; part: string; text: string }[] = [];
  function read(path: string) {
    const file = join(root, 'src', path);
    watch?.(file);
    return readFileSync(file, 'utf8');
  }
  for (const [, slug, name] of read('App.tsx').matchAll(
    /'([a-z-]+)': lazy\(\(\) => import\('\.\/components\/(\w+Lesson)'/g
  )) {
    const path = 'components/' + name + '.tsx';
    const doc = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, false, ts.ScriptKind.TSX);
    const counts: Record<string, number> = {};
    const walk = (node: ts.Node) => {
      if (ts.isJsxElement(node)) {
        const cls = node.openingElement.attributes.properties.find(
          (attr) => ts.isJsxAttribute(attr) && attr.name.getText(doc) === 'className'
        );
        if (cls && ts.isJsxAttribute(cls) && cls.initializer && ts.isStringLiteral(cls.initializer)) {
          const prefix = classes[cls.initializer.text];
          if (prefix) {
            counts[prefix] = (counts[prefix] ?? 0) + 1;
            const text = content(node)
              .trim()
              .replaceAll('&amp;', '&')
              .replaceAll('&quot;', '"')
              .replaceAll('&#39;', "'");
            if (text) list.push({ slug, part: prefix + counts[prefix], text });
          }
        }
      }
      ts.forEachChild(node, walk);
    };
    walk(doc);
  }
  groups
    .flatMap((g) => g.terms)
    .forEach(([zh, en, note], i) => {
      list.push({ slug: 'glossary', part: 't' + (i + 1), text: zh + ' · ' + en + '  ' + note });
    });
  return list;
}
