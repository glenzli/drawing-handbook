import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { Arcade } from '../studies/perspective/Arcade'
import { HEIGHT, WIDTH, projectView, type View } from '../studies/perspective/projection'
import '../studies/perspective/perspective.css'

const views = [
  { label: '一点透视', yaw: 0, pitch: 0, eye: 1.6 },
  { label: '两点透视', yaw: 32, pitch: 0, eye: 1.6 },
  { label: '三点仰视', yaw: 32, pitch: 13, eye: 0.6 },
  { label: '三点俯视', yaw: 42, pitch: -18, eye: 6 },
]
const sliders = [
  { key: 'yaw', label: '转角', min: 0, max: 65, step: 1 },
  { key: 'eye', label: '眼高', min: 0.5, max: 6, step: 0.1 },
  { key: 'pitch', label: '仰俯', min: -18, max: 18, step: 1 },
] as const

const plate = `0 0 ${WIDTH} ${HEIGHT}`

export function PerspectiveOverlay() {
  const [camera, setCamera] = useState<View>(views[1])
  const [guides, setGuides] = useState(true)
  const [simple, setSimple] = useState(false)
  const drag = useRef<{ start: number; yaw: number } | null>(null)
  const view = projectView(camera)
  const { yaw, pitch, eye } = camera

  const observation = !yaw && !pitch
    ? '正对门廊平视。顺着向里延伸的地砖缝看，只有一组线向视平线上的灭点收拢。'
    : !yaw
      ? '正对门廊仰俯时，檐口仍水平，只有纵深线和竖线各有一个有限灭点。改变转角，再找第三组。'
      : !pitch
        ? '转过一个角度平视。沿地砖的两组边线寻找两个灭点，再升降眼高，看视平线穿过门扇的哪一处。'
        : `斜看门廊，再${pitch > 0 ? '抬头，竖线向上收拢，视平线下降' : '低头，竖线向下收拢，视平线上升'}。试把仰俯调回 0°，观察立柱。`

  return (
    <figure className="study-plate perspective-study" id="perspective-study" aria-label="门廊透视写生">
      <div className="study-head">
        <div className="study-kicker">透视写生</div>
        <strong>绕着一座门廊看</strong>
        <p>左右拖动画面，或使用下方的滑杆。每次只改变一项，看哪组线跟着变。</p>
      </div>
      <div className="ps-presets" role="group" aria-label="取景预设">
        {views.map(setting => (
          <button
            type="button" key={setting.label}
            aria-pressed={setting.yaw === yaw && setting.pitch === pitch && setting.eye === eye}
            onClick={() => setCamera(setting)}
          >{setting.label}</button>
        ))}
      </div>
      <svg className="ps-scene" viewBox={plate} role="img" aria-label={observation}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = { start: event.clientX, yaw }
        }}
        onPointerMove={event => {
          if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
          const dx = (event.clientX - drag.current.start) / event.currentTarget.getBoundingClientRect().width
          const next = Math.max(0, Math.min(65, Math.round(drag.current.yaw + dx * 95)))
          setCamera(prev => prev.yaw === next ? prev : { ...prev, yaw: next })
        }}
        onLostPointerCapture={() => { drag.current = null }}>
        <Arcade view={view} guides={guides} simple={simple} />
      </svg>
      <div className="ps-legend">
        <label>
          <input type="checkbox" checked={guides} onChange={e => setGuides(e.target.checked)} />
          辅助线
        </label>
        <label>
          <input type="checkbox" checked={simple} onChange={e => setSimple(e.target.checked)} />
          只看结构
        </label>
        <span>{guides ? '横虚线为视平线，箭头指向画外灭点' : '先目测，再打开辅助线核对'}</span>
        <button type="button" onClick={() => { setCamera(views[1]); setGuides(true); setSimple(false) }}>
          <RotateCcw size={14} aria-hidden="true" />复位
        </button>
      </div>
      <div className="study-controls ps-sliders">
        {sliders.map(({ key, label, min, max, step }) => {
          const value = key === 'eye' ? `${eye.toFixed(1)} 米` : `${camera[key]}°`
          return (
            <label key={key}>
              <span>{label}</span>
              <input
                type="range" min={min} max={max} step={step} value={camera[key]}
                aria-label={label} aria-valuetext={value}
                onChange={e => setCamera({ ...camera, [key]: e.target.valueAsNumber })}
              />
              <span>{value}</span>
            </label>
          )
        })}
      </div>
      <figcaption className="study-note" aria-live="polite">
        {observation}{simple && ' 盒子背面被遮住的棱用短虚线表示。'}
        {view.widened && ' 为保留完整轮廓，取景范围已自动放宽。'}
      </figcaption>
    </figure>
  )
}

// Both diagrams use the same geometry as the study, with the camera raised
// independently of the tilt so that the top becomes visible in the second view.
export function ElevationPair() {
  return (
    <figure className="ps-elevations">
      {views.slice(2).map(setting => (
        <div key={setting.label}>
          <svg viewBox={plate} role="img" aria-label={setting.label + '门廊'}>
            <Arcade view={projectView(setting)} guides />
          </svg>
          <p>{setting.pitch > 0 ? '低处仰望，竖线向上收拢' : '高处俯看，竖线向下收拢'}</p>
        </div>
      ))}
    </figure>
  )
}

// Sampled from the ceiling boundaries and upper tapestry edges on the
// untrimmed 1280 × 640 reproduction. The strokes are approximate, not a scan.
const marks = [[334, 1, 0.33], [959, 1, 0.33], [151, 71, 0.55], [1128, 67, 0.55]]

export function SupperStudy() {
  const [stage, setStage] = useState(0)
  const [vx, vy] = [638, 316]
  return (
    <figure className="study-plate perspective-study" data-study="supper" id="supper-study">
      <div className="study-head">
        <div className="study-kicker">名作读图</div>
        <strong>《最后的晚餐》中的隐线</strong>
        <p>列奥纳多·达·芬奇 · 约 1495—1498 年 · 米兰圣母感恩教堂</p>
      </div>
      <div className="ps-fresco">
        <img
          src={import.meta.env.BASE_URL + 'images/downloads/1280px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg'}
          width="1280" height="640" loading="lazy" alt="达·芬奇《最后的晚餐》，长桌后的人物和食堂的格架天花"
        />
        <svg viewBox="0 0 1280 640" aria-hidden="true">
          {stage > 0 && marks.map(([x, y, extent], i) => {
            const end = `${x + extent * (vx - x)} ${y + extent * (vy - y)}`
            return (
              <g key={i} stroke={i < 2 ? '#ffe4ae' : '#84eee0'} strokeLinecap="round" strokeWidth="4">
                <path d={`M${x} ${y}L${end}`} />
                {stage > 1 && <path className="ps-trace" d={`M${end}L${vx} ${vy}`} pathLength="1" />}
              </g>
            )
          })}
          {stage === 3 && (
            <g stroke="white" strokeWidth="3.5">
              <path strokeDasharray="15 10" d={`M0 ${vy}h1280`} />
              <circle cx={vx} cy={vy} r="15" fill="#9c4a31" />
            </g>
          )}
        </svg>
      </div>
      <div className="study-controls ps-stages" role="group" aria-label="找出画中灭点">
        {['看原作', '找边线', '延长线', '视平线'].map((label, i) =>
          <button key={label} type="button" aria-pressed={stage === i} onClick={() => setStage(i)}>{label}</button>
        )}
      </div>
      <figcaption className="study-note" aria-live="polite">
        {[
          '先用手指比一比天花板两侧的边线。它们如果继续延伸，会在哪里相交？',
          '取天花板两侧的纵深边和壁毯的上缘。远墙的窗楣横跨画面，不属于这组线。',
          '把四条边向室内延长，交会处靠近基督头部。覆线按复制图概括，交点取近似位置。',
          '过交会处作水平线。切回原作，在纸上用四五笔概括整个房间，再安放人物。',
        ][stage]}
      </figcaption>
    </figure>
  )
}
