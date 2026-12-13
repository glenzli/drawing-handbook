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

test('the leaf is placed, outlined and turned toward the light before the final veins', () => {
  const stages = stillLife();
  // This strip across the middle of the leaf is clear of the pear and pot.
  const strokes = stages.map(({ marks }) => {
    const points = [];
    const point = (x, y) => {
      if (x > 530 && x < 590 && y < 226) points.push(y);
    };
    for (const draw of marks) draw({ beginPath() {}, moveTo: point, lineTo: point, stroke() {} }, 1);
    return points;
  });
  assert.ok(strokes.every((layer) => layer.length));
  const span = (layer) => Math.max(...layer) - Math.min(...layer);
  assert.ok(span(strokes[1]) > span(strokes[0]) + 25);
  assert.ok(Math.min(...strokes[3]) < Math.min(...strokes[2]) - 10);
  assert.ok(strokes[5].length < strokes[3].length);
});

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
