'use client';
// #difference: one slider reorganises a chaotic desk into a weekly plan. Each note travels
// on its own slice of the slider, so the desk tidies itself one item at a time.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { difference as D } from '@/lib/mentorship';
import { useReducedMotion } from '@/lib/hooks';
import { Head } from './ui';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// chaos poses, % of the desk: [x, y, rotation]
const CHAOS: [number, number, number][] = [
  [8, 14, -9], [52, 6, 7], [70, 44, -14], [22, 52, 11], [44, 68, -5], [76, 12, 16], [6, 74, 6], [58, 30, -3],
];

export default function Difference() {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0.08);
  const [cols, setCols] = useState(2);
  const desk = useRef<HTMLDivElement>(null);
  const anim = useRef(0);

  useEffect(() => {
    const el = desk.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCols(e.contentRect.width > 640 ? 4 : 2));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const to = (target: number) => {
    cancelAnimationFrame(anim.current);
    if (reduce) return setT(target);
    const from = t, t0 = performance.now(), ms = 1200;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setT(from + (target - from) * ease(k));
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  };
  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  const n = D.items.length;
  const rows = Math.ceil(n / cols);
  return (
    <section className="mx mx--diff" id="difference" aria-labelledby="difference-t">
      <Head id="difference-t" eyebrow={D.eyebrow} lines={D.lines} lede={D.lede} />
      <div className="wrap">
        <div className="df" style={{ ['--t' as string]: t } as CSSProperties}>
          <div className="df__labels" aria-hidden="true">
            <button type="button" onClick={() => to(0)} className={t < 0.5 ? 'is-on' : ''} tabIndex={-1}>{D.before}</button>
            <button type="button" onClick={() => to(1)} className={t >= 0.5 ? 'is-on' : ''} tabIndex={-1}>{D.after}</button>
          </div>
          <div className="df__desk" ref={desk} data-cols={cols}>
            <div className="df__grid" aria-hidden="true" />
            {D.items.map((it, i) => {
              // each item moves during its own window of the slider
              const a = (i / n) * 0.55, b = a + 0.45;
              const k = ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
              const [cx, cy, cr] = CHAOS[i % CHAOS.length];
              const col = i % cols, row = Math.floor(i / cols);
              const ox = 4 + col * (92 / cols), oy = 8 + row * (84 / rows);
              const x = cx + (ox - cx) * k, y = cy + (oy - cy) * k, r = cr * (1 - k);
              const ordered = k > 0.55;
              return (
                <div
                  key={it.chaos}
                  className={`df__it df__it--${it.k}${ordered ? ' is-order' : ''}`}
                  style={{ left: `${x}%`, top: `${y}%`, width: `${92 / cols - 2}%`, transform: `rotate(${r}deg)`, zIndex: ordered ? 2 : 1 + (i % 3) } as CSSProperties}
                >
                  <span className="df__chaos">{it.chaos}</span>
                  <span className="df__order">{it.order}</span>
                </div>
              );
            })}
            <span className="df__line" aria-hidden="true" />
          </div>
          <label className="df__ctl">
            <span className="sr-only">{D.handle}</span>
            <input
              type="range"
              className="rng df__rng"
              min={0}
              max={100}
              value={Math.round(t * 100)}
              onChange={(e) => { cancelAnimationFrame(anim.current); setT(Number(e.target.value) / 100); }}
              aria-valuetext={t < 0.5 ? D.before : D.after}
              style={{ ['--accent' as string]: 'var(--green)', ['--p' as string]: t } as CSSProperties}
              data-cursor="drag"
            />
          </label>
          <ul className="df__pairs">
            {D.pairs.map(([b, w], i) => {
              const on = t > 0.15 + (i / D.pairs.length) * 0.7;
              return (
                <li key={b} className={on ? 'is-on' : ''}>
                  <s>{b}</s>
                  <b>{w}</b>
                </li>
              );
            })}
          </ul>
          <p className="df__note">{D.note}</p>
        </div>
      </div>
    </section>
  );
}
