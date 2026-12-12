import { useState } from 'react';
import { ArtworkImage } from '../../components/ArtworkImage';
import { rgbToHex } from '../../lib/colorEngine';
import './color.css';

const marks = [
  { name: '浅色花瓣', x: 60.2, y: 75.1, hint: '用一小笔偏暖的浅色试试。它与白纸之间还有多大差别？' },
  { name: '睡莲下方', x: 59.6, y: 77.5, hint: '垂直向下只移了很短一段，花瓣下的倒影已经偏向另一种紫。' },
  { name: '池中天光', x: 51.2, y: 63.6, hint: '这片水看着清亮。把它单独放在白纸上，你会把蓝色调得更亮还是更暗？' },
  { name: '远处绿叶', x: 49.4, y: 8.5, hint: '叶丛里能同时看到偏黄和偏蓝的绿。试着给同一块绿各加一笔黄和蓝。' },
];

function sample(image: HTMLImageElement) {
  const canvas = document.createElement('canvas');
  const size = 21;
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return [];
  return marks.map(({ x, y }) => {
    const sx = Math.round(x * image.naturalWidth / 100) - Math.floor(size / 2);
    const sy = Math.round(y * image.naturalHeight / 100) - Math.floor(size / 2);
    ctx.drawImage(image, sx, sy, size, size, 0, 0, size, size);
    const pixels = ctx.getImageData(0, 0, size, size).data;
    const sums = [0, 0, 0];
    for (let i = 0; i < pixels.length; i += 4) {
      sums[0] += pixels[i];
      sums[1] += pixels[i + 1];
      sums[2] += pixels[i + 2];
    }
    const [r, g, b] = sums.map(sum => Math.round(sum / (size * size)));
    return rgbToHex(r, g, b).toUpperCase();
  });
}

export function MonetStudy() {
  const [mark, setMark] = useState(0);
  const [samples, setSamples] = useState<string[]>([]);
  const [reveal, setReveal] = useState(false);
  const selected = marks[mark];
  return (
    <section className="study-plate pigment-study" data-study="monet" aria-label="莫奈睡莲局部比色">
      <div className="study-head">
        <span className="study-kicker">色彩研习 · 三</span>
        <h4>莫奈的睡莲，花瓣有多白？</h4>
        <p>选一处局部，先在纸上调一块你看到的颜色，再翻开色样比较。</p>
      </div>
      <div className="pigment-monet">
        <div className="pigment-painting">
          <ArtworkImage
            src="/images/downloads/Claude_Monet_-_Water_Lilies_-_1906__Ryerson.jpg"
            width={2342} height={2250} loading="lazy"
            alt="莫奈《睡莲》，蓝绿的水面映出树影，画面下方漂着几朵粉色的睡莲"
            onLoad={e => {
              // A viewer may forbid pixel reads. The plate remains usable for paper studies.
              try { setSamples(sample(e.currentTarget)); } catch { setSamples([]); }
            }}
          />
          <span style={{ left: selected.x + '%', top: selected.y + '%' }} aria-hidden="true" />
        </div>
        <div className="pigment-monet-body">
          <div className="pigment-buttons" role="group" aria-label="比色位置">
            {marks.map((item, i) => (
              <button type="button" key={item.name} aria-pressed={mark === i}
                onClick={() => { setMark(i); setReveal(false); }}>{item.name}</button>
            ))}
          </div>
          {samples.length > 0 && (
            <button type="button" className="pigment-proof" aria-pressed={reveal} onClick={() => setReveal(!reveal)}>
              <span style={{ background: reveal ? samples[mark] : undefined }} />
              {reveal ? samples[mark] + ' · 收起色样' : '翻开色样'}
            </button>
          )}
          <p aria-live="polite">{selected.hint}</p>
        </div>
      </div>
      <div className="study-note">
        克劳德·莫奈 · <a href="https://publications.artic.edu/node/135621">《睡莲》</a> · 1906 年 · 芝加哥艺术学院。
        {samples.length > 0 && '色样取自这幅数字图像标记中心 21 × 21 像素的平均值。实际笔触中能辨出更多颜色。'}
      </div>
    </section>
  );
}
