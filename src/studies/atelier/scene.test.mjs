import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageId, readScene, rememberScene } from './scene.ts';
import { loadSketch, storeSketch, visible } from './sketch.ts';

test('returning to a lamp or camera position restores only its own drawing', (t) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else delete globalThis.localStorage;
  });
  const data = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      setItem: (k, v) => data.set(k, v),
      getItem: (k) => data.get(k),
    },
  });
  const bounds = [[-180, 180], [10, 90]];
  const light = [-45, 35];
  const line = { tool: '铅笔', size: 3, points: [[10, 40, 0.5]] };
  storeSketch(pageId('lamp', light), [line]);
  rememberScene('lamp', light);
  assert.deepEqual(visible(loadSketch(pageId('lamp', [45, 35]))), []);
  assert.equal(readScene('camera', bounds), undefined);
  assert.deepEqual(visible(loadSketch(pageId('lamp', readScene('lamp', bounds)))), [line]);
  for (const scene of [[181, 35], [45, null], [45], [45, 35, 0], ['45', 35]]) {
    rememberScene('lamp', scene);
    assert.equal(readScene('lamp', bounds), undefined);
  }
  assert.equal(pageId('still'), 'still');
});
