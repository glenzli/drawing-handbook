import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { addLayer, pearHeight, pearWidth, underpainting } from './pear'
import { lift, preparePaper, sampleHeight, sampleWidth } from './water'
import './paint.css'

const papers = [
  { name: '镜面', level: 1, note: '水光明显，蓝色向笔路两侧散开。试找一找，哪一段边缘已经看不清了？' },
  { name: '缎面', level: 0.58, note: '纸上还有一层柔光。比较两笔的起笔处，哪一笔保留了轮廓，又有一圈柔边？' },
  { name: '微潮', level: 0.21, note: '水光刚退去，纸还略潮。观察笔腹按下的地方，比较那里的深色边线。' },
  { name: '全干', level: 0, note: '两边都用干纸，笔路和边缘重合。再选“镜面”，看同一笔会向外走多远。' },
]

export function WaterStudy() {
  const dry = useRef<HTMLCanvasElement>(null)
  const wet = useRef<HTMLCanvasElement>(null)
  const sheet = useRef<ReturnType<typeof preparePaper> | null>(null)
  const [paper, setPaper] = useState(papers[0])
  const [time, setTime] = useState(100)
  const [start, setStart] = useState<number | null>(null)
  const playing = start !== null

  useEffect(() => {
    const dryBrush = dry.current?.getContext('2d')
    const wetBrush = wet.current?.getContext('2d')
    if (!dryBrush || !wetBrush) return
    sheet.current ??= preparePaper()
    sheet.current(dryBrush, 0, time / 100)
    sheet.current(wetBrush, paper.level, time / 100)
  }, [paper, time])

  useEffect(() => {
    if (start === null) return
    const beginning = performance.now()
    let frame = 0
    const stop = () => setStart(null)
    const tick = (now: number) => {
      const next = Math.min(100, start + Math.floor(Math.max(0, now - beginning) / 52))
      setTime(next)
      if (next === 100) stop()
      else frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop()
    })
    observer.observe(dry.current!)
    document.addEventListener('visibilitychange', stop)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', stop)
    }
  }, [start])

  const phase = time === 0 ? '未落笔' : time < lift ? '行笔' : time === lift ? '收笔' : time < 100 ? '停笔后' : '静置后'
  return (
    <figure className="study-plate paint-study" data-study="" aria-label="水彩纸面湿度对照">
      <div className="study-head">
        <span className="study-kicker">水彩 · 边缘练习</span>
        <h4>同一笔蓝，落在两张纸上</h4>
        <p>左边固定用干纸，右边换一种湿度。把进度停在收笔处，再慢慢向后拖，看颜色还往哪里走。</p>
      </div>
      <div className="paint-pair">
        <div>
          <canvas ref={dry} width={sampleWidth} height={sampleHeight} role="img" aria-label="干纸上的蓝色笔触，轮廓清晰" />
          <span>干纸参照</span>
        </div>
        <div>
          <canvas ref={wet} width={sampleWidth} height={sampleHeight} role="img" aria-label={paper.name + '纸面上的同一笔蓝色'} />
          <span>右纸 · {paper.name}</span>
        </div>
      </div>
      <div className="study-controls">
        <div className="paint-options" role="group" aria-label="右纸湿度">
          {papers.map(p => <button type="button" key={p.name} aria-pressed={paper === p}
            onClick={() => setPaper(p)}>{p.name}</button>)}
        </div>
        <div className="paint-scrub paint-time">
          <button type="button" onClick={() => setStart(playing ? null : time === 100 ? 0 : time)}>
            {playing ? <Pause /> : <Play />} {playing ? '暂停' : time === 100 ? '重画' : '播放'}
          </button>
          <button type="button" onClick={() => { setStart(null); setTime(lift) }}>停在收笔</button>
          <input type="range" min="0" max="100" value={time} aria-label="水彩落笔和静置进度"
            aria-valuetext={phase + ' ' + time + '%'}
            onChange={e => { setStart(null); setTime(e.target.valueAsNumber) }} />
          <span>{phase}</span>
        </div>
        <p aria-live="polite">{paper.note}</p>
      </div>
      <figcaption className="study-note">
        <b>在纸上试一试。</b>同一张纸上留一块干燥的空白，旁边刷一层清水。用同样的笔和色，依水光变化各画一笔，干后再比较。
        屏幕只示意渗化的趋势，进度不代表真实干燥时间。
      </figcaption>
    </figure>
  )
}

const layers = [
  { name: '明暗底稿', note: '先把梨颈与梨腹的亮面连在一起，压住右侧暗部和桌上的投影。以后每一层都沿用这份底稿。' },
  { name: '薄罩底色', note: '梨身罩暖黄，叶子罩黄绿。拖动分界，看看颜色改变以后，梨腹的转折还在不在。' },
  { name: '局部罩红', note: '只在梨的右侧添一层暖红，左边保留原来的黄。用分界线从左到右扫过，辨认罩色的范围。' },
  { name: '局部提白', note: '在梨的左肩、梨颈和叶脉落几笔浅色。对照上一步，看看提亮一小块怎样改变果皮的光泽。' },
]

export function GlazeStudy() {
  const base = useRef<HTMLCanvasElement | null>(null)
  const current = useRef<HTMLCanvasElement>(null)
  const previous = useRef<HTMLCanvasElement>(null)
  const [step, setStep] = useState(layers.length - 1)
  const [split, setSplit] = useState(0)
  useEffect(() => {
    const lower = previous.current?.getContext('2d')
    const upper = current.current?.getContext('2d')
    if (!lower || !upper) return
    if (!base.current) {
      const support = document.createElement('canvas')
      support.width = pearWidth
      support.height = pearHeight
      const ctx = support.getContext('2d')
      if (!ctx) return
      underpainting(ctx)
      base.current = support
    }
    lower.drawImage(base.current, 0, 0)
    for (let n = 1; n < step; n++) addLayer(lower, n)
    upper.drawImage(lower.canvas, 0, 0)
    if (step > 0) addLayer(upper, step)
  }, [step])

  return (
    <figure className="study-plate paint-study" data-study="" aria-label="油画罩染与提白">
      <div className="study-head">
        <span className="study-kicker">油画 · 间接画法</span>
        <h4>一只梨，从底稿到高光</h4>
        <p>先看底稿，再逐层加色。拖动画面或下方滑杆，左边保留上一步，右边显示本步。</p>
      </div>
      <div className="paint-compare" data-active={step > 0}
        onPointerDown={e => {
          if (step && e.isPrimary && !e.button) {
            e.currentTarget.setPointerCapture(e.pointerId)
            setSplit(Math.round(100 * e.nativeEvent.offsetX / e.currentTarget.clientWidth))
          }
        }}
        onPointerMove={e => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const { left, width } = e.currentTarget.getBoundingClientRect()
          setSplit(Math.max(0, Math.min(100, Math.round(100 * (e.clientX - left) / width))))
        }}>
        <canvas ref={current} width={pearWidth} height={pearHeight} role="img"
          aria-label={'深色背景前的带叶梨，左上方来光，' + layers[step].name} />
        <canvas ref={previous} width={pearWidth} height={pearHeight} aria-hidden="true"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
        {step > 0 && split >= 31 && <span className="paint-before">{layers[step - 1].name}</span>}
        {split > 0 && split <= 69 && <span className="paint-after">{layers[step].name}</span>}
        {split > 0 && split < 100 && <i style={{ left: split + '%' }} />}
      </div>
      <div className="study-controls">
        <div className="paint-options" role="group" aria-label="油画步骤">
          {layers.map(({ name }, n) => (
            <button type="button" key={name} aria-pressed={step === n}
              onClick={() => { setSplit(0); setStep(n) }}>{n + 1} {name}</button>
          ))}
        </div>
        <div className="paint-scrub">
          <button type="button" disabled={!step} onClick={() => setSplit(split ? 0 : 50)}>
            {split ? '只看本步' : '对照上步'}
          </button>
          <input type="range" min="0" max="100" disabled={!step} value={split}
            aria-label="上一步所占画幅" aria-valuetext={`上一步占 ${split}%`}
            onChange={e => setSplit(e.target.valueAsNumber)} />
          <span>{split}%</span>
        </div>
        <p aria-live="polite">{layers[step].note}</p>
      </div>
      <figcaption className="study-note">
        <b>在画板上试一试。</b>并排画两份小底稿，等底层干后，只在一份上薄罩颜色，最后各提一笔亮色。
        屏幕用分层叠色近似罩染，实际的透明度和光泽要看颜料与底层。
      </figcaption>
    </figure>
  )
}
