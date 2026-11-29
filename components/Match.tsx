'use client';
// #match: four questions → a suggested mentoring approach. Runs entirely in the browser,
// sends nothing, and says plainly that a person does the real matching after a consultation.
import { useRef, useState, type CSSProperties } from 'react';
import { match as M, type Challenge } from '@/lib/mentorship';
import { Head, Choice, ConsultButton, Arrow, ext } from './ui';

type Ans = { exam: string | null; stage: string | null; ch: Challenge | null };

export default function Match() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Ans>({ exam: null, stage: null, ch: null });
  const panel = useRef<HTMLDivElement>(null);

  const go = (n: number) => {
    setStep(n);
    // keep keyboard users in the flow
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('[role="radio"][tabindex="0"], button, a')?.focus({ preventScroll: true }));
  };
  const examL = M.exams.find((e) => e.id === a.exam)?.label;
  const stages = a.exam ? M.stagesByExam[a.exam] : [];
  const stageL = stages.find((s) => s.id === a.stage)?.label;
  const chL = M.challenges.find((c) => c.id === a.ch)?.label;
  const res = a.ch ? M.results[a.ch] : null;

  return (
    <section className="mx mx--match" id="match" aria-labelledby="match-t">
      <Head id="match-t" eyebrow={M.eyebrow} lines={M.lines} lede={M.lede} />
      <div className="wrap">
        <div className="mtc" data-step={step}>
          <ol className="mtc__steps" aria-label="Progress">
            {M.steps.map((s, i) => (
              <li key={s} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}>
                <i>{i < step ? '✓' : i + 1}</i>
                <span>{s}</span>
              </li>
            ))}
            <li className="mtc__bar" aria-hidden="true" style={{ ['--p' as string]: step / 3 } as CSSProperties} />
          </ol>

          <div className="mtc__body">
            <div className="mtc__q" ref={panel} aria-live="polite">
              {step === 0 && (
                <div className="mtc__pane" key="0">
                  <h3>What are you preparing for?</h3>
                  <Choice
                    label="Target exam"
                    value={a.exam}
                    options={M.exams.map((e) => ({ id: e.id, label: e.label, d: e.d }))}
                    onChange={(v) => {
                      setA({ exam: v, stage: null, ch: a.ch });
                      go(1);
                    }}
                    className="mx-choice mx-choice--tiles"
                  />
                </div>
              )}
              {step === 1 && (
                <div className="mtc__pane" key="1">
                  <h3>Where are you right now?</h3>
                  <Choice
                    label="Academic stage"
                    value={a.stage}
                    options={stages}
                    onChange={(v) => {
                      setA((p) => ({ ...p, stage: v }));
                      go(2);
                    }}
                    className="mx-choice mx-choice--tiles"
                  />
                  <button type="button" className="mtc__back" onClick={() => go(0)}>← {M.back}</button>
                </div>
              )}
              {step === 2 && (
                <div className="mtc__pane" key="2">
                  <h3>What feels hardest at the moment?</h3>
                  <Choice
                    label="Biggest challenge"
                    value={a.ch}
                    options={M.challenges.map((c) => ({ id: c.id, label: <><i aria-hidden="true">{c.icon}</i> {c.label}</> }))}
                    onChange={(v) => {
                      setA((p) => ({ ...p, ch: v }));
                      go(3);
                    }}
                    className="mx-choice mx-choice--tiles mx-choice--six"
                  />
                  <button type="button" className="mtc__back" onClick={() => go(1)}>← {M.back}</button>
                </div>
              )}
              {step === 3 && res && (
                <div className="mtc__pane mtc__res" key={'3' + a.ch}>
                  <p className="mtc__k">suggested approach</p>
                  <h3>{res.title}</h3>
                  <p className="mtc__ap">{res.approach}</p>
                  <div className="mtc__spec">
                    <span>mentor specialisation</span>
                    {res.spec.map((s) => <b key={s}>{s}</b>)}
                    {examL && a.exam !== 'unsure' && <b>{examL}</b>}
                  </div>
                  <ol className="mtc__weeks">
                    {res.weeks.map((w, i) => <li key={w} style={{ ['--j' as string]: i } as CSSProperties}>{w}</li>)}
                  </ol>
                  <div className="mtc__ctas">
                    <ConsultButton detail={{ exam: examL && a.exam !== 'unsure' ? examL : 'not sure', focus: chL ?? '', from: 'match' }}>{M.consult}</ConsultButton>
                    <a className="mx-link" href={res.offer.href} {...ext(res.offer.href)} data-cursor="start">
                      or start with: {res.offer.label} <Arrow />
                    </a>
                  </div>
                  <p className="mtc__honest">{M.honest}</p>
                  <button type="button" className="mtc__back" onClick={() => { setA({ exam: null, stage: null, ch: null }); go(0); }}>↺ {M.restart}</button>
                </div>
              )}
            </div>

            <aside className="mtc__profile" aria-label={M.profile}>
              <p className="mtc__ph">
                <span className="dots3" aria-hidden="true"><i /><i /><i /></span>
                {M.profile}
              </p>
              <ul>
                {[
                  ['exam', examL],
                  ['stage', stageL],
                  ['challenge', chL],
                ].map(([k, v]) => (
                  <li key={k} className={v ? 'is-set' : ''}>
                    <span>{k}</span>
                    <b key={v ?? 'x'}>{v ?? '—'}</b>
                  </li>
                ))}
              </ul>
              <p className="mtc__note note">{res ? 'that’s a starting point. a mentor makes it yours.' : M.empty}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
