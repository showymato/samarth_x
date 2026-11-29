'use client';
// #week: an illustrative week. Pick a day for its blocks, targets and the mentor's note;
// flip "fell behind" to see the same week bend (moved / new items are marked).
import { useState, type CSSProperties } from 'react';
import { week as W, type DayPlan } from '@/lib/mentorship';
import { Head, Tag } from './ui';

const TAG = { mentor: 'mentor', test: 'test', new: 'added', moved: 'moved' } as const;

export default function Week() {
  const [d, setD] = useState(0);
  const [behind, setBehind] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const day = (i: number): DayPlan => {
    const base = W.normal[i];
    const alt = behind ? W.behind[i] : undefined;
    return alt ? { ...base, ...alt } : base;
  };
  const cur = day(d);
  const changed = (i: number) => behind && !!W.behind[i];
  const tk = (t: string) => `${behind ? 'b' : 'n'}${d}:${t}`;
  const n = cur.targets.filter((t) => done[tk(t)]).length;

  return (
    <section className="mx mx--week" id="week" aria-labelledby="week-t">
      <Head id="week-t" eyebrow={W.eyebrow} lines={W.lines} lede={W.lede} />
      <div className="wrap">
        <div className={behind ? 'wk is-behind' : 'wk'}>
          <div className="wk__top">
            <Tag>{W.sample}</Tag>
            <label className="wk__sw">
              <input type="checkbox" role="switch" checked={behind} onChange={(e) => setBehind(e.target.checked)} />
              <span className="wk__knob" aria-hidden="true"><i /></span>
              <span>{behind ? W.behindOn : W.behindLabel}</span>
            </label>
          </div>
          {behind && <p className="wk__alert">{W.behindNote}</p>}

          <div className="wk__days" role="tablist" aria-label="Days of the week">
            {W.normal.map((x, i) => {
              const p = day(i);
              return (
                <button
                  key={x.d}
                  type="button"
                  role="tab"
                  id={`wk-tab-${i}`}
                  aria-selected={i === d}
                  aria-controls="wk-panel"
                  tabIndex={i === d ? 0 : -1}
                  className={`wk__day${i === d ? ' is-on' : ''}${changed(i) ? ' is-changed' : ''}${p.blocks.some((b) => b.tag === 'test') ? ' is-test' : ''}`}
                  onClick={() => setD(i)}
                  onKeyDown={(e) => {
                    const m = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                    if (!m) return;
                    e.preventDefault();
                    const nx = (d + m + 7) % 7;
                    setD(nx);
                    (e.currentTarget.parentElement?.children[nx] as HTMLElement)?.focus();
                  }}
                  data-cursor="day"
                >
                  <b>{x.d}</b>
                  <span key={p.k}>{p.k}</span>
                  <em aria-hidden="true">
                    {p.blocks.map((bk, j) => <i key={j} className={bk.tag ? `is-${bk.tag}` : ''} />)}
                  </em>
                </button>
              );
            })}
          </div>

          <div className="wk__panel" id="wk-panel" role="tabpanel" aria-labelledby={`wk-tab-${d}`} key={`${d}-${behind}`}>
            <div className="wk__col">
              <p className="wk__h">{cur.full} · <span>{cur.k}</span></p>
              <ol className="wk__blocks">
                {cur.blocks.map((b, j) => (
                  <li key={b.k} className={b.tag ? `is-${b.tag}` : ''} style={{ ['--j' as string]: j } as CSSProperties}>
                    <time>{b.t}</time>
                    <span>{b.k}</span>
                    {b.tag && <em>{TAG[b.tag]}</em>}
                  </li>
                ))}
              </ol>
            </div>
            <div className="wk__col">
              <p className="wk__h">{W.targetsLabel} · <span>{n}/{cur.targets.length}</span></p>
              <ul className="wk__targets">
                {cur.targets.map((t) => (
                  <li key={t}>
                    <label>
                      <input type="checkbox" checked={!!done[tk(t)]} onChange={(e) => setDone((o) => ({ ...o, [tk(t)]: e.target.checked }))} />
                      <i aria-hidden="true" />
                      <span>{t}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div className="wk__meter" aria-hidden="true"><i style={{ ['--p' as string]: n / cur.targets.length } as CSSProperties} /></div>
            </div>
            <div className="wk__col wk__col--note">
              <p className="wk__h">{W.mentorLabel}</p>
              <p className="wk__note note">{cur.note}</p>
            </div>
          </div>
          <p className="wk__foot">{W.sessionNote}</p>
        </div>
      </div>
    </section>
  );
}
