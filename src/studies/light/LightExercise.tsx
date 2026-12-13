import { useLayoutEffect, useRef } from 'react';
import { DrawFirst } from '../atelier/DrawFirst';
import { valueStudy } from '../atelier/measure';
import { boundaryPath, shade, shadowEdge, sphere, type LightSettings } from './lighting';

function SphereView({ light, values = false }: { light: LightSettings; values?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const target = canvas.current!;
    const source = values ? document.createElement('canvas') : target;
    source.width = 1400;
    source.height = 700;
    const ctx = source.getContext('2d')!;
    const img = ctx.createImageData(1400, 700);
    shade(img.data, img.width, img.height, light, 'natural');
    ctx.putImageData(img, 0, 0);
    if (values) valueStudy(target, source);
  }, [light, values]);
  return (
    <canvas
      ref={canvas}
      width={values ? 500 : 1400}
      height={values ? 250 : 700}
      role="img"
      aria-label={values ? '球与桌面归成亮灰暗三组' : '刚才灯位下的球与投影'}
    />
  );
}

function Guide({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 1000 500" className="trial-rule" aria-hidden>
      <path d={path} stroke="#fffaea" style={{ strokeWidth: 3 }} />
      <path d={path} strokeDasharray="6 4" />
    </svg>
  );
}

export function LightExercise({ light, stop }: { light: LightSettings; stop: () => void }) {
  const { azimuth, elevation, diameter, whiteCloth, glaze } = light;
  const { x, y, r } = sphere;
  const edge = boundaryPath(light);
  const shadow = shadowEdge(light);
  return (
    <DrawFirst
      title="球的暗面与桌上的影子"
      id="lamp"
      onStart={stop}
      width={1000}
      height={500}
      scene={[azimuth, elevation, diameter, Number(whiteCloth), Number(glaze)]}
      task="沿淡圆起稿。在球面上画出转暗的弧，再勾桌上的投影。先别涂黑，看看两条线在哪里碰头。"
      subject={<SphereView light={light} />}
      anchors={
        <svg viewBox="0 0 1000 500" aria-hidden>
          <circle cx={x} cy={y} r={r} fill="none" stroke="#766550" strokeWidth="2" opacity=".45" />
        </svg>
      }
      checks={[
        {
          label: '交界线',
          hint: !edge
            ? '灯正对着视线，交界线和球的外圈重合。换个灯位再画一次。'
            : '虚线按灯心的位置画出。先对弧线与外圈相接的两端，再看弧腹。光源越大，实物上的转折越柔。',
          guide: <Guide path={edge} />,
        },
        {
          label: '投影',
          hint: !shadow.path
            ? '从这里看，球挡住了投影。把灯往侧面挪，桌上就能看见一段影子。'
            : (shadow.cropped ? '投影的一部分伸出了画面。' : '先比影子伸向哪一边，再比远端。') +
              '虚线取灯心照出的影边，铺调子时把半影留在这条线两侧。',
          guide: <Guide path={shadow.path} />,
        },
        {
          label: '黑白灰',
          hint: '松笔后看三块明暗。反光若亮得跳出暗部，补一层轻排线。点「自己画」再看原调。',
          reference: <SphereView light={light} values />,
          values: true,
        },
      ]}
    />
  );
}
