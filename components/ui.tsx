'use client';
// Shared pieces for the mentorship sections. Titles use the page's existing split-line reveal
// ([data-split] + .sl, driven by lib/behaviors/scroll.ts), one mask per line.
import type { ReactNode } from 'react';

export type Line = string | { serif: string };
const lineText = (l: Line) => (typeof l === 'string' ? l : l.serif);

export function Lines({ id, lines, className = 'sec-title' }: { id: string; lines: Line[]; className?: string }) {
  return (
    <h2 id={id} className={className} data-split="" aria-label={lines.map(lineText).join(' ')}>
      {lines.map((l, i) => (
        <div className="sl-mask" aria-hidden="true" key={i} style={{ position: 'relative', display: 'block', overflow: 'clip' }}>
          <div className="sl" style={{ position: 'relative', display: 'block' }}>
            {typeof l === 'string' ? l : <span className="serif">{l.serif}</span>}
          </div>
        </div>
      ))}
    </h2>
  );
}

export function Head({ id, eyebrow, lines, lede, aside }: { id: string; eyebrow: string; lines: Line[]; lede: ReactNode; aside?: ReactNode }) {
  return (
    <>
      <div className="wrap work__head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <Lines id={id} lines={lines} />
        </div>
        {aside}
      </div>
      <p className="wrap sec-lede work__lede" data-reveal="">
        {lede}
      </p>
    </>
  );
}

export const Tag = ({ children }: { children: ReactNode }) => <span className="mx-tag">{children}</span>;

export const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ext = (href: string) => (href.startsWith('#') || href.startsWith('tel:') || href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' });

/** opens the single consultation sheet mounted on the page (components/Consult.tsx) */
export function openConsult(detail: Record<string, string> = {}) {
  window.dispatchEvent(new CustomEvent('consult:open', { detail }));
}

export function ConsultButton({ children, detail, className = 'mx-btn mx-btn--ink', cursor = 'talk' }: { children: ReactNode; detail?: Record<string, string>; className?: string; cursor?: string }) {
  return (
    <button type="button" className={className} onClick={() => openConsult(detail)} data-cursor={cursor} aria-haspopup="dialog">
      <span>{children}</span>
      <Arrow />
    </button>
  );
}

/** keyboard-friendly radio row used by several sections */
export function Choice<T extends string>({
  label, value, options, onChange, className = 'mx-choice', cursor = 'pick',
}: {
  label: string; value: T | null; options: { id: T; label: ReactNode; d?: ReactNode }[]; onChange: (v: T) => void; className?: string; cursor?: string;
}) {
  const idx = Math.max(0, options.findIndex((o) => o.id === value));
  const move = (el: HTMLElement, d: number) => {
    const n = (idx + d + options.length) % options.length;
    onChange(options[n].id);
    el.querySelectorAll<HTMLButtonElement>('[role="radio"]')[n]?.focus();
  };
  return (
    <div
      className={className}
      role="radiogroup"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(e.currentTarget, 1); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(e.currentTarget, -1); }
      }}
    >
      {options.map((o, i) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on || (value === null && i === 0) ? 0 : -1}
            className={on ? 'is-on' : undefined}
            onClick={() => onChange(o.id)}
            data-cursor={cursor}
          >
            <b>{o.label}</b>
            {o.d && <small>{o.d}</small>}
          </button>
        );
      })}
    </div>
  );
}
