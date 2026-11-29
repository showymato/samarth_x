'use client';
// #mentors: an editorial, draggable gallery of ILLUSTRATIVE mentor profiles.
// Filters animate with FLIP (cards that stay glide to their new place; new ones settle in).
import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE } from 'react';
import { mentors as m, type Mentor, type MentorTag } from '@/lib/mentorship';
import { useReducedMotion } from '@/lib/hooks';
import { Head, ConsultButton } from './ui';

const Glyph = ({ g }: { g: Mentor['glyph'] }) => {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const };
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {g === 'pendulum' && (<g {...p}><path d="M20 18h80" /><path d="M60 18 38 86" /><circle cx="36" cy="92" r="10" /><path d="M60 18v74" strokeDasharray="2 4" /><path d="M36 100c8 6 40 6 48 0" strokeDasharray="2 4" /></g>)}
      {g === 'ring' && (<g {...p}><path d="M60 22 93 41v38L60 98 27 79V41z" /><path d="M60 32 84 46v28L60 88 36 74V46z" strokeDasharray="3 4" /><path d="M93 41l14-8M27 79l-14 8" /></g>)}
      {g === 'integral' && (<g {...p}><path d="M72 18c-10-4-16 4-16 14v56c0 10-6 18-16 14" /><path d="M78 56h22M78 70h22" /><circle cx="30" cy="40" r="3" /><path d="M20 98h80" strokeDasharray="2 4" /></g>)}
      {g === 'helix' && (<g {...p}><path d="M40 14c40 16 40 30 0 46s-40 30 0 46" /><path d="M80 14c-40 16-40 30 0 46s40 30 0 46" /><path d="M46 24h28M48 52h24M46 82h28" /></g>)}
      {g === 'compass' && (<g {...p}><circle cx="60" cy="60" r="38" /><path d="M60 30l8 30-8 30-8-30z" /><path d="M60 14v8M60 98v8M14 60h8M98 60h8" /></g>)}
    </svg>
  );
};

function Portrait({ p }: { p: Mentor }) {
  return (
    <div className="mt-por" aria-hidden="true">
      <span className="mt-por__g"><Glyph g={p.glyph} /></span>
      <span className="mt-por__i">{p.initials}</span>
      <span className="mt-por__s">{p.subject}</span>
    </div>
  );
}

export default function Mentors() {
  const reduce = useReducedMotion();
  const [f, setF] = useState<'all' | MentorTag>('all');
  const [open, setOpen] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const rects = useRef(new Map<string, DOMRect>());
  const list = m.people.filter((p) => f === 'all' || p.tags.includes(f));
  const count = (id: 'all' | MentorTag) => (id === 'all' ? m.people.length : m.people.filter((p) => p.tags.includes(id)).length);

  // FLIP: capture positions before a change, then play from the old to the new position
  const snap = () => {
    rects.current.clear();
    track.current?.querySelectorAll<HTMLElement>('[data-mid]').forEach((el) => rects.current.set(el.dataset.mid!, el.getBoundingClientRect()));
  };
  useLayoutEffect(() => {
    const el = track.current;
    if (!el || reduce || rects.current.size === 0) return;
    el.querySelectorAll<HTMLElement>('[data-mid]').forEach((card) => {
      const a = rects.current.get(card.dataset.mid!);
      const b = card.getBoundingClientRect();
      if (a) {
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) card.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' });
      } else {
        card.animate([{ opacity: 0, transform: 'translateY(18px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)', delay: 80 });
      }
    });
    rects.current.clear();
  }, [f, open, reduce]);

  const choose = (id: 'all' | MentorTag) => {
    snap();
    setOpen(null);
    setF(id);
    track.current?.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  const toggle = (id: string) => {
    snap();
    setOpen((o) => (o === id ? null : id));
  };

  // mouse drag to scroll (touch already scrolls natively)
  const drag = useRef<{ x: number; l: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const down = (e: RPE<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('button,a')) return;
    drag.current = { x: e.clientX, l: e.currentTarget.scrollLeft, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: RPE<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    e.currentTarget.scrollLeft = d.l - dx;
  };
  const up = (e: RPE<HTMLDivElement>) => {
    if (drag.current) {
      dragged.current = drag.current.moved;
      e.currentTarget.releasePointerCapture(e.pointerId);
      window.setTimeout(() => (dragged.current = false), 0);
    }
    drag.current = null;
  };
  const nudge = (dir: number) => track.current?.scrollBy({ left: dir * Math.min(420, track.current.clientWidth * 0.8), behavior: reduce ? 'auto' : 'smooth' });

  // portrait parallax: a CSS variable, no re-render
  const tilt = (e: RPE<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section className="mx mx--mentors" id="mentors" aria-labelledby="mentors-t">
      <Head id="mentors-t" eyebrow={m.eyebrow} lines={m.lines} lede={m.lede} />
      <div className="wrap">
        <div className="mt-bar">
          <div className="mt-filters" role="toolbar" aria-label="Filter mentors">
            {m.filters.map((x) => (
              <button key={x.id} type="button" className={f === x.id ? 'pill is-on' : 'pill'} aria-pressed={f === x.id} onClick={() => choose(x.id)} data-cursor="filter">
                {x.label}
                <sup>{count(x.id)}</sup>
              </button>
            ))}
          </div>
          <div className="mt-nav">
            <button type="button" className="xbtn" onClick={() => nudge(-1)} aria-label="Previous mentors">←</button>
            <button type="button" className="xbtn" onClick={() => nudge(1)} aria-label="Next mentors">→</button>
          </div>
        </div>
      </div>
      <div
        className="mt-track"
        ref={track}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClickCapture={(e) => {
          if (dragged.current) e.stopPropagation();
        }}
        data-cursor="drag"
        tabIndex={0}
        role="region"
        aria-label="Mentor profiles. Use the arrow keys or drag to scroll."
      >
        {list.map((p, i) => {
          const isOpen = open === p.id;
          return (
            <article
              key={p.id}
              data-mid={p.id}
              className={isOpen ? 'mt is-open' : 'mt'}
              style={{ ['--tone' as string]: p.tone, ['--i' as string]: i } as CSSProperties}
              onPointerMove={tilt}
              aria-labelledby={`${p.id}-n`}
            >
              <div className="mt__main">
                <Portrait p={p} />
                <div className="mt__info">
                  <p className="mt__lab">illustrative profile</p>
                  <h3 className="mt__n" id={`${p.id}-n`}>{p.name}</h3>
                  <p className="mt__sub">{p.subject}</p>
                  <dl className="mt__dl">
                    <div><dt>background</dt><dd>{p.background}</dd></div>
                    <div><dt>experience</dt><dd>{p.years}</dd></div>
                    <div><dt>specialises in</dt><dd>{p.focus}</dd></div>
                  </dl>
                  <blockquote className="mt__q">“{p.philosophy}”</blockquote>
                  <button type="button" className="mt__open" onClick={() => toggle(p.id)} aria-expanded={isOpen} aria-controls={`${p.id}-x`} data-cursor={isOpen ? 'close' : 'open'}>
                    {isOpen ? m.close : m.open} <i aria-hidden="true">{isOpen ? '−' : '+'}</i>
                  </button>
                </div>
              </div>
              <div className="mt__more" id={`${p.id}-x`} hidden={!isOpen}>
                <p className="mt__k">how they mentor</p>
                <ul>
                  {p.how.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <p className="mt__k">your first two weeks</p>
                <p className="mt__fw note">{p.firstWeeks}</p>
                <ConsultButton detail={{ focus: `${p.subject} mentor`, from: 'mentors' }}>{m.consult}</ConsultButton>
                <p className="mt__cn">{m.consultNote}</p>
              </div>
            </article>
          );
        })}
        <span className="mt-end" aria-hidden="true" />
      </div>
      <p className="sr-only" aria-live="polite">{list.length} mentor profiles shown</p>
      <p className="wrap mt-disc">
        <span className="mx-tag">illustrative</span> {m.disclaimer}
      </p>
    </section>
  );
}
