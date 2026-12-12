import { pencilSeed } from './marks.ts';
import { width, height } from './sheet.ts';
import { motif, stillLifeModel, vein } from './stillLife.ts';

// The student sees a simple studio setup, free of the construction lines and
// hatching of the worked example. Use the same light and occlusion as the lesson.
function renderSubject() {
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext('2d')!;
  const { objects, tones, pearSkin } = stillLifeModel();
  const image = ctx.createImageData(width, height);
  const noise = pencilSeed(415);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      const object = objects[i];
      let shade = tones[i];
      // Smooth the half-pixel profile sampling without washing out the silhouette.
      if (shade || object) {
        let sum = 0,
          n = 0;
        for (let dy = -2; dy <= 2; dy++)
          for (let dx = -2; dx <= 2; dx++) {
            const k = i + dy * width + dx;
            if (objects[k] === object) {
              sum += object === 2 ? pearSkin[k] / 255 : tones[k];
              n++;
            }
          }
        shade = sum / n;
      }
      let r, g, b;
      if (object === 1) {
        // Warm stoneware. Keep the small reflected light on the shadow side.
        const d = Math.min(1, shade * 1.18);
        r = 249 - 164 * d;
        g = 232 - 171 * d;
        b = 205 - 157 * d;
      } else if (object === 2) {
        const d = Math.min(1, shade * 1.21);
        const shine = Math.exp(-((x - 426) ** 2 / 40 + (y - 298) ** 2 / 80));
        const spots = noise() < 0.055 ? noise() * 32 : 0;
        r = 247 - 149 * d - spots;
        g = 201 - 149 * d - spots + 31 * shine;
        b = 94 - 73 * d - spots + 95 * shine;
      } else if (y >= 305) {
        const line = (14 * (y - 305)) / 175 - (16 * x) / width;
        const fade = Math.max(0, Math.min(1, (x - 37) / 110, (784 - x) / 80, (455 - y) / 25));
        const d = shade ** 0.82 * fade;
        r = 218 + line - 159 * d;
        g = 201 + line - 157 * d;
        b = 172 + line - 145 * d;
      } else {
        const glow = 16 * Math.sin((2.8 * x) / width + 1) + (19 * y) / 305;
        r = 145 + glow;
        g = 146 + glow;
        b = 132 + glow;
      }
      const grain = (noise() + noise() - 1) * (object ? 8 : 4);
      image.data[4 * i] = r + grain;
      image.data[4 * i + 1] = g + grain;
      image.data[4 * i + 2] = b + grain;
      image.data[4 * i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const [mouthY, mouthR] = motif.mouth;
  const cx = motif.center;
  const rim = ctx.createLinearGradient(cx - mouthR, mouthY, cx + mouthR, mouthY);
  rim.addColorStop(0, '#fff5d7');
  rim.addColorStop(1, '#b59176');
  const inside = ctx.createLinearGradient(cx - 35, mouthY, cx + 35, mouthY);
  inside.addColorStop(0, '#3d2c24');
  inside.addColorStop(1, '#876249');
  for (const radius of [mouthR, 39]) {
    ctx.fillStyle = radius === mouthR ? rim : inside;
    ctx.beginPath();
    ctx.ellipse(cx, mouthY, radius, radius * motif.tilt, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#58412a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(477, 235);
  ctx.quadraticCurveTo(494, 204, 499, 184);
  ctx.stroke();
  for (const side of [-1, 1]) {
    const green = ctx.createLinearGradient(498, 190, 603, 211);
    green.addColorStop(0, side > 0 ? '#373e25' : '#667345');
    green.addColorStop(1, side > 0 ? '#606435' : '#9a9b56');
    ctx.beginPath();
    ctx.moveTo(...vein(0, side));
    for (let i = 1; i <= 60; i++) ctx.lineTo(...vein(i / 60, side));
    for (let i = 60; i >= 0; i--) ctx.lineTo(...vein(i / 60, 0));
    ctx.fillStyle = green;
    ctx.fill();
    ctx.lineWidth = 0.85;
    ctx.strokeStyle = side === 1 ? '#999b5f80' : '#3b462c60';
    for (let i = 1; i < 8; i++) {
      const t = i / 10;
      ctx.beginPath();
      ctx.moveTo(...vein(t, 0));
      ctx.quadraticCurveTo(...vein(t + 0.11, 0.18 * side), ...vein(t + 0.18, 0.9 * side));
      ctx.stroke();
    }
  }
  ctx.beginPath();
  ctx.moveTo(491, 201);
  for (let i = 0; i <= 60; i++) ctx.lineTo(...vein(i / 60, 0));
  ctx.strokeStyle = '#b6a86b';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  return surface;
}

let subject: HTMLCanvasElement | undefined;
export function observedSubject() {
  return (subject ??= renderSubject());
}
