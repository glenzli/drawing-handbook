import { useId } from 'react'
import { A, B, H, HEIGHT, WIDTH, type Point, type Projection } from './projection'

type Surface = (x: number, y: number) => Point
const sequence = (length: number) => Array.from({ length }, (_, i) => i)

function outline(points: Point[]) {
  return 'M' + points.map(([x, y]) => x.toFixed(2) + ',' + y.toFixed(2)).join('L')
}

function pane(draw: Surface, left: number, bottom: number, right: number, top: number) {
  return outline([draw(left, bottom), draw(right, bottom), draw(right, top), draw(left, top)]) + 'Z'
}

function Arch({ draw, centre }: { draw: Surface; centre: number }) {
  const point = (x: number, y: number) => draw(centre + x, y)
  const rise = 2.18
  const arc = (radius: number, portion: number) => point(
    radius * Math.cos(portion * Math.PI),
    rise + radius * Math.sin(portion * Math.PI),
  )
  // Sample in the wall plane before projection so the masonry follows the
  // projected semicircle even in a sharply foreshortened bay.
  const opening = (r: number) => outline([
    point(r, 0.26), ...sequence(25).map(i => arc(r, i / 24)), point(-r, 0.26),
  ]) + 'Z'

  return (
    <g strokeWidth="1">
      <path d={opening(1.09)} fill="#eedfc4" />
      <path d={sequence(13).map(i => outline([arc(0.9, i / 12), arc(1.09, i / 12)])).join('')} stroke="#a48e73" />
      <path d={opening(0.9)} fill="#756555" />
      <path d={opening(0.82)} fill="#384946" />
      <path d={pane(point, -0.74, 0.27, 0.74, rise - 0.08)} fill="#66513e" stroke="#b6a38a" />
      {[-0.64, 0.09].map(x => (
        <g key={x} fill="#503f34" stroke="#9a8262">
          <path d={pane(point, x, 0.39, x + 0.55, 0.93)} />
          <path d={pane(point, x, 1.07, x + 0.55, 1.98)} />
        </g>
      ))}
      <path d={outline([point(0, 0.28), point(0, rise)])} />
      <path d={sequence(7).map(i => outline([point(0, rise), arc(0.82, i / 6)])).join('')} stroke="#d4b78a" />
      <path d={outline(sequence(13).map(i => arc(0.28, i / 12)))} fill="#c2a474" />
      <path d={outline([arc(0.91, 0.46), arc(1.16, 0.46), arc(1.16, 0.54), arc(0.91, 0.54)]) + 'Z'} fill="#faedd3" />
    </g>
  )
}

function Wall({ draw, bays, shade }: { draw: Surface; bays: number; shade?: string }) {
  const range = 2.7 * bays
  const band = (y: number, top: number) => pane(draw, 0, y, range, top)
  return (
    <g>
      <path d={band(0, H)} fill="#ebdcbd" />
      <path d={band(0, 0.26)} fill="#cfbda0" />
      <path d={band(0.1, 0.14)} fill="#fdf0d8" strokeWidth="0.8" />
      <path d={sequence(10).map(i => outline([draw(0, 0.49 + i * 0.29), draw(range, 0.49 + i * 0.29)])).join('')} stroke="#b7a58b" strokeWidth="0.7" />
      {sequence(bays).map(i => <Arch key={i} draw={draw} centre={2.7 * (i + 0.5)} />)}
      {sequence(bays + 1).map(i => {
        const centre = i * 2.7
        const pier = (width: number, y: number, top: number) => pane(draw,
          Math.max(0, centre - width), y, Math.min(range, centre + width), top)
        return (
          <g key={i} fill="#f8eed6" strokeWidth="1">
            <path d={pier(0.28, 0.26, 2.08)} />
            <path d={pier(0.36, 0.26, 0.47)} fill="#e0ceb3" />
            <path d={pier(0.32, 0.46, 0.55)} />
            <path d={pier(0.35, 1.96, 2.09)} fill="#ccb897" />
            <path d={pier(0.43, 2.09, 2.19)} />
            <path d={pier(0.16, 0.56, 1.95)} fill="#ebdabc" stroke="#ccb391" />
          </g>
        )
      })}
      <path d={band(3.37, 3.44)} fill="#ffefd2" />
      <path d={band(3.44, 3.85)} fill="#d6be98" />
      <path d={band(3.69, 3.85)} fill="#846649" />
      <path d={sequence(bays * 9).map(i => pane(draw, i * 0.3 + 0.06, 3.7, i * 0.3 + 0.24, 3.85)).join('')} fill="#eddbb9" strokeWidth="0.75" />
      <path d={band(3.85, 3.95)} fill="#ffefd5" />
      <path d={band(3.95, H)} fill="#ac7759" />
      {shade && <>
        <path d={band(0, H)} fill="#493c34" opacity="0.23" />
        <path d={band(0, H)} fill={shade} />
      </>}
    </g>
  )
}

export function Guides({ view }: { view: Projection }) {
  const { point, horizon, front, side, vertical } = view
  // Where the left wall is hidden use the pavement to trace its direction.
  const depthEdges = view.visibleSide
    ? [point(-A, H, -B), point(-A, 0, -B)]
    : [point(-5.4, 0, -6.75), point(5.4, 0, -6.75)]
  const guide = (vp: Point, ends: Point[], colour: string, name: string) => {
    const [x, y] = vp
    const outside = x < 0 || x > WIDTH || y < 0 || y > HEIGHT
    const direction = x < 0 ? '←' : x > WIDTH ? '→' : y < 0 ? '↑' : '↓'
    const tx = Math.min(WIDTH - 82, Math.max(82, x))
    const ty = Math.min(HEIGHT - 22, Math.max(39, y - 14))
    return (
      <g stroke={colour} fill={colour}>
        <path fill="none" d={ends.map(p => outline([p, vp])).join('')} strokeWidth="2.5" />
        {!outside && <circle cx={x} cy={y} r="6" stroke="#fff7e5" strokeWidth="2" />}
        <text x={tx} y={ty} stroke="#fff9ed" strokeWidth="6" paintOrder="stroke" textAnchor="middle">
          {name}{outside && ' ' + direction}
        </text>
      </g>
    )
  }
  return (
    <g fontWeight="600" fontSize="22">
      <path d={`M0 ${horizon}h${WIDTH}`} stroke="#fff8ed" strokeWidth="3" />
      <path d={`M0 ${horizon}h${WIDTH}`} stroke="#563f2e" strokeWidth="2" strokeDasharray="8 5" />
      {guide(side, depthEdges, '#19685e', front ? '左灭点' : '灭点')}
      {front && guide(front, [point(-A, H, -B), point(-A, 0, -B)], '#a53d23', '右灭点')}
      {vertical && guide(vertical, [
        point(A, vertical[1] < 0 ? 0 : H, -B),
        point(-A, vertical[1] < 0 ? 0 : H, view.visibleSide ? B : -B),
      ], '#644b8a', '竖向灭点')}
    </g>
  )
}

export function Box({ view }: { view: Projection }) {
  const { point } = view
  const frame = (y: number) => pane((x, z) => point(x, y, z), -A, -B, A, B)
  // Dashed lines are occluded. Redraw the visible faces with solid edges.
  return (
    <g fill="none" stroke="#554635" strokeWidth="2">
      <g strokeDasharray="8 6" strokeWidth="1.6">
        <path d={frame(H) + frame(0)} />
        {[-A, A].map(x => <path key={x} d={outline([point(x, 0, B), point(x, H, B)])} />)}
      </g>
      {view.visibleRoof && <path d={frame(H)} fill="#c29171" fillOpacity="0.25" />}
      {view.visibleSide && <path d={pane((z, y) => point(-A, y, z), -B, 0, B, H)} fill="#796349" fillOpacity="0.28" />}
      <path d={pane((x, y) => point(x, y, -B), -A, 0, A, H)} fill="#fff9ef" fillOpacity="0.42" />
    </g>
  )
}

export function Arcade({ view, guides, simple }: { view: Projection; guides: boolean; simple?: boolean }) {
  const id = useId()
  const { point, horizon } = view
  const floor: Surface = (x, z) => point(x, 0, z)
  const grid = sequence(11).map(i => i * 1.35 - 6.75)
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id={id + 'hatch'} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 5L5 0M4 6L6 4" stroke="#3c3426" strokeWidth="0.85" opacity=".42" />
        </pattern>
        <linearGradient id={id + 'air'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#d9e0d9" />
          <stop offset="1" stopColor="#f8f1e2" />
        </linearGradient>
        <radialGradient id={id + 'fog'}>
          <stop offset="60%" stopColor="#f6f1e6" stopOpacity="0" />
          <stop offset="100%" stopColor="#f6f1e6" />
        </radialGradient>
      </defs>
      <rect width={WIDTH} height={HEIGHT} fill="#eae0cd" />
      <rect width={WIDTH} height={horizon} fill={`url(#${id}air)`} />
      <path d={grid.map(n => outline([floor(n, -6.75), floor(n, 6.75)]) + outline([floor(-6.75, n), floor(6.75, n)])).join('')} stroke="#998c75" strokeWidth="1.1" />
      <path d={outline([floor(-A, -B), floor(A, -B), floor(A + 2, -B + 1.8), floor(A + 2, B + 1.8), floor(-A + 2, B + 1.8), floor(-A, B)]) + 'Z'} fill="#51473b" opacity=".22" />
      <rect width={WIDTH} height={HEIGHT} fill={`url(#${id}fog)`} />
      {simple ? <Box view={view} /> : <g stroke="#554635" strokeWidth="1.4">
        {view.visibleRoof && <path d={pane((x, z) => point(x, H, z), -A, -B, A, B)} fill="#c29171" />}
        {view.visibleSide && <Wall draw={(x, y) => point(-A, y, x - B)} bays={2} shade={`url(#${id}hatch)`} />}
        <Wall draw={(x, y) => point(x - A, y, -B)} bays={3} />
      </g>}
      {guides && <Guides view={view} />}
    </g>
  )
}

// One-metre tiles and a front-to-back diagonal expose why the intervals on
// paper get smaller. The two panels share the same pinhole and all dimensions.
function Hallway({ draft }: { draft?: boolean }) {
  const p = (x: number, y: number, z: number): Point => [355 + 338 * x / z, 236 - 338 * y / z]
  const front = 3.5
  const back = front + 8
  const floor: Surface = (x, z) => p(x, -2.15, z)
  return (
    <svg viewBox="0 0 710 472" role="img" aria-label={draft ? '从地砖对角线与纵深线相交处作横缝' : '沿同一个灭点安排走廊的门窗与顶板'}>
      <rect width="710" height="472" fill="#f6f1e6" />
      <g stroke="#66513e" strokeWidth="1.8" strokeLinejoin="round" fill="none">
        <path d={pane((x, y) => p(x, y, back), -3.5, -2.15, 3.5, 2.15)} fill={draft ? 'none' : '#ecdbbe'} />
        {[-1, 1].map(sign => {
          const wall: Surface = (z, y) => p(3.5 * sign, y, z)
          return <g key={sign}>
            <path d={pane(wall, front, -2.15, back, 2.15)} fill={draft ? 'none' : sign > 0 ? '#e2cda9' : '#bca98b'} />
            {!draft && sequence(4).map(i => (
              <g key={i}>
                <path d={pane(wall, 4 + i * 2, -2.15, 5.25 + i * 2, 1.35)} fill="#af8461" />
                <path d={pane(wall, 4.1 + i * 2, -2.15, 5.15 + i * 2, 1.23)} fill="#574939" />
              </g>
            ))}
            {!draft && <path d={pane(wall, front, 1.59, back, 1.8)} fill="#b49976" />}
          </g>
        })}
        <path d={pane(floor, -3.5, front, 3.5, back)} fill={draft ? 'none' : '#e7dbc3'} />
        {sequence(9).map(i => (
          <g key={i} strokeWidth="1.5" stroke="#766855">
            <path d={outline([floor(-3.5, front + i), floor(3.5, front + i)])} />
            {!draft && i % 2 === 0 && <path d={outline([p(-3.5, 2.15, front + i), p(3.5, 2.15, front + i)])} strokeWidth="4" />}
          </g>
        ))}
        {sequence(8).map(i => (
          <path key={i} d={outline([floor(i - 3.5, front), draft ? [355, 236] : floor(i - 3.5, back)])} stroke={draft ? '#477870' : '#766855'} />
        ))}
        {draft ? <>
          <path d={outline([p(-3.5, 2.15, front), [355, 236], p(3.5, 2.15, front)])} stroke="#477870" strokeWidth="3" />
          <path d="M0 236h710" strokeDasharray="8 6" />
          <circle cx="355" cy="236" r="7" fill="#477870" />
          <path d={outline([floor(-3.5, front), floor(3.5, front + 7)])} stroke="#9c4a31" strokeWidth="4" />
          {sequence(7).map(i => {
            const [x, y] = floor(i - 2.5, front + i + 1)
            return <circle key={i} cx={x} cy={y} r="4" fill="#9c4a31" stroke="none" />
          })}
        </> : <>
          <path d={pane((x, y) => p(x, y, back), -1, -2.15, 1, 1.35)} fill="#435651" />
          <path d="M355 196v103" stroke="#f3ddba" />
        </>}
      </g>
    </svg>
  )
}

export function CorridorPair() {
  return (
    <figure className="ps-elevations">
      <div><Hallway draft /><p>从交点画横缝，越远越密</p></div>
      <div><Hallway /><p>依地砖的间距，立起门框</p></div>
    </figure>
  )
}
