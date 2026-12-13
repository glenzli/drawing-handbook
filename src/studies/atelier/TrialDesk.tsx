import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { PaperDesk } from './PaperDesk';
import { pageId, rememberScene } from './scene';
import type { Exercise } from './DrawFirst';

export default function TrialDesk({
  id,
  title,
  width,
  height,
  task,
  subject,
  checks,
  anchors,
  ruler,
  scene,
  close,
}: Exercise & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(-1);
  const [trace, setTrace] = useState(false);
  const [solo, setSolo] = useState(false);
  const check = checks[index];
  const portrait = height > width;
  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return createPortal(
    <dialog
      ref={dialog}
      className={'practice trial' + (portrait ? ' tall' : '')}
      aria-label={title + ' · 自己试画'}
      onCancel={close}
      style={{ '--aspect': width / height } as CSSProperties}
    >
      <header className="practice-top">
        <h2>{title}</h2>
        <button onClick={() => setSolo(!solo)}>{solo ? '看原图' : '只看画纸'}</button>
        <button aria-label="收起画纸" onClick={close}>
          <X />
        </button>
      </header>
      <div className="practice-body">
        <div className="trial-options">
          <div className="practice-segments" role="group" aria-label="检查习作">
            <button
              aria-pressed={!check}
              onClick={() => {
                setIndex(-1);
                setTrace(false);
              }}
            >
              自己画
            </button>
            {checks.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={index === i}
                onClick={() => {
                  setIndex(i);
                  setSolo(false);
                }}
              >
                {label}
              </button>
            ))}
            {!check?.values && (
              <label>
                <input type="checkbox" checked={trace} onChange={(e) => setTrace(e.currentTarget.checked)} />
                叠原图
              </label>
            )}
          </div>
          <p aria-live="polite">{check?.hint ?? task}</p>
        </div>
        <PaperDesk
          width={width}
          height={height}
          id={pageId(id, scene)}
          title={title}
          initialTool="铅笔"
          ruler={ruler}
          mode={solo ? 2 : 0}
          onMark={scene ? () => rememberScene(id, scene) : undefined}
          reference={
            <>
              {check?.reference ?? subject}
              <div className="trial-guide">
                {anchors}
                {check?.guide}
              </div>
              {!check && <span className="trial-tag">观察对象</span>}
            </>
          }
          grouped={check?.values}
          overlay={
            <>
              {trace && !check?.values && (
                <div className="trial-ghost" aria-hidden>
                  {subject}
                </div>
              )}
              <div className="trial-anchor">{anchors}</div>

              <div className="trial-guide">{check?.guide}</div>
              {!check && !trace && <span className="trial-tag">我的习作</span>}
            </>
          }
          note={(scene ? '换一组设置另用一张纸。' : '') + '保存图片只留笔迹。'}
        />
      </div>
    </dialog>,
    document.body
  );
}
