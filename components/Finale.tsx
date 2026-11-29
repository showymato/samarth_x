'use client';
// #consult: the last word before the footer. Two paths draw in and cross: the brand's x,
// the same motif as the opening sequence.
import { useEffect, useRef, useState } from 'react';
import { finale as F } from '@/lib/mentorship';
import { Lines, ConsultButton, Arrow } from './ui';

export default function Finale() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className={on ? 'fin is-on' : 'fin'} id="consult" aria-labelledby="consult-t" ref={ref}>
      <div className="wrap">
        <div className="fin__card">
          <svg className="fin__x" viewBox="0 0 600 400" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
            <path className="fin__p fin__p--a" d="M-20 380 C 140 340, 220 260, 300 200 S 470 50, 620 20" pathLength={1} />
            <path className="fin__p fin__p--b" d="M-20 30 C 120 60, 230 140, 300 200 S 460 350, 620 384" pathLength={1} />
            <circle className="fin__dot" cx="300" cy="200" r="7" />
          </svg>
          <div className="fin__in">
            <span className="eyebrow">{F.eyebrow}</span>
            <Lines id="consult-t" lines={F.lines} className="sec-title fin__t" />
            <p className="fin__lede">{F.lede}</p>
            <div className="fin__ctas">
              <ConsultButton detail={{ from: 'final' }} className="mx-btn mx-btn--lime" cursor="book">{F.primary}</ConsultButton>
              <a className="mx-btn mx-btn--ghost" href={F.secondary.href} data-cursor="plan">
                <span>{F.secondary.label}</span>
                <Arrow />
              </a>
              <ConsultButton detail={{ who: 'parent', from: 'final-parent' }} className="mx-link mx-link--inv" cursor="call">{F.parent}</ConsultButton>
            </div>
            <ol className="fin__steps">
              {F.steps.map((s, i) => (
                <li key={s.k}>
                  <i>{i + 1}</i>
                  <b>{s.k}</b>
                  <span>{s.d}</span>
                </li>
              ))}
            </ol>
            <p className="fin__promise">{F.promise}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
