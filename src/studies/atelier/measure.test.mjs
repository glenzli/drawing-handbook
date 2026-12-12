import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultFit, fitScale, movePin, rimTop, toneBand, valueStudy, reviewSteps } from './measure.ts';
import { width, height } from './sheet.ts';
import { motif, stillLife, stillLifeModel } from './stillLife.ts';

test('each check returns to the relevant stage of the original drawing', () => {
  const names = stillLife().map((s) => s.name);
  assert.deepEqual(
    Object.values(reviewSteps).map((name) => names.indexOf(name)),
    [0, 1, 2]
  );
});

test('the measured heights, overlap and lighting agree with the still-life lesson', () => {
  const { objects, tones } = stillLifeModel();
  const at = (x, y) => Math.round(y) * width + Math.round(x);
  const { center, fruitTop, fruitFoot, fruitAxis, widest } = motif;
  assert.equal(objects[at(center, defaultFit.bottom)], 1);
  assert.equal(objects[at(center, defaultFit.bottom + 1)], 0);
  assert.equal(objects[at(fruitAxis(fruitTop), fruitTop)], 2);
  assert.equal(objects[at(fruitAxis(fruitFoot), fruitFoot)], 2);
  const ratio = (fruitFoot - fruitTop) / (defaultFit.bottom - rimTop);
  assert.ok(ratio > 0.5 && ratio < 0.55 && fruitFoot > defaultFit.bottom);
  for (const sign of [-1, 1]) assert.equal(objects[at(center + sign * widest[1], widest[0])], 1);
  assert.equal(objects[at(370, 340)], 1);
  assert.equal(objects[at(390, 340)], 2);
  assert.ok(tones[at(265, 255)] < tones[at(411, 255)]);
  assert.ok(tones[at(443, 300)] < tones[at(513, 300)]);
  assert.ok(tones[at(595, 360)] > tones[at(350, 440)]);
});

test('moving the mouth preserves size and lowering the foot scales both axes together', () => {
  const original = { ...defaultFit };
  const moved = movePin(defaultFit, 'mouth', -35, 18);
  assert.equal(moved.x, defaultFit.x - 35);
  assert.equal(moved.y, defaultFit.y + 18);
  assert.equal(fitScale(moved), 1);
  const half = movePin(moved, 'base', -40, -(moved.bottom - moved.y) / 2);
  assert.equal(half.x, moved.x);
  assert.equal(half.y, moved.y);
  assert.ok(Math.abs(fitScale(half) - 0.5) < 1e-10);
  assert.deepEqual(defaultFit, original);
  const placed = { x: 280, y: 100.00691198493374, bottom: 368.0127 };
  assert.deepEqual(movePin(movePin(placed, 'mouth', -10, 0), 'mouth', 10, 0), placed);
});

test('both adjustment handles stay reachable on the paper even for a low or small sketch', () => {
  let fit = movePin(defaultFit, 'mouth', 42, 192);
  assert.equal(fit.y, defaultFit.y + 192);
  for (const delta of [2000, -3000, 220, 50, -94, -500, 100]) {
    for (const pin of ['mouth', 'base']) {
      fit = movePin(fit, pin, delta, delta);
      assert.ok(0 < fit.x && fit.x < width && 0 < fit.y && fit.bottom < height);
      assert.ok(fit.bottom - fit.y >= 95 && fitScale(fit) > 0);
    }
  }
});

test('the value preview uses only three neutral tones on a separate surface', () => {
  const shades = Array.from({ length: 256 }, (_, i) => toneBand(i));
  assert.deepEqual([...new Set(shades)], [64, 154, 242]);
  assert.deepEqual(
    [...shades].sort((a, b) => a - b),
    shades
  );
  const pixels = new Uint8ClampedArray([80, 50, 33, 255, 168, 125, 134, 255, 236, 230, 218, 255]);
  const input = { width: 3, height: 1 };
  const calls = [];
  const ctx = {
    fillRect() {
      calls.push('paper');
    },
    drawImage(src) {
      assert.equal(src, input);
      calls.push('sketch');
    },
    getImageData() {
      return { data: pixels };
    },
    putImageData() {
      calls.push('preview');
    },
  };
  valueStudy({ getContext: () => ctx, width: 3, height: 1 }, input);
  assert.deepEqual(calls, ['paper', 'sketch', 'preview']);
  assert.deepEqual([...pixels], [64, 64, 64, 255, 154, 154, 154, 255, 242, 242, 242, 255]);
});
