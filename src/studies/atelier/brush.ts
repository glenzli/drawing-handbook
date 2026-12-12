import { pencilSeed, stroke, type Draw, type Point, type Stage } from './marks.ts';

// A brush is a bundle of slightly separated filaments following the normal
// to a quadratic stroke. Pressure controls their spread along the trajectory.
function brushes(seed: number) {
  const random = pencilSeed(seed);
  function brush(p: Point, q: Point, curve: number, width: number, tone: number,
    pressure: (t: number) => number, dry = false): Draw {
    const dx = q[0] - p[0], dy = q[1] - p[1];
    const length = Math.hypot(dx, dy);
    const count = Math.max(12, Math.ceil(length / 5));
    const marks: Draw[] = [];
    const n = Math.ceil(width * 1.6) + 2;
    for (let f = 0; f < n; f++) {
      const k = (f + random()) / n - .5;
      const fiber: Point[] = [];
      const start = random() * .023;
      const salt = random() * Math.PI;
      for (let i = 0; i <= count; i++) {
        // Hit the tip exactly. Even a tiny overshoot makes sin(πt)^0.9 undefined.
        const t = i === count ? 1 : start + (1 - start) * (i / count);
        const bend = 4 * curve * t * (1 - t);
        const wobble = Math.sin(7*t + salt) * .34 + (random() - .5) * .5;
        const offset = bend + k * width * pressure(t) + wobble;
        fiber.push([p[0] + dx*t - offset * dy/length, p[1] + dy*t + offset * dx/length]);
      }
      const tint = dry && random() < .35 ? .03 : (.34 + random() * .48) * tone;
      marks.push(stroke(fiber, tint, (dry ? .6 : 1.05) + random() * .71, '#162321'));
    }
    return (ctx, part) => marks.forEach(mark => mark(ctx, part));
  }
  return { brush, random };
}

const point = (t: number) => Math.pow(Math.sin(t * Math.PI), .9) * (1.45 - .99 * t);
const taper = (t: number) => .96 - .87 * t;
const cane = (t: number) => .87 + .14 * Math.cos(t * 2 * Math.PI);

export function lineStudy(): Stage[] {
  const { brush } = brushes(64);
  return [
    { name:'平行', guide:'第一笔匀速平走。用拇指和食指轻扶笔管，先找到肩和肘能顺畅带动的方向。',
      marks: [brush([105,104],[706,91], -8, 7,.9, () => .83)] },
    { name:'提按', guide:'第二笔沿同样的方向走，试着在中段按下、逐渐提起。观察宽度变化和转折的位置。',
      marks: [brush([105,200],[706,187],-8,30,.87, t => .1 + .94 * Math.sin(Math.PI * t) ** 2)] },
    { name:'出锋', guide:'第三笔先按后提，手向前走，笔锋在离开纸面时自然收尖。顺势收住，别回头描补。',
      marks: [brush([105,311],[706,298],-8,33,.96, t => (1 - Math.exp(-50*t)) * taper(t) * (1-t))] },
    { name:'飞白', guide:'最后一笔示意笔毫分开时露出的纸白。用同一支笔减少含墨量，再与前一笔比较。',
      marks: [brush([105,407],[706,394],-8,42,.91, t => .16 + .82 * Math.sin(t * Math.PI) ** .48,true)] },
  ];
}

export function bamboo(): Stage[] {
  const { brush, random } = brushes(427);
  const distant: Draw[] = [], stalks: Draw[] = [], joints: Draw[] = [], twigs: Draw[] = [], leaves: Draw[] = [];
  const tips: Draw[] = [];
  function stalk(nodes: Point[], w: number, tone: number, far = false) {
    nodes.slice(1).forEach((end,i) => {
      const p = nodes[i];
      const size = w * (1 - i * .115);
      const dx = end[0]-p[0], dy = end[1]-p[1], len = Math.hypot(dx,dy);
      const nx = -dy/len, ny = dx/len;
      function shift(a: Point,k: number, along = 0): Point {
        return [a[0] + nx*k + dx/len*along, a[1] + ny*k + dy/len*along];
      }
      const layer = far ? distant : stalks;
      layer.push(brush(shift(p,0,2),shift(end,0,-2), .55,size,tone*.64,cane));
      layer.push(brush(shift(p,-size*.34,1),shift(end,-size*.34,-1),1,size*.31,tone*.43,cane,true));
      const ring = far ? distant : joints;
      ring.push(brush(shift(end,-size*.62),shift(end,size*.64),3,4,tone, t=>.42 + point(t)));
      ring.push(brush(shift(end,size*.48),shift(end,size*.61,7),-1,3,tone,taper));
    });
  }
  stalk([[90,507],[133,380],[171,261],[211,158],[262,29],[280,-40]],10,.27,true);
  stalk([[125,510],[140,386],[158,251],[162,115],[150,-20]],12,.17,true);
  stalk([[151,505],[208,370],[264,248],[311,137],[338,41],[369,-55]],24,.87);
  stalk([[225,516],[236,393],[235,289],[220,183],[194,95],[163,9]],13,.7);
  function branch(nodes: Point[], w: number, faint=false) {
    const layer = faint ? distant : twigs;
    nodes.slice(1).forEach((end,i) => {
      layer.push(brush(nodes[i],end,(random()-.5)*6,w/(1+i*.45),faint ? .23 : .86, t=>1-t*.55));
    });
  }
  function spray(p: Point, vectors: Point[], size: number, tone: number, layer: Draw[]) {
    for (const [dx,dy] of vectors) {
      const curve = Math.sign(dx)*Math.hypot(dx,dy)*(.038 + random()*.12);
      const start: Point = [p[0]+random()*5,p[1]+random()*4];
      layer.push(brush(start,[p[0]+dx,p[1]+dy],-curve,size*(.7+random()*.45),tone*(.65+.35*random()),point,random()<.15));
    }
  }
  branch([[171,261],[202,225],[257,201],[321,194]],3,true);
  spray([317,194],[[71,-76],[94,-24],[82,36],[63,81],[19,65]],16,.22,distant);
  spray([202,225],[[10,-76],[51,-72],[60,-14],[39,48]],12,.2,distant);
  branch([[264,248],[307,206],[354,191],[419,183],[488,144],[550,127],[613,132]],6);
  branch([[350,191],[387,209],[419,244],[467,260],[510,258]],4);
  branch([[476,151],[509,168],[564,190],[597,190]],3.6);
  branch([[548,128],[561,100],[593,82]],3);
  branch([[309,139],[353,123],[405,82],[424,59]],3.5);
  branch([[235,289],[211,272],[151,276],[110,259],[82,226]],4.3);
  branch([[209,370],[256,347],[303,352],[362,335]],4.2);
  branch([[362,335],[397,298],[418,296]],2.7);
  branch([[193,95],[152,105],[120,85]],3);
  spray([404,83],[[10,-67],[80,-57],[63,-9],[82,16]],14,.69,leaves);
  spray([611,131],[[73,-76],[109,-23],[125,37],[83,91],[42,100]],19,.86,leaves);
  spray([592,83],[[-32,-58],[27,-61],[86,-54]],13,.76,leaves);
  spray([592,189],[[102,15],[86,85],[33,92],[-10,61]],16,.79,leaves);
  spray([420,183],[[-37,-86],[33,-86],[85,-12],[65,36],[42,77],[-12,53]],16,.93,leaves);
  spray([509,258],[[100,-14],[107,47],[53,112],[14,82],[-35,100]],18,.86,leaves);
  spray([362,335],[[80,-7],[63,55],[61,98],[15,98],[-26,64]],17,.8,leaves);
  spray([110,259],[[-78,-89],[-93,-18],[-73,68],[-30,103],[11,68]],17,.95,leaves);
  spray([120,86],[[-89,-29],[-66,49],[-26,82],[19,75]],14,.82,leaves);
  spray([548,128],[[41,-72],[79,-42],[67,4],[43,65],[-12,90]],17,.96,tips);
  spray([418,244],[[-26,-76],[-1,50],[42,78],[90,39]],19,.93,tips);
  spray([304,352],[[10,86],[-21,74],[-54,49]],15,.95,tips);
  spray([150,276],[[-36,-89],[-81,-11],[-47,90],[4,52]],18,.92,tips);
  return [
    {name:'淡竹',guide:'把一片空白留给伸向右侧的枝梢。先以淡墨写远竹，观察两竿之间宽窄不同的空隙。',marks:distant},
    {name:'立竿',guide:'从下向上分节行笔。近竿用墨较浓，节与节之间留一线纸白，两竿相交时看清前后。',marks:stalks},
    {name:'勾节',guide:'沿竹竿横向勾出竹节，短笔略带弧度。先试着在纸上勾三节，勿把节缝全部填黑。',marks:joints},
    {name:'出枝',guide:'从节侧出枝。顺着枝条生长的去向分叉，落笔有力，至梢处渐细。',marks:twigs},
    {name:'撇叶',guide:'藏锋轻入，稍按使笔腹铺开，随即提锋撇出。几叶成一组，注意同一组里有长短、俯仰之分。',marks:leaves},
    {name:'醒墨',guide:'用较深的墨补几组近叶。退一步看枝叶之间的白形，亲手临写一组，然后换一个朝向再写。',marks:tips},
  ];
}
