import assert from 'node:assert/strict';
import { test } from 'node:test';
import { drawLine, hasUnsavedSketch, loadSketch, move, sample, storeSketch, visible } from './sketch.ts';

const empty = { done: [], redo: [] };
const line = {
  tool: '红粉笔',
  size: 3,
  points: [
    [4, 2, 0],
    [10, 8, 0.6],
  ],
};
const ink = {
  tool: '毛笔',
  size: 14,
  points: [
    [0, 0, 0],
    [6, 7, 0],
    [12, 10, 0],
  ],
};

test('clearing is reversible, and a new line drops the abandoned redo branch', () => {
  const pair = move(move(empty, line), ink);
  const cleared = move(pair, 'clear');
  assert.deepEqual(visible(cleared), []);
  assert.deepEqual(visible(move(cleared, 'undo')), [line, ink]);
  assert.deepEqual(visible(move(move(cleared, 'undo'), 'redo')), []);
  const changed = move(move(pair, 'undo'), line);
  assert.equal(move(changed, 'redo'), changed);
  assert.deepEqual(visible(changed), [line, line]);
  assert.deepEqual(visible(pair), [line, ink]);
});

test('drawing survives a storage denial and resumes saving once space is available', (t) => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  });
  const data = new Map();
  const storage = {
    setItem() {
      throw new Error('quota');
    },
    getItem: (key) => data.get(key),
    removeItem: (key) => data.delete(key),
  };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
  assert.equal(storeSketch('still', [line]), false);
  storeSketch('bamboo', [ink]);
  assert.ok(hasUnsavedSketch('still'));
  assert.deepEqual(visible(loadSketch('still')), [line]);
  assert.deepEqual(visible(loadSketch('bamboo')), [ink]);
  storage.setItem = (key, value) => data.set(key, value);
  assert.ok(storeSketch('still', [line, ink]));
  assert.ok(!hasUnsavedSketch('still'));
  assert.deepEqual(visible(loadSketch('still')), [line, ink]);
  data.clear();
  assert.deepEqual(visible(loadSketch('still')), []);
  assert.ok(storeSketch('bamboo', []));
  assert.deepEqual(visible(loadSketch('bamboo')), []);
});

test('variable pen pressure, brush lift and eraser produce distinct paths', () => {
  assert.deepEqual(sample(1.21, 4.42, 0.813, true), [1.2, 4.4, 0.81]);
  assert.deepEqual(sample(1, 2, 0.5, false), [1, 2, 0]);
  const radii = [];
  const ctx = {
    save() {},
    restore() {},
    moveTo() {},
    lineTo() {},
    arc(x, y, r) {
      radii.push(r);
    },
    closePath() {},
    beginPath() {},
    setTransform() {},
    fill() {},
  };
  drawLine(ctx, ink);
  assert.ok(radii[0] < radii[1] && radii[2] < radii[1]);
  drawLine(ctx, { ...ink, tool: '橡皮' });
  assert.equal(ctx.globalCompositeOperation, 'destination-out');
  assert.equal(radii[3], radii[4]);
});
