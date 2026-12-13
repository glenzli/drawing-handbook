import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { boundaryPath, initialLight, shade, type LightSettings, type View } from './lighting'
import './light-study.css'
import { LightExercise } from './LightExercise'
import { readScene } from '../atelier/scene'

function lastLight() {
  const saved=readScene('lamp',[[-180,180],[18,90],[1,32],[0,1],[0,1]])
  if (!saved) return initialLight
  const [azimuth,elevation,diameter,cloth,glaze]=saved
  return {azimuth,elevation,diameter,whiteCloth:!!cloth,glaze:!!glaze}
}

const views = [
  ['natural', '原调', '先在纸上标出投影的远端。把灯升高，再标一次。两点之间相差多少？'],
  ['boundary', '交界', '虚线标出刚好收不到灯心直射光的分界。扩大光源，看看灰面怎样越过这条线。'],
  ['three', '三值', '退远一点看。用纸白、中灰和深灰概括三大块，再回到原调，看看哪些过渡可以省。'],
  ['two', '二值', '暂时合并中间调。试着一笔连出球的暗面和投影，看它们在哪里相接。'],
] as const

const clampElevation = (n: number) => Math.max(18, Math.min(90, Math.round(n)))
const wrapAngle = (n: number) => Math.round(n - 360 * Math.floor((n + 180) / 360))

function azimuthName(angle: number) {
  if (Math.abs(angle) === 180) return '正后方'
  if (angle === 0) return '正前方'
  return (angle < 0 ? '向左 ' : '向右 ') + Math.abs(angle) + '°'
}

export function LightStudy() {
  const [light, setLight] = useState(lastLight)
  const [view, setView] = useState<View>('natural')
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)
  const canvas = useRef<HTMLCanvasElement>(null)
  const dial = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: number, x: number, y: number, start: LightSettings } | null>(null)
  const arc = view === 'boundary' ? boundaryPath(light) : ''
  const variables = [
    ['azimuth', '灯位', -180, 180, azimuthName(light.azimuth)],
    ['elevation', '仰角', 18, 90, light.elevation + '°'],
    ['diameter', '光源张角', 1, 32, light.diameter + '°'],
  ] as const

  useEffect(() => {
    const surface = canvas.current
    if (!surface) return
    // Fast preview during gestures, followed by a detailed still. No loop at rest.
    function render(width: number) {
      if (!surface) return
      const ctx = surface.getContext('2d')
      if (!ctx) {
        setAvailable(false)
        return
      }
      if (surface.width !== width) {
        surface.width = width
        surface.height = width / 2
      }
      const frame = ctx.createImageData(width, width / 2)
      shade(frame.data, frame.width, frame.height, light, view)
      ctx.putImageData(frame, 0, 0)
    }
    const preview = requestAnimationFrame(() => render(540))
    const still = window.setTimeout(() => render(1400), 140)
    return () => {
      cancelAnimationFrame(preview)
      clearTimeout(still)
    }
  }, [light, view])

  useEffect(() => {
    const surface = canvas.current
    if (!playing || !surface) return
    let frame: number
    let last = performance.now()
    let moved = 0
    const step = (now: number) => {
      const change = Math.min(360 - moved, Math.floor((now - last) / 40))
      if (change > 0) {
        last += change * 40
        moved += change
        setLight(previous => ({ ...previous, azimuth: wrapAngle(previous.azimuth + change) }))
      }
      if (moved < 360) frame = requestAnimationFrame(step)
      else setPlaying(false)
    }
    frame = requestAnimationFrame(step)
    const stop = () => setPlaying(false)
    const observer = typeof IntersectionObserver === 'undefined' ? null :
      new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop() })
    observer?.observe(surface)
    document.addEventListener('visibilitychange', stop)
    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      document.removeEventListener('visibilitychange', stop)
    }
  }, [playing])

  function adjust(settings: Partial<LightSettings>) {
    setPlaying(false)
    setLight(previous => ({ ...previous, ...settings }))
  }

  function dragDial(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - rect.left - rect.width / 2
    const dy = event.clientY - rect.top - rect.height / 2
    if (Math.hypot(dx, dy) > 5) adjust({ azimuth: wrapAngle(Math.atan2(dx, dy) * 180 / Math.PI) })
  }

  function dragScene(event: PointerEvent<HTMLCanvasElement>) {
    const origin = drag.current
    if (origin?.id !== event.pointerId) return
    const scale = 240 / event.currentTarget.clientWidth
    adjust({
      azimuth: wrapAngle(origin.start.azimuth + (event.clientX - origin.x) * scale),
      elevation: clampElevation(origin.start.elevation - (event.clientY - origin.y) * scale),
    })
  }

  return (
    <figure className="study-plate light-study" id="light-study" aria-label="球体光影写生台">
      <div className="study-head">
        <div>
          <div className="study-kicker">静物写生 · 观察光源</div>
          <strong>一盏灯，一只球</strong>
        </div>
        {available && <div className="light-actions">
          <LightExercise light={light} stop={()=>setPlaying(false)} />
          <button type="button" onClick={() => setPlaying(!playing)} disabled={light.elevation === 90}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {playing ? '暂停' : '环照一周'}
          </button>
          <button type="button" onClick={() => { adjust(initialLight); setView('natural') }}>
            <RotateCcw size={15} />复位
          </button>
        </div>}
      </div>
      {!available ? <>
        <img className="light-static" src={import.meta.env.BASE_URL + 'images/five_values_sphere.png'}
          alt="左上方来光，白球的右下方出现反光，投影向右延伸" />
        <figcaption className="study-note">用台灯照一只白球。从左侧缓缓移到右侧，留意暗面和投影怎样改变。</figcaption>
      </> : <>
        <div className="light-scene">
          <canvas ref={canvas} width="540" height="270" role="img"
            aria-label={`${light.glaze ? '白瓷' : '石膏'}球放在${light.whiteCloth ? '白' : '黑'}布上，灯位${azimuthName(light.azimuth)}，仰角 ${light.elevation}°。`}
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return
              setPlaying(false)
              event.currentTarget.setPointerCapture(event.pointerId)
              drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: light }
            }}
            onPointerMove={dragScene}
            onLostPointerCapture={() => { drag.current = null }}
          />
          {view === 'boundary' && <svg className="light-mark" viewBox="0 0 1000 500" aria-hidden="true">
            <path d={arc} stroke="#fff9e9" strokeWidth="4" />
            <path d={arc} stroke="#9c4a31" strokeWidth="3" strokeDasharray="9 5" />
          </svg>}
          <div className="light-dial" ref={dial} aria-hidden="true"
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              dragDial(event)
            }}
            onPointerMove={event => {
              if (dial.current?.hasPointerCapture(event.pointerId)) dragDial(event)
            }}>
            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
              <circle cx="50" cy="50" r="34" opacity="0.45" />
              <path d="M50 11v10M50 79v10M11 50h10M79 50h10" opacity="0.65" />
              <g transform={`rotate(${-light.azimuth} 50 50)`}>
                <path d="M50 75V50" stroke="#9c4a31" strokeWidth="1.6" />
                <ellipse cx="50" cy="40" rx="6" ry="10" fill="#302e28" opacity="0.26" stroke="none"/>
                <circle cx="50" cy="50" r="7" fill="#fff" />
                <circle cx="50" cy="84" r="8" fill="#9c4a31" stroke="white" strokeWidth="2" />
              </g>
            </svg>
            <span>画者一侧</span>
          </div>
        </div>
        <div className="study-controls light-tools">
          <div className="light-buttons">
            <div className="light-modes" role="group" aria-label="明暗观察方式">
              {views.map(([key, name]) =>
                <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>{name}</button>
              )}
            </div>
            <div className="light-options">
              <label><input type="checkbox" checked={light.glaze}
                onChange={e => adjust({ glaze: e.target.checked })} />白瓷釉面</label>
              <label><input type="checkbox" checked={!light.whiteCloth}
                onChange={e => adjust({ whiteCloth: !e.target.checked })} />黑色桌布</label>
            </div>
          </div>
          <div className="light-sliders">
            {variables.map(([key, name, min, max, value]) => (
              <label key={key}><span>{name}</span><span>{value}</span>
                <input type="range" aria-label={name} aria-valuetext={value}
                  min={min} max={max} value={light[key]}
                  onChange={e => adjust({ [key]: Number(e.target.value) })} />
              </label>
            ))}
          </div>
          <div className="light-guide">左右拖动画面，或拨动俯视图中的红点。仰角越大，灯越高。张角越大，光越柔。</div>
        </div>
        <figcaption className="study-note" aria-live="polite">
          {light.elevation === 90 ? '灯在正上方，转动灯位对球体没有影响。试一试降低仰角。'
            : view === 'boundary' && !arc ? '光正从眼前照去，分界与球的外轮廓重合。转动灯位再看。'
            : views.find(([key]) => key === view)?.[2]}
        </figcaption>
      </>}
    </figure>
  )
}

// A second, locked-off view keeps the sampling points identical on both cloths.
// Coordinates refer to the 1000 × 500 reference image, not CSS pixels.
const patches = [
  { label: '亮面', x: 435, y: 125, edge: 220, row: 105 },
  { label: '灰面', x: 520, y: 250, edge: 220, row: 235 },
  { label: '交界附近', x: 641, y: 201, edge: 700, row: 112 },
  { label: '反光', x: 585, y: 340, edge: 220, row: 366 },
  { label: '投影', x: 710, y: 340, edge: 780, row: 340 },
]

export function ToneComparison() {
  const [whiteCloth, setWhite] = useState(true)
  const [labels, setLabels] = useState(true)
  const [samples, setSamples] = useState<string[] | null>([])
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const ctx = canvas.current?.getContext('2d')
      if (!ctx) {
        setSamples(null)
        return
      }
      const image = ctx.createImageData(1000, 500)
      shade(image.data, 1000, 500, { ...initialLight, whiteCloth }, 'natural')
      ctx.putImageData(image, 0, 0)
      setSamples(patches.map(({ x, y }) => {
        const p = 4 * (y * 1000 + x)
        return 'rgb(' + image.data.subarray(p, p + 3).join(',') + ')'
      }))
    })
    return () => cancelAnimationFrame(frameId)
  }, [whiteCloth])

  if (!samples) return null // The opening plate already shows the print illustration.
  return (
    <figure className="study-plate light-study" data-study="cloth">
      <div className="study-head">
        <div>
          <div className="study-kicker">定点比较 · 五调子</div>
          <strong>换一块桌布</strong>
        </div>
        {samples.length > 0 && <div className="light-actions">
          <button type="button" onClick={() => setLabels(!labels)}>{labels ? '隐去标注' : '显示标注'}</button>
          <button type="button" onClick={() => setWhite(!whiteCloth)}>{whiteCloth ? '换黑布' : '换白布'}</button>
        </div>}
      </div>
      <div className="light-samples">
        <canvas width="1000" height="500" ref={canvas} role="img"
          aria-label={`左前方来光，白球和投影落在${whiteCloth ? '白布' : '黑布'}上。`} />
        {samples.length > 0 && labels && <>
            <svg className="light-mark" viewBox="0 0 1000 500" aria-hidden="true">
              {patches.map(({ label, x, y, edge, row }) => (
                <g key={label}>
                  <path d={`M${edge} ${row} L${x} ${y}`} stroke="#fffaf0" strokeWidth="4" />
                  <path d={`M${edge} ${row} L${x} ${y}`} stroke="#733c2c" strokeWidth="2" />
                  <circle cx={x} cy={y} r="7" fill="#9c4a31" stroke="#fffaf0" strokeWidth="3" />
                </g>
              ))}
            </svg>
            {patches.map(({ label, edge, row }, index) =>
              <span className="light-tag" key={label} style={{
                top: row / 5 + '%',
                [edge < 500 ? 'right' : 'left']: (edge < 500 ? 1000 - edge : edge) / 10 + '%',
              }}>
                <i style={{ backgroundColor: samples[index] }} />{label}
              </span>
            )}
          </>}
      </div>
      <figcaption className="study-note" aria-live="polite">
        {!labels ? '从亮处往暗处看。自己找出反光和交界附近的暗带，再打开标注核对。'
          : whiteCloth ? '每个小方块都取自红点下的画面。先比较交界和反光的深浅，猜猜换成黑布后哪一处会变暗得更多。'
          : '黑布反射的光少了。再比较原来有反光的位置和交界附近，两块灰的深浅次序还一样吗？'}
      </figcaption>
    </figure>
  )
}
