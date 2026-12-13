import { useRef, useState, type PointerEvent } from 'react'
import { Mannequin, Lines, type Guides } from './Mannequin'
import { stance } from './pose'
import { DrawFirst } from '../atelier/DrawFirst'
import { readScene } from '../atelier/scene'
import './gesture.css'

const initialGuides: Guides = { axes: false, plumb: false, gesture: false }
const layers = [['axes', '肩胯线'], ['plumb', '铅垂参考'], ['gesture', '动态线']] as const
const poses = [[-100, '偏左'], [0, '居中'], [100, '偏右']] as const

export function GestureStudy() {
  const [shift, setShift] = useState(()=>readScene('stance',[[-100,100]])?.[0]??100)
  const [guides, setGuides] = useState(initialGuides)
  const start = useRef({ x: 0, shift })
  const side = shift < 0 ? '左' : '右'
  const label = shift === 0 ? '双脚均立' : `偏向画面${side}侧`
  const pose=stance(shift)
  const guide=(name:keyof Guides)=><svg viewBox="-125 0 250 477" aria-hidden>
    <Lines pose={pose} guides={{...initialGuides,[name]:true}}/>
  </svg>

  function movePose(e: PointerEvent<SVGSVGElement>) {
    if (e.type === 'pointerdown') {
      if (!e.isPrimary || e.button !== 0) return
      e.currentTarget.setPointerCapture(e.pointerId)
      start.current = { x: e.clientX, shift }
    }
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
    const delta = (e.clientX - start.current.x) * 320 / e.currentTarget.getBoundingClientRect().width
    setShift(Math.max(-100, Math.min(100, Math.round(start.current.shift + delta))))
  }

  return (
    <figure className="study-plate gesture-study" data-study="" aria-label="站姿与承重练习">
      <div className="study-head">
        <span className="study-kicker">人体写生 · 对立平衡</span>
        <strong>哪条腿在承重？</strong>
        <p>对照两尊木人。左右拖动右图，或推移滑杆。先看膝和脚跟，再比较肩线和胯线。左右以画面为准。</p>
        <DrawFirst id="stance" title="站着的人，哪侧腰短？" width={500} height={954} scene={[shift]}
          subject={<Mannequin shift={shift} guides={initialGuides} label={label}/>}
          task="短横线标出头顶和脚底。在两端之间添肩线、胯线，再从颈窝垂下一条线。试着用一笔串起整个站姿。"
          anchors={<svg viewBox="-125 0 250 477" aria-hidden stroke="#917954" opacity=".7">
            <path d="M-26 26h52 M-61 450H61" strokeDasharray="4 4"/>
          </svg>}
          checks={[
            {label:'肩胯',guide:guide('axes'),hint:shift===0?'两脚均匀着地，肩线和胯线几乎平行。比一比两边的腰有多长。':`画面${side}侧的胯较高，同侧的肩较低。两条线向哪边靠拢？先调斜度，再改腰的长短。`},
            {label:'垂线',guide:guide('plumb'),hint:'从颈窝往下，看垂线落在两脚之间的哪里。这条线供你检查站姿，不能用来精确测量重心。'},
            {label:'动态',guide:guide('gesture'),hint:'顺着头、胸廓和骨盆的转折往下画。金色线是一种概括，比较哪一段弯得急，哪一段接近直线。'}
          ]}/>
      </div>
      <div className="gesture-sheet">
        <div>
          <span>双脚均立</span>
          <Mannequin shift={0} guides={guides} label="双脚均立，双肩与骨盆近于水平" />
        </div>
        <div>
          <span>{label}</span>
          <Mannequin shift={shift} guides={guides} onDrag={movePose}
            label={shift === 0 ? label : `${label}，这一侧的胯较高，肩较低，另一侧膝微屈`} />
        </div>
      </div>
      <div className="study-controls gesture-tools">
        <div className="gesture-shift">
          <label>转移重量
            <input type="range" min="-100" max="100" value={shift}
              aria-valuetext={shift ? label + '，幅度 ' + Math.abs(shift) : label}
              onChange={e => setShift(e.target.valueAsNumber)} />
          </label>
          {poses.map(([n, name]) => <button key={name} type="button" aria-pressed={shift === n}
            onClick={() => setShift(n)}>{name}</button>)}
        </div>
        <div className="gesture-layers" role="group" aria-label="观察辅助线">
          {layers.map(([key, name]) => <label key={key} className={'guide-' + key}>
            <input type="checkbox" checked={guides[key]}
              onChange={event => setGuides({ ...guides, [key]: event.target.checked })} />
            {name}
          </label>)}
        </div>
      </div>
      <figcaption className="study-note">
        {Object.values(guides).some(Boolean)
          ? <>{guides.plumb && '赭红虚线从颈窝垂下，供你比对脚的位置。它不能精确标出全身的重心。'}
              {guides.axes && (shift === 0 ? '两条青线近于平行。试向一侧移重，看看哪边的腰收短了。'
                : `画面${side}侧的胯升高，肩降低。两条青线在这一侧靠拢。`)}
              {guides.gesture && '沿黄褐线一笔画下，体会从头、胸廓到骨盆与下肢的走势。'}</>
          : <><b>纸上练习</b> 先点出颈窝和两脚的位置，再画出肩线、胯线。展开辅助线，检查两侧腰部的长短。</>}
      </figcaption>
    </figure>
  )
}
