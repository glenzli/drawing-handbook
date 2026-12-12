import { useState, type ReactNode } from 'react';
import { MoveHorizontal } from 'lucide-react';

// Both layers occupy the same box. Cropping either one must not rescale it.
export function BeforeAfter({ original, children }: { original: ReactNode; children: ReactNode }) {
  const [split, setSplit] = useState(40);
  return <div className="study-split">
    {original}
    <div style={{clipPath: 'inset(0 0 0 ' + split + '%)'}}>{children}</div>
    <span style={{left: split + '%'}}><MoveHorizontal size={20} /></span>
    <input aria-label="原作与明度图分界" type="range" min="0" max="100" value={split}
      aria-valuetext={'原作占 ' + split + '%'} onChange={e=>setSplit(Number(e.target.value))} />
  </div>;
}
