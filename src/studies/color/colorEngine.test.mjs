import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  COLOR_RELATIONSHIPS, hslToRgb, mixColors, rgbToHsl, screenHue, wheelAngle, wheelHueName,
} from '../../lib/colorEngine.ts';

test('clockwise angle origin is the center of red, whatever the display scale', () => {
  for (const radius of [1, 60, 112.5]) {
    for (let angle = 0; angle < 360; angle++) {
      const a = angle * Math.PI / 180;
      assert.equal(wheelAngle(Math.sin(a) * radius, -Math.cos(a) * radius), angle);
    }
  }
});

test('complements and primary triads agree with the selected wheel', () => {
  const [complement, , triad, split] = COLOR_RELATIONSHIPS;
  const labels = (relation, mode, h = 0) => relation.getHues(h).map(a => wheelHueName(a, mode));
  assert.deepEqual(labels(complement, 'ryb'), ['红', '绿']);
  assert.deepEqual(labels(complement, 'hsl'), ['红', '青']);
  assert.deepEqual(labels(triad, 'ryb'), ['红', '黄', '蓝']);
  assert.deepEqual(labels(triad, 'hsl'), ['红', '绿', '蓝']);
  assert.deepEqual(labels(split, 'ryb', 240), ['蓝', '红橙', '黄橙']);
  assert.deepEqual(triad.getHues(0).map(a => screenHue(a, 'ryb')), [0, 60, 240]);
  assert.equal(screenHue(180, 'ryb'), 120);
  assert.equal(screenHue(180, 'hsl'), 180);
  assert.equal(screenHue(-120, 'hsl'), 240);
});

test('every swatch set includes the base first without duplicates across the red seam', () => {
  for (const relation of COLOR_RELATIONSHIPS) {
    for (const angle of [0, 10, 180, 355, 359]) {
      const hues = relation.getHues(angle);
      assert.equal(hues[0], angle);
      assert.equal(new Set(hues).size, hues.length);
      assert.ok(hues.every(h => h >= 0 && h < 360));
    }
  }
});

test('screen mixing preserves endpoints, identical colors and neutral midpoint', () => {
  const a = { h: 5, s: 85, l: 48 };
  const b = { h: 48, s: 90, l: 55 };
  assert.deepEqual(mixColors(a, b, 0), a);
  assert.deepEqual(mixColors(a, b, 1), b);
  assert.deepEqual(mixColors(a, a, 0.55), a);
  assert.deepEqual(mixColors({ h: 60, s: 100, l: 50 }, { h: 240, s: 100, l: 50 }),
    { h: 0, s: 0, l: 50 });
});

test('8-bit sRGB samples round-trip through HSL', () => {
  for (const [r, g, b] of [[0, 0, 0], [255, 255, 255], [126, 199, 250], [99, 26, 219], [255, 0, 2]]) {
    const { h, s, l } = rgbToHsl(r, g, b);
    assert.deepEqual(hslToRgb(h, s, l), { r, g, b });
  }
});
