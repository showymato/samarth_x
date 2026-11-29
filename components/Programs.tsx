'use client';
// #programs: choose an exam and a stage; the roadmap, subject balance, mentoring focus and the
// sample dashboard transform in place. Same plan, same price for every program.
import { useEffect, useState, type CSSProperties } from 'react';
import { programs as P, type Exam } from '@/lib/mentorship';
import { lead } from '@/lib/content';
import { useTween } from '@/lib/hooks';
import { Head, Choice, Arrow, Tag, ext } from './ui';

function Num({ v, suf = '' }: { v: number; suf?: string }) {
  const n = useTween(v, 650);
  return <>{Math.round(n)}{suf}</>;
}

export default function Programs() {
  const [exam, setExam] = useState<Exam>('jee');
  const prog = P.list.find((p) => p.id === exam)!;
  const [stageBy, setStageBy] = useState<Record<string, string>>({ jee: '11', neet: '11', olympiad: 'found' });
  const stage = prog.stages.find((s) => s.id === stageBy[exam]) ?? prog.stages[0];

  // the header menus (and search) pick an exam/stage: "NEET → Droppers" lands on exactly that
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ exam: Exam; stage?: string }>).detail;
      if (!d?.exam) return;
      setExam(d.exam);
      if (d.stage) setStageBy((o) => ({ ...o, [d.exam]: d.stage! }));
    };
    window.addEventListener('programs:select', on);
    return () => window.removeEventListener('programs:select', on);
  }, []);
  const key = `${exam}-${stage.id}`;
  const L = P.labels;
  const cov = useTween(stage.dash.coverage, 700);
  const diagHref = lead('diagnostic', { exam, stage: stage.id, from: 'programs' });

  return (
    <section className="mx mx--prog" id="programs" aria-labelledby="programs-t">
      <Head id="programs-t" eyebrow={P.eyebrow} lines={P.lines} lede={P.lede} />
      {/* anchors kept for links and the desk terminal */}
      {P.list.map((p) => <span key={p.anchor} id={p.anchor} className="pg-anchor" aria-hidden="true" />)}
      <div className="wrap">
        <div className="pg" style={{ ['--accent' as string]: prog.accent } as CSSProperties}>
          <div className="pg__ctl">
            <div className="pg__c">
              <span>{L.exam}</span>
              <Choice label={L.exam} value={exam} options={P.list.map((p) => ({ id: p.id, label: p.label, d: p.exams }))} onChange={setExam} className="mx-choice mx-choice--big" cursor="exam" />
            </div>
            <div className="pg__c">
              <span>{L.stage}</span>
              <Choice
                label={L.stage}
                value={stage.id}
                options={prog.stages.map((s) => ({ id: s.id, label: s.label }))}
                onChange={(v) => setStageBy((o) => ({ ...o, [exam]: v }))}
                className="mx-choice"
                cursor="stage"
              />
            </div>
          </div>

          <div className="pg__body">
            <div className="pg__main">
              <p className="pg__exams" key={exam}>{prog.title}<small>{prog.exams}</small></p>
              <p className="pg__k">{L.objective}</p>
              <p className="pg__obj" key={key}>{stage.objective}</p>

              <p className="pg__k">{L.roadmap}</p>
              <ol className="pg__road" key={key + 'r'}>
                {stage.roadmap.map((r, i) => (
                  <li key={r.k} style={{ ['--j' as string]: i } as CSSProperties}>
                    <i aria-hidden="true" />
                    <b>{r.k}</b>
                    <span>{r.d}</span>
                  </li>
                ))}
              </ol>

              <div className="pg__cols">
                <div>
                  <p className="pg__k">{L.approach}</p>
                  <p className="pg__t" key={key + 'a'}>{stage.mentor}</p>
                </div>
                <div>
                  <p className="pg__k">{L.practice}</p>
                  <p className="pg__t" key={exam + 'p'}>{prog.practice}</p>
                </div>
                <div>
                  <p className="pg__k">{L.testing}</p>
                  <p className="pg__t" key={exam + 't'}>{prog.testing}</p>
                </div>
                <div>
                  <p className="pg__k">{L.parents}</p>
                  <p className="pg__t" key={exam + 'pa'}>{prog.parents}</p>
                </div>
              </div>
            </div>

            <aside className="pg__dash" aria-label="Sample dashboard">
              <div className="pg__dh">
                <span>{L.dash}</span>
                <Tag>{P.sample}</Tag>
              </div>
              <p className="pg__k">{L.subjects}</p>
              <ul className="pg__subs">
                {prog.subjects.map((s) => (
                  <li key={exam + s.k} style={{ ['--w' as string]: s.w / 50 } as CSSProperties}>
                    <span>{s.k}</span>
                    <i />
                    <b>{s.w}%</b>
                  </li>
                ))}
              </ul>
              <div className="pg__stats">
                <div className="pg__ring" style={{ ['--p' as string]: cov / 100 } as CSSProperties}>
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" />
                    <circle cx="20" cy="20" r="16" pathLength={100} style={{ strokeDashoffset: 100 - cov } as CSSProperties} />
                  </svg>
                  <b>{Math.round(cov)}%</b>
                  <span>{L.coverage}</span>
                </div>
                <dl>
                  <div><dt>{L.hours}</dt><dd><Num v={stage.dash.hours} suf=" h" /></dd></div>
                  <div><dt>{L.tests}</dt><dd><Num v={stage.dash.tests} /></dd></div>
                  <div><dt>{L.focus}</dt><dd key={key + 'f'}>{stage.dash.focus}</dd></div>
                </dl>
              </div>
              <div className="pg__ctas">
                <a className="mx-btn mx-btn--ink" href={P.cta.href} data-cursor="plan">
                  <span>{P.cta.label}</span>
                  <Arrow />
                </a>
                <a className="mx-link" href={diagHref} {...ext(diagHref)} data-cursor="free">
                  {P.diag} <Arrow />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
