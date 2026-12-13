import { lazy, Suspense, useState, type ReactNode } from 'react';
import { PencilLine } from 'lucide-react';
import './draw-first.css';

const Desk = lazy(() => import('./TrialDesk'));
export type Exercise = {
  id: string;
  title: string;
  width: number;
  height: number;
  task: string;
  subject: ReactNode;
  anchors?: ReactNode;
  checks: { label: string; hint: string; guide?: ReactNode; reference?: ReactNode; values?: boolean }[];
  ruler?: boolean;
  scene?: number[];
  onStart?: () => void;
};

export function DrawFirst(props: Exercise) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="draw-first"
        onClick={() => {
          props.onStart?.();
          setOpen(true);
        }}
      >
        <PencilLine size={16} aria-hidden />
        自己试画
      </button>
      {open && (
        <Suspense fallback={<span role="status">正在铺纸…</span>}>
          <Desk {...props} close={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
