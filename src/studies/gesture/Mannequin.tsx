import { useId, type PointerEvent } from 'react'
import { stance, type Point, type Pose } from './pose'

export type Guides = { axes: boolean, plumb: boolean, gesture: boolean }

function spindle(a: Point, b: Point, width: number, taper: number, calf = false) {
  const [x, y] = a
  const dx = b[0] - x, dy = b[1] - y
  const length = Math.hypot(dx, dy)
  const top = calf ? width * 0.7 : width * 0.92
  const bottom = width * taper
  const rise = Math.min(width * 0.72, 8)
  const end = length - bottom * 0.55
  const d = `M${-top} ${rise}
    Q0 0 ${top} ${rise}
    C${width * 1.35} ${length * 0.31} ${bottom} ${length * .68} ${bottom} ${end}
    Q0 ${length} ${-bottom} ${end}
    C${-bottom} ${length * 0.68} ${-width * 1.25} ${length * .31} ${-top} ${rise}Z`
  return (
    <g transform={`translate(${x} ${y}) rotate(${-Math.atan2(dx, dy) * 180 / Math.PI})`}>
      <path d={d} />
      <path d={`M${-top} ${rise} Q0 ${rise + 8} ${top} ${rise} L${bottom} ${end} Q${width * 1.4} ${length * 0.31} ${top} ${rise}`}
        fill="#533616" fillOpacity=".13" strokeOpacity=".5" strokeWidth=".7" />
      <path d={`M${-top * .6} ${rise + 5} Q${-width * .74} ${length * .35} ${-bottom * .39} ${end - 6}`}
        stroke="#fff5de" strokeWidth="1.5" opacity=".75" fill="none" />
    </g>
  )
}

type Side = Pose['limbs'][number]

function Leg({ limb }: { limb: Side }) {
  const { socket, knee, ankle, sign, free } = limb
  return <>
    <g transform={`translate(${ankle[0]} ${ankle[1]}) scale(${sign} 1)`}>
      <path d={`M-8 0 C-10 9 -11 15 -8 ${21 - 3 * free} Q1 ${23 + 11 * free} 18 ${23 + 11 * free}
        C28 ${23 + 11 * free} 28 ${14 + 11 * free} 19 ${11 + 10 * free} Q10 ${7 + 8 * free} 8 0Z`} />
      <path d={`M-8 ${17 - 3 * free} Q2 ${21 + 8 * free} 24 ${18 + 11 * free}`} fill="none" strokeWidth=".85" />
    </g>
    <Joint at={ankle} r={8} />
    {spindle(knee, ankle, 14.5, 0.55, true)}
    <Joint at={knee} r={11.5} />
    {spindle(socket, knee, 18.2, 0.63)}
    <Joint at={socket} r={14} />
  </>
}

function Arm({ limb }: { limb: Side }) {
  const { shoulderJoint, elbow, wrist, sign, free } = limb
  return <>
    <Joint at={shoulderJoint} r={12} />
    {spindle(shoulderJoint, elbow, 11.8, .66)}
    <Joint at={elbow} r={8.4} />
    {spindle(elbow, wrist, 10, .56, true)}
    <Joint at={wrist} r={6.1} />
    <g transform={`translate(${wrist}) rotate(${sign * (7 + free * 46)}) scale(${sign} 1)`}>
      <path d="M-5 3Q0 6 5 3C7 11 7 24 2 31Q0 35 -5 33L-7 16Z" />
      <path d="M-4 5Q-10 9 -10 19Q-6 22 -4 15L-2 11M-6 18Q0 20 5 17" strokeWidth=".9" />
    </g>
  </>
}

function Joint({ at, r }: { at: Point, r: number }) {
  return <g transform={`translate(${at})`}>
    <circle r={r} fill="var(--joint)" />
    <path d={`M${-r} 0 Q0 ${r * .73} ${r} 0`} fill="none" strokeWidth=".8" opacity=".7" />
  </g>
}

function Trunk({ pose }: { pose: Pose }) {
  const { hip, shoulder, hipAngle, shoulderAngle, head, lean } = pose
  return <>
    <Joint at={[21 * lean, 180]} r={20} />
    <g transform={`translate(${hip}) rotate(${hipAngle})`}>
      <path d="M-28 -32Q0 -39 28 -32L35 -13 Q19 -14 13 8Q0 13 -13 8Q-19 -14 -35 -13Z" />
      <path d="M-28 -32Q-1 -19 28 -32L35 -13Q19 -14 13 8Q21 -15 15 -27" fill="#533616" fillOpacity=".13" />
      <path d="M0 -24V9M-32 -17Q-9 -14 0 7Q9 -14 32 -17" strokeWidth=".8" strokeOpacity=".58" fill="none" />
    </g>
    <g transform={`translate(${shoulder}) rotate(${shoulderAngle})`}>
      <path d={`M${-10 - 7 * lean} -35Q0 -38 ${10 - 7 * lean} -35L13 -7Q0 4 -13 -7Z`} />
      <path d="M-13 -14Q-28 -11 -42 -8 Q-32 -2 -39 11Q-39 30 -29 45L-18 61Q0 70 18 61L29 45
        Q39 30 39 11Q32 -2 42 -8 Q28 -11 13 -14Q0 -7 -13 -14Z" />
      <path d="M23 -9Q44 17 18 61L29 45Q39 30 39 11Q32 -2 42 -8Z" fill="#5b3a1d" opacity=".25" stroke="none" />
      <path d="M-34 0Q-22 -4 0 -6 Q22 -4 34 0M-36 14 Q-2 26 37 14M-29 44Q0 25 29 44M0 -6V64"
        fill="none" strokeWidth=".8" strokeOpacity=".53" />
      <path d="M-27 -3 Q-32 15 -21 38" fill="none" stroke="#fef1d5" strokeWidth="3" />
    </g>
    <g transform={`translate(${head}) rotate(${-7 * lean})`}>
      <path d="M-20 -6 Q-21 -28 0 -28Q21 -28 20 -6C20 11 13 26 5 28H-5C-14 24 -20 10 -20 -6Z" />
      <path d="M-15 -14 Q-12 -22 -4 -23" stroke="#ffefd2" strokeWidth="2" fill="none" />
      <path d={`M-20 -2 Q1 4 20 -2M0 -28 Q${-11 * lean} -6 0 28`}
        fill="none" strokeWidth=".8" strokeOpacity=".65" />
    </g>
  </>
}

export function Lines({ pose, guides }: { pose: Pose, guides: Guides }) {
  const { shoulder, hip, notch, shoulderAngle, hipAngle, lean } = pose
  const leg = lean * (2 - Math.abs(lean))
  return <g fill="none" strokeLinecap="round">
    {guides.gesture && <path d={`M${17 * lean} 26 C${70 * lean} 105 ${-17 * lean} 151 ${38 * lean} 236
      C${57 * lean} 271 ${41 * leg} 340 ${36 * leg} 440`} stroke="#af6113" strokeWidth="4.2" opacity=".87" />}
    {guides.plumb && <>
      <path d={`M${notch}V451`} stroke="#fff9e8" strokeWidth="3" opacity={guides.gesture ? .32 : .8} />
      <path d={`M${notch}V451`} stroke="#943920" strokeWidth="2" strokeDasharray="6 5" />
      <circle cx={notch[0]} cy={notch[1]} r="3.2" stroke="#fff9e8" fill="#943920" />
      <path d={`M${notch[0]} 451l-5 7h10Z`} fill="#943920" />
    </>}
    {guides.axes && <>
      <path d="M-75 0H75" transform={`translate(${shoulder}) rotate(${shoulderAngle})`} stroke="#205e57" strokeWidth="2.5" />
      <path d="M-64 0H64" transform={`translate(${hip}) rotate(${hipAngle})`} stroke="#205e57" strokeWidth="2.5" />
    </>}
  </g>
}

export function Mannequin({ shift, guides, label, onDrag }: {
  shift: number, guides: Guides, label: string, onDrag?: (e: PointerEvent<SVGSVGElement>) => void
}) {
  const id = useId()
  const pose = stance(shift)
  return (
    <svg viewBox="-125 0 250 477" role="img" aria-label={label} className="gesture-model"
      onPointerDown={onDrag} onPointerMove={onDrag}>
      <defs>
        <linearGradient id={id + 'wood'}>
          <stop stopColor="#c6a078" />
          <stop offset=".24" stopColor="#f8e6be" />
          <stop offset=".53" stopColor="#e6c89c" />
          <stop offset=".89" stopColor="#ab815e" />
          <stop offset="1" stopColor="#bc996f" />
        </linearGradient>
        <radialGradient id={id + 'joint'} cx=".3" cy=".24" r=".72">
          <stop stopColor="#ebd2a6" /><stop offset=".75" stopColor="#ad855b" /><stop offset="1" stopColor="#876545" />
        </radialGradient>
      </defs>
      <g stroke="#a59983" strokeWidth=".75" fill="none">
        <path d="M-109 450H109M-109 26h12M-103 20v12M109 26H97M103 20v12M-103 445v10M103 445v10" />
        <path d="M-76 26H76M-98 106H98M-98 224H98M-82 328H82" opacity=".56" strokeDasharray="3 4" />
      </g>
      {pose.limbs.map(({ sign, free }) => <ellipse key={sign} cx={sign * (45 + free * 10)}
        cy="450" rx={23 - 12 * free} ry="2.8" opacity={0.4 - .22 * free} fill="#6a4c32" />)}
      <g style={{ '--joint': 'url(#' + id + 'joint)' } as React.CSSProperties}
        fill={`url(#${id}wood)`} stroke="#62492f" strokeWidth="1.17" strokeLinejoin="round">
        {pose.limbs.map(limb => <Leg key={limb.sign} limb={limb} />)}
        <Trunk pose={pose} />
        {pose.limbs.map(limb => <Arm key={limb.sign} limb={limb} />)}
      </g>
      <Lines pose={pose} guides={guides} />
    </svg>
  )
}
