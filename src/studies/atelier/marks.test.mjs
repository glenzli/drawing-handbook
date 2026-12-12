import { stillLife } from './stillLife.ts';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { bamboo, lineStudy } from './brush.ts';
import { graphite, stroke } from './marks.ts';

// Record the path, ink and pressure of every stroke without requiring a DOM.
function render(stages, fraction) {
  const digest = createHash('sha256');
  let count = 0;
  function point(x, y) {
    assert.ok(Number.isFinite(x) && Number.isFinite(y));
    digest.update([x, y].join(','));
  }
  const pen = {
    beginPath() {},
    moveTo: point,
    lineTo: point,
    stroke() {
      assert.ok(this.lineWidth > 0 && this.globalAlpha > 0 && this.globalAlpha <= 1);
      digest.update([this.globalAlpha, this.lineWidth, this.strokeStyle].join(','));
      count++;
    },
  };
  for (const stage of stages) {
    assert.ok(stage.guide && stage.marks.length);
    for (const draw of stage.marks) draw(pen, fraction);
  }
  return count ? digest.digest('hex') : null;
}

for (const [make, steps] of [
  [lineStudy, 4],
  [graphite, 5],
  [bamboo, 6],
  [stillLife, 6],
]) {
  test(make.name + ' starts blank, draws partial strokes and replays deterministically', () => {
    const layers = make();
    assert.equal(layers.length, steps);
    assert.equal(render(layers, 0), null);
    const finished = render(layers, 1);
    assert.ok(finished);
    assert.notEqual(render(layers, 0.5), finished);
    assert.equal(render(make(), 1), finished);
    assert.equal(new Set(layers.map((layer) => render([layer], 1))).size, steps);
  });
}

test('a fractional stroke ends on the current segment', () => {
  const path = [];
  const mark = stroke(
    [
      [0, 0],
      [1, 1],
      [3, 1],
    ],
    1,
    1
  );
  mark(
    {
      beginPath() {},
      moveTo() {},
      lineTo(x, y) {
        path.push([x, y]);
      },
      stroke() {},
    },
    0.75
  );
  assert.deepEqual(path, [
    [1, 1],
    [2, 1],
  ]);
});
