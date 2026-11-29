'use client';
// #coaching: the improvement loop (learn → practise → test → analyse → mentor feedback)
// and an honest three-way comparison. SamarthX runs no classrooms: it works alongside them.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { coaching as c } from '@/lib/mentorship';
import { useReducedMotion } from '@/lib/hooks';
import { Head } from './ui';
import { Segmented } from './StartCards';

const N = c.cycle.length;
const R = 108;
const at = (i: number) => {
  const a = (i / N) * Math.PI * 2 - Math.PI / 2;
  return [150 + R * Math.cos(a), 150 + R * Math.sin(a)] as const;
};

function Loop() {
  const reduce = useReducedMotion();
  const [k, setK] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || reduce || !inView) return;
    const t = window.setInterval(() => setK((n) => (n + 1) % N), 2800);
    return () => clearInterval(t);
  }, [auto, reduce, inView]);
  const st = c.cycle[k];
  const [dx, dy] = at(k);
  return (
    <div className="lp" ref={ref}>
      <div className="lp__ring">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <circle cx="150" cy="150" r={R} className="lp__track" />
          <circle cx="150" cy="150" r={R} className="lp__prog" pathLength={N} style={{ strokeDasharray: N, strokeDashoffset: N - k - 1 } as CSSProperties} transform="rotate(-90 150 150)" />
          <circle cx={dx} cy={dy} r="7" className="lp__dot" />
        </svg>
        {c.cycle.map((s, i) => {
          const [x, y] = at(i);
          return (
            <button
              key={s.k}
              type="button"
              className={i === k ? 'lp__node is-on' : i < k ? 'lp__node is-past' : 'lp__node'}
              style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%` }}
              onClick={() => { setAuto(false); setK(i); }}
              aria-pressed={i === k}
              data-cursor="stage"
            >
              <i>{i + 1}</i>
              <span>{s.k}</span>
            </button>
          );
        })}
        <div className="lp__mid" aria-hidden="true">
          <span>stage {k + 1} / {N}</span>
          <b key={st.k}>{st.k}</b>
          <em>↻ then again</em>
        </div>
      </div>
      <div className="lp__panel" aria-live="polite">
        <p className="lp__k">{String(k + 1).padStart(2, '0')} · {st.k}</p>
        <p className="lp__d" key={st.k + 'd'}>{st.d}</p>
        <ul key={st.k + 'l'}>
          {st.items.map((t, i) => <li key={t} style={{ ['--j' as string]: i } as CSSProperties}>{t}</li>)}
        </ul>
        <p className="lp__next">
          next → <b>{c.cycle[(k + 1) % N].k}</b>
        </p>
      </div>
    </div>
  );
}

function Compare() {
  const [mode, setMode] = useState<(typeof c.modes)[number]['id']>('guided');
  const mi = c.modes.findIndex((x) => x.id === mode);
  const score = { yes: 1, with: 0.82, some: 0.45, no: 0.08 } as const;
  return (
    <div className="cmp" data-mode={mode}>
      <div className="cmp__head">
        <div>
          <h3 className="eyebrow">{c.compareTitle}</h3>
          <p className="muted">{c.compareSub}</p>
        </div>
        <Segmented label="Compare ways to prepare" value={mode} options={c.modes.map((x) => ({ id: x.id, label: x.label }))} onChange={setMode} />
      </div>
      <ul className="cmp__rows">
        {c.rows.map((r, i) => {
          const v = r.v[mi];
          return (
            <li key={r.k} className={`cmp__row is-${v}`} style={{ ['--w' as string]: score[v], ['--j' as string]: i } as CSSProperties}>
              <span className="cmp__k">{r.k}</span>
              <span className="cmp__track"><i /></span>
              <span className="cmp__v">{c.legend[v]}</span>
            </li>
          );
        })}
      </ul>
      <p className="cmp__sum" key={mode}>{c.summary[mode]}</p>
    </div>
  );
}

export default function Coaching() {
  return (
    <section className="mx mx--coach" id="coaching" aria-labelledby="coaching-t">
      <Head id="coaching-t" eyebrow={c.eyebrow} lines={c.lines} lede={c.lede} />
      <div className="wrap coach">
        <div className="coach__loop">
          <div className="coach__lh">
            <h3 className="eyebrow">{c.cycleTitle}</h3>
            <p className="muted">{c.cycleSub}</p>
          </div>
          <Loop />
        </div>
        <Compare />
      </div>
    </section>
  );
}
