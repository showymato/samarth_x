'use client';
// #mentorship: one choreographed workspace. A student flags a struggle → the mentor reviews →
// the week re-plans → targeted practice appears → progress updates. Sample data throughout.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { experience as x, type Scenario } from '@/lib/mentorship';
import { useReducedMotion } from '@/lib/hooks';
import { Head, Choice, Tag } from './ui';

const STEP_MS = 3600;
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function Spark({ pts, show }: { pts: number[]; show: number }) {
  const W = 220, H = 64, min = Math.min(...pts) - 6, max = Math.max(...pts) + 6;
  const xy = pts.map((v, i) => [8 + (i * (W - 16)) / (pts.length - 1), H - 6 - ((v - min) / (max - min)) * (H - 14)] as const);
  const d = (n: number) => xy.slice(0, n).map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join(' ');
  const last = xy[show - 1];
  return (
    <svg className="ws-spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <path className="ws-spark__base" d={d(pts.length - 1)} />
      <path className={show === pts.length ? 'ws-spark__new is-on' : 'ws-spark__new'} d={`M${xy[pts.length - 2].join(' ')} L${xy[pts.length - 1].join(' ')}`} pathLength={1} />
      {xy.slice(0, show).map(([a, b], i) => (
        <circle key={i} cx={a} cy={b} r={i === pts.length - 1 ? 4 : 2.6} className={i === pts.length - 1 ? 'is-new' : ''} />
      ))}
      {last && <text x={last[0] - 6} y={last[1] - 9} textAnchor="end">{pts[show - 1]}%</text>}
    </svg>
  );
}

function Workspace({ s, step, hl, playing }: { s: Scenario; step: number; hl: string | null; playing: boolean }) {
  const plan = step >= 2 ? s.after : s.before;
  const ids = Array.from(new Set([...s.before, ...s.after].map((b) => b.id)));
  const pos = (id: string) => plan.find((b) => b.id === id);
  const any = (id: string) => (s.after.find((b) => b.id === id) || s.before.find((b) => b.id === id))!;
  const msgs = s.chat.filter((m) => m.step <= step);
  return (
    <div className="ws" data-step={step} data-hl={hl ?? ''}>
      <div className="ws__bar">
        <span className="dots3" aria-hidden="true"><i /><i /><i /></span>
        <span>mentor workspace · {s.subject}</span>
        <Tag>{x.sample}</Tag>
      </div>
      <div className="ws__grid">
        <div className="ws-p ws-p--chat" data-pane="chat">
          <p className="ws-p__h">conversation</p>
          <ol className="ws-chat" aria-live="polite">
            {msgs.map((m, i) => (
              <li key={s.id + i} className={`ws-msg ws-msg--${m.who}`}>
                <i aria-hidden="true">{m.who === 'mentor' ? 'M' : 'you'}</i>
                <p>
                  <span className="sr-only">{m.who}: </span>
                  {m.t}
                </p>
              </li>
            ))}
            {step < 4 && playing && (
              <li className={`ws-typing ws-typing--${s.chat.find((m) => m.step === step + 1)?.who ?? 'mentor'}`} aria-hidden="true">
                <i /><i /><i />
              </li>
            )}
          </ol>
        </div>

        <div className="ws-p ws-p--perf" data-pane="progress">
          <p className="ws-p__h">chapter accuracy {step >= 1 && <em>· reviewed</em>}</p>
          <ul className="ws-bars">
            {s.chapters.map((c) => (
              <li key={c.k} className={step >= 1 && c.weak ? 'is-weak' : ''}>
                <span>{c.k}</span>
                <i style={{ ['--v' as string]: c.v / 100 } as CSSProperties} />
                <b>{c.v}%</b>
              </li>
            ))}
          </ul>
          <p className={step >= 1 ? 'ws-review note is-on' : 'ws-review note'}>{s.review}</p>
        </div>

        <div className="ws-p ws-p--plan" data-pane="plan">
          <p className="ws-p__h">
            this week {step >= 2 ? <em className="is-new">· re-planned by your mentor</em> : <em>· original plan</em>}
          </p>
          <div className="ws-week">
            <div className="ws-week__days" aria-hidden="true">
              {DAYS.map((d, i) => <span key={i}>{d}</span>)}
            </div>
            <div className="ws-week__track">
              {ids.map((id) => {
                const p = pos(id);
                const b = p ?? any(id);
                return (
                  <span
                    key={s.id + id}
                    className={`ws-blk ws-blk--${b.s}${p ? '' : ' is-gone'}${step >= 2 && !s.before.find((q) => q.id === id) ? ' is-new' : ''}`}
                    style={{ ['--d' as string]: b.d } as CSSProperties}
                  >
                    {p?.t ?? b.t}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div className="ws-p ws-p--practice" data-pane="practice">
          <p className="ws-p__h">practice</p>
          {step >= 3 ? (
            <div className="ws-set" key={s.id}>
              <b>{s.practice.title}</b>
              <span>{s.practice.meta}</span>
              <ul>
                {s.practice.items.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          ) : (
            <p className="ws-wait">waiting for the mentor’s review…</p>
          )}
        </div>

        <div className="ws-p ws-p--prog" data-pane="progress">
          <p className="ws-p__h">{s.progressNote}</p>
          <Spark pts={s.progress} show={step >= 4 ? s.progress.length : s.progress.length - 1} />
          <p className={step >= 4 ? 'ws-delta is-on' : 'ws-delta'}>
            {step >= 4 ? `+${s.progress[s.progress.length - 1] - s.progress[s.progress.length - 2]} points on the next test` : 'next test pending'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const reduce = useReducedMotion();
  const [sid, setSid] = useState(x.scenarios[0].id);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hl, setHl] = useState<string | null>(null);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const s = x.scenarios.find((q) => q.id === sid)!;

  // start playing the first time it scrolls into view
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) {
        setSeen(true);
        if (reduce) setStep(4);
        else setPlaying(true);
      }
    }, { rootMargin: '0px 0px -30% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, reduce]);

  useEffect(() => {
    if (!playing) return;
    if (step >= 4) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(() => setStep((n) => n + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step]);

  const pick = (i: number) => {
    setPlaying(false);
    setStep(i);
  };
  const replay = () => {
    setStep(0);
    setPlaying(!reduce);
    if (reduce) setStep(4);
  };

  return (
    <section className="mx mx--exp" id="mentorship" aria-labelledby="mentorship-t">
      <Head id="mentorship-t" eyebrow={x.eyebrow} lines={x.lines} lede={x.lede} />
      <div className="wrap exp" ref={root} style={{ ['--step-ms' as string]: `${STEP_MS}ms` } as CSSProperties}>
        <div className="exp__side">
          <Choice
            label="Example struggle"
            value={sid}
            options={x.scenarios.map((q) => ({ id: q.id, label: q.label }))}
            onChange={(v) => {
              setSid(v);
              setStep(0);
              setPlaying(!reduce);
              if (reduce) setStep(4);
            }}
            className="mx-choice mx-choice--sm"
            cursor="switch"
          />
          <ol className="exp__steps">
            {x.steps.map((st, i) => (
              <li key={st.k} className={`${i === step ? 'is-on' : ''}${i < step ? ' is-done' : ''}`}>
                <button type="button" onClick={() => pick(i)} aria-current={i === step ? 'step' : undefined} data-cursor="step">
                  <span className="exp__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="exp__k">{st.k}</span>
                  <span className="exp__d">{st.d}</span>
                  {i === step && playing && <span className="exp__bar" key={sid + step} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
          <div className="exp__ctl">
            {step >= 4 && !playing ? (
              <button type="button" className="xbtn" onClick={replay}>↺ {x.replay}</button>
            ) : (
              <button type="button" className="xbtn" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
                {playing ? `❚❚ ${x.pause}` : `▶ ${x.play}`}
              </button>
            )}
          </div>
        </div>
        <Workspace s={s} step={step} hl={hl} playing={playing} />
      </div>

      <div className="wrap means">
        <ul className="means__list" onMouseLeave={() => setHl(null)}>
          {x.means.map((m, i) => (
            <li key={m.k} data-reveal="" onMouseEnter={() => setHl(m.pane)} onFocus={() => setHl(m.pane)} onBlur={() => setHl(null)} tabIndex={0}>
              <span className="means__i">{String(i + 1).padStart(2, '0')}</span>
              <b>{m.k}</b>
              <span>{m.d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
