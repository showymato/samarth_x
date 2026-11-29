'use client';
// One consultation sheet for the whole page. Any section opens it with openConsult({...prefill}).
// It collects nothing itself: it builds the existing WhatsApp / lead-form links from the answers.
import { useEffect, useRef, useState } from 'react';
import { consult as c } from '@/lib/mentorship';
import { brand, channels, BOOK } from '@/lib/content';

// "#book-<offer>" links (any CTA whose form / WhatsApp isn't set up yet) open this sheet
const OFFERS: Record<string, string> = {
  diagnostic: 'the free diagnostic test', scholarship: 'the scholarship test', trial: 'the ₹1 trial', mock99: 'a mock + mentor review',
  blueprint: 'an exam strategy blueprint', companion: 'the coaching companion', challenge: 'the 7-day consistency challenge',
  'plan-monthly': 'the monthly plan', 'plan-quarterly': 'the quarterly plan', 'plan-annual': 'the annual plan', call: 'a call with a mentor',
};
const offerLabel = (o: string) => OFFERS[o] ?? (o.startsWith('addon-') ? `the ${o.slice(6).replace(/-/g, ' ')} add-on` : '');
import { Choice, Arrow } from './ui';
import { site } from '@/lib/behaviors/utils';

type A = { who: string; exam: string; stage: string; time: string; focus: string; note: string; from: string };
const blank: A = { who: 'student', exam: 'JEE', stage: 'class 11', time: 'evening', focus: '', note: '', from: 'page' };

export default function Consult() {
  const ref = useRef<HTMLDialogElement>(null);
  const [a, setA] = useState<A>(blank);
  const set = (k: keyof A) => (v: string) => setA((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<Partial<A>>).detail || {};
      setA({ ...blank, ...d });
      const el = ref.current;
      if (el && !el.open) el.showModal();
      document.documentElement.classList.add('is-consult');
      site.lenis?.stop();
    };
    // capture phase, so the page's own #anchor scrolling never sees these links
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="' + BOOK + '"]');
      if (!a || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const offer = a.getAttribute('href')!.slice(BOOK.length + 1);
      const focus = offerLabel(offer);
      window.dispatchEvent(new CustomEvent('consult:open', { detail: { from: offer || 'link', ...(focus ? { focus } : {}) } }));
    };
    window.addEventListener('consult:open', onOpen);
    window.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('consult:open', onOpen);
      window.removeEventListener('click', onClick, true);
    };
  }, []);

  const close = () => ref.current?.close();
  const params: Record<string, string> = { who: a.who, exam: a.exam, stage: a.stage, time: a.time, from: a.from };
  if (a.focus) params.focus = a.focus;
  if (a.note) params.note = a.note.slice(0, 280);

  return (
    <dialog
      ref={ref}
      className="cx"
      aria-labelledby="cx-t"
      data-lenis-prevent=""
      onClose={() => {
        document.documentElement.classList.remove('is-consult');
        site.lenis?.start();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="cx__in">
        <div className="cx__top">
          <p className="cx__k">{a.who === 'parent' ? 'for parents · free' : 'free · 15 minutes'}</p>
          <button type="button" className="cx__x" onClick={close} aria-label={c.close}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <h2 id="cx-t" className="cx__t">{c.title}</h2>
        <p className="cx__sub">{c.sub}</p>
        {a.focus && <p className="cx__focus">about: <b>{a.focus}</b></p>}
        <div className="cx__fields">
          <div className="cx__f">
            <span>{c.who.label}</span>
            <Choice label={c.who.label} value={a.who} options={c.who.options} onChange={set('who')} className="mx-choice mx-choice--sm" />
          </div>
          <div className="cx__f">
            <span>{c.exam.label}</span>
            <Choice label={c.exam.label} value={a.exam} options={c.exam.options} onChange={set('exam')} className="mx-choice mx-choice--sm" />
          </div>
          <div className="cx__f">
            <span>{c.stage.label}</span>
            <Choice label={c.stage.label} value={a.stage} options={c.stage.options} onChange={set('stage')} className="mx-choice mx-choice--sm" />
          </div>
          <div className="cx__f">
            <span>{c.time.label}</span>
            <Choice label={c.time.label} value={a.time} options={c.time.options} onChange={set('time')} className="mx-choice mx-choice--sm" />
          </div>
          <label className="cx__f cx__f--note">
            <span>{c.noteLabel}</span>
            <textarea rows={2} maxLength={280} value={a.note} placeholder={c.notePlaceholder} onChange={(e) => set('note')(e.target.value)} />
          </label>
        </div>
        <div className="cx__ctas">
          {channels.whatsapp && (
            <a className="mx-btn mx-btn--ink" href={c.whatsappHref(params)} target="_blank" rel="noopener" onClick={close}>
              <span>{c.whatsapp}</span>
              <Arrow />
            </a>
          )}
          {channels.form && (
            <a className={channels.whatsapp ? 'mx-link' : 'mx-btn mx-btn--ink'} href={c.formHref(params)} target="_blank" rel="noopener" onClick={close}>
              <span>{channels.whatsapp ? c.form : c.formOnly}</span> <Arrow />
            </a>
          )}
          {channels.phone && (
            <a className="mx-link" href={brand.phoneHref}>
              {c.call} {brand.phone}
            </a>
          )}
          {channels.email && !channels.whatsapp && !channels.form && (
            <a className="mx-link" href={`mailto:${brand.email}?subject=${encodeURIComponent(c.title)}&body=${encodeURIComponent(c.message(params))}`}>
              {c.email} <Arrow />
            </a>
          )}
        </div>
        {!channels.whatsapp && !channels.form && !channels.phone && !channels.email && (
          <div className="cx__soon" role="status">
            <b>{c.soonTitle}</b>
            <span>{c.soon}</span>
          </div>
        )}
        <p className="cx__priv">{c.privacy}</p>
      </div>
    </dialog>
  );
}
