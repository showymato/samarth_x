'use client';
// Floating glass header: brand · JEE / NEET / Courses dropdowns · Test Series · Study Material ·
// About Us · search (command palette) · Login · Get Started. One frosted panel morphs between the
// dropdowns. Every link goes to a section of this page; nothing here invents a route.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKE, type PointerEvent as RPE } from 'react';
import { menus, links, cta, login, searchIndex, type Icon, type NavLink, type SearchItem } from '@/lib/nav';
import { scrollToTarget, site } from '@/lib/behaviors/utils';
import { openConsult } from './ui';

/* ───────── icons: one stroke weight, drawn on a 20px grid ───────── */
const ICON: Record<Icon, string> = {
  target: 'M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 3h.01',
  layers: 'M10 3.5 3.5 7 10 10.5 16.5 7 10 3.5ZM3.5 10.2 10 13.7l6.5-3.5M3.5 13.4 10 16.9l6.5-3.5',
  user: 'M10 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5.5 7c.6-2.7 2.8-4.5 5.5-4.5s4.9 1.8 5.5 4.5',
  compass: 'M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm2.6 3.9-1.4 3.8-3.8 1.4 1.4-3.8 3.8-1.4Z',
  book: 'M4 4.5c2.2-.6 4.2-.3 6 1v10.5c-1.8-1.3-3.8-1.6-6-1V4.5Zm12 0c-2.2-.6-4.2-.3-6 1v10.5c1.8-1.3 3.8-1.6 6-1V4.5Z',
  flask: 'M8 3.5h4M8.6 3.5v4.3L4.4 15a1.2 1.2 0 0 0 1 1.8h9.2a1.2 1.2 0 0 0 1-1.8l-4.2-7.2V3.5M6.4 12.5h7.2',
  spark: 'M10 3v4M10 13v4M3 10h4M13 10h4M5.4 5.4l2.2 2.2M12.4 12.4l2.2 2.2M5.4 14.6l2.2-2.2M12.4 7.6l2.2-2.2',
  grid: 'M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z',
  chart: 'M4 16.5h12M6 13.5v-3M10 13.5v-7M14 13.5V9',
  doc: 'M6 3.5h5.5L15 7v9.5H6v-13Zm5 0V7h4',
  info: 'M10 3.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 5.5v4.5M10 6.6h.01',
};
const Ico = ({ i }: { i?: Icon }) =>
  i ? (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="nv-ico">
      <path d={ICON[i]} />
    </svg>
  ) : null;
const Chevron = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true" className="nv__chev">
    <path d="M3 4.75 6 7.75l3-3" />
  </svg>
);
const ArrowR = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="nv__arrow">
    <path d="M3 8h9.5M8.5 4l4 4-4 4" />
  </svg>
);
const SearchIco = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Zm4 9.5 3.5 3.5" />
  </svg>
);
const Logo = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" className="nv__mark">
    <rect width="64" height="64" rx="18" fill="#1e1420" />
    <path d="M32 11l5.6 14.6 15.4.8-12 9.8 4 15-13-8.4-13 8.4 4-15-12-9.8 15.4-.8z" fill="#ffb8dc" />
    <circle cx="32" cy="32" r="5" fill="#8b5cf6" />
  </svg>
);

/** follow a link: scroll (via the page's own smooth scroller), pick a program if asked, open the consult sheet */
function follow(l: { href: string; select?: NavLink['select']; action?: 'consult' }) {
  if (l.action === 'consult') return openConsult({ from: 'nav-search' });
  if (l.select) window.dispatchEvent(new CustomEvent('programs:select', { detail: l.select }));
  scrollToTarget(l.href);
}

type Pos = { x: number; w: number; h: number };
const DESK = '(min-width: 1081px)';

export default function Nav() {
  const [shown, setShown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [pos, setPos] = useState<Pos | null>(null);
  const [mob, setMob] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const [search, setSearch] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const trig = useRef<Record<string, HTMLButtonElement | null>>({});
  const drop = useRef<Record<string, HTMLDivElement | null>>({});
  const timer = useRef(0);
  const list = useRef<HTMLUListElement>(null);
  const last = useRef<string | null>(null);
  useEffect(() => {
    last.current = open;
  }, [open]);

  /* entrance: after the opening sequence hands over to the hero */
  useEffect(() => {
    let t = 0;
    const check = () => {
      const loading = document.querySelector('.ld') && document.documentElement.classList.contains('is-loading');
      if (!loading && !document.querySelector('.ld:not(.is-out)')) {
        t = window.setTimeout(() => setShown(true), 120);
        return true;
      }
      return false;
    };
    if (check()) return () => clearTimeout(t);
    const id = window.setInterval(() => check() && clearInterval(id), 150);
    const fail = window.setTimeout(() => setShown(true), 7000);
    return () => [id, fail, t].forEach((x) => clearTimeout(x));
  }, []);

  /* scroll: slimmer, more opaque */
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      window.removeEventListener('scroll', on);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* place the shared glass panel under the open trigger */
  const measure = useCallback((id: string | null) => {
    if (!id) return;
    const b = bar.current, t = trig.current[id], d = drop.current[id];
    if (!b || !t || !d) return;
    const br = b.getBoundingClientRect(), tr = t.getBoundingClientRect();
    const w = d.offsetWidth, h = d.offsetHeight;
    const x = Math.max(8, Math.min(tr.left + tr.width / 2 - br.left - w / 2, br.width - w - 8));
    setPos({ x, w, h });
  }, []);
  useLayoutEffect(() => measure(open), [open, measure, scrolled]);
  useEffect(() => {
    const r = () => measure(open);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, [open, measure]);

  const close = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(null);
  }, []);
  const hoverOpen = (id: string, e: RPE) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(id), open ? 0 : 70);
  };
  const hoverClose = (e: RPE) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 180);
  };
  const keep = () => clearTimeout(timer.current);

  /* escape, outside click */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        const t = trig.current[open];
        close();
        t?.focus();
      }
    };
    const down = (e: PointerEvent) => {
      if (open && bar.current && !bar.current.contains(e.target as Node)) close();
    };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', down);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', down);
    };
  }, [open, close]);

  /* ⌘K / Ctrl K / "/" opens search */
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest?.('input,textarea,[contenteditable="true"]');
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setMob(false);
        close();
        setSearch(true);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [close]);

  /* mobile sheet: lock the page behind it */
  useEffect(() => {
    if (!mob) return;
    site.lenis?.stop();
    document.documentElement.classList.add('nv-locked');
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMob(false);
    const mq = window.matchMedia(DESK);
    const wide = () => mq.matches && setMob(false);
    window.addEventListener('keydown', key);
    mq.addEventListener('change', wide);
    return () => {
      site.lenis?.start();
      document.documentElement.classList.remove('nv-locked');
      window.removeEventListener('keydown', key);
      mq.removeEventListener('change', wide);
    };
  }, [mob]);

  /* soft highlight that slides behind the hovered item */
  const hl = (e: RPE<HTMLElement>) => {
    const ul = list.current;
    if (!ul || !bar.current || e.pointerType !== 'mouse') return;
    const a = bar.current.getBoundingClientRect(), r = e.currentTarget.getBoundingClientRect();
    ul.style.setProperty('--hx', `${r.left - a.left}px`);
    ul.style.setProperty('--hw', `${r.width}px`);
    ul.classList.add('is-hl');
  };
  const hlOut = () => list.current?.classList.remove('is-hl');

  /* trigger keyboard: ↓ opens and moves into the panel */
  const trigKey = (id: string) => (e: RKE<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(id);
      requestAnimationFrame(() => drop.current[id]?.querySelector<HTMLElement>('a,button')?.focus());
    }
  };
  /* inside a panel: ↑/↓ move between links */
  const panelKey = (e: RKE<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('a,button'));
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
  };

  /* magnetic Get Started */
  const mag = (e: RPE<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
    e.currentTarget.style.setProperty('--mx', `${(dx * 5).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(dy * 3).toFixed(1)}px`);
  };
  const magOut = (e: RPE<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--mx', '0px');
    e.currentTarget.style.setProperty('--my', '0px');
  };

  const go = (l: NavLink) => () => {
    if (l.select) window.dispatchEvent(new CustomEvent('programs:select', { detail: l.select }));
    close();
    setMob(false);
  };

  const Item = ({ l }: { l: NavLink }) => (
    <a className="nvd__a" href={l.href} onClick={go(l)} data-cursor="go">
      <span className="nvd__i"><Ico i={l.icon} /></span>
      <span className="nvd__t">
        <b>{l.label}</b>
        {l.d && <small>{l.d}</small>}
      </span>
    </a>
  );

  const state = `nv${shown ? ' is-in' : ''}${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}${open && last.current && last.current !== open ? ' is-switch' : ''}${mob ? ' is-mob' : ''}`;

  return (
    <>
      <header className={state}>
        <div className="nv__bar" ref={bar} onPointerLeave={hoverClose} onPointerEnter={keep}>
          <a className="nv__brand" href="#top" aria-label="SamarthX, back to top" data-cursor="top" onClick={() => { close(); setMob(false); }}>
            <Logo />
            <span className="nv__word">samarth<b>x</b></span>
          </a>

          <nav className="nv__nav" aria-label="Main">
            <ul className="nv__list" ref={list} onPointerLeave={hlOut}>
              <li aria-hidden="true" className="nv__hl" />
              {menus.map((m) => (
                <li key={m.id} className="nv__li">
                  <button
                    ref={(el) => { trig.current[m.id] = el; }}
                    type="button"
                    className={open === m.id ? 'nv__item is-on' : 'nv__item'}
                    aria-expanded={open === m.id}
                    aria-controls={`nvd-${m.id}`}
                    onClick={() => setOpen((o) => (o === m.id ? null : m.id))}
                    onPointerEnter={(e) => { hl(e); hoverOpen(m.id, e); }}
                    onKeyDown={trigKey(m.id)}
                    data-cursor="open"
                  >
                    {m.label}
                    <Chevron />
                  </button>
                  <div
                    id={`nvd-${m.id}`}
                    ref={(el) => { drop.current[m.id] = el; }}
                    className={`nvd nvd--${m.id}${open === m.id ? ' is-on' : ''}`}
                    style={pos && open === m.id ? ({ ['--x' as string]: `${pos.x}px` } as CSSProperties) : undefined}
                    onKeyDown={panelKey}
                    onPointerEnter={keep}
                    inert={open !== m.id}
                  >
                    <div className="nvd__groups">
                      {m.groups.map((g) => (
                        <div className="nvd__g" key={g.h}>
                          <p className="nvd__h">{g.h}</p>
                          {g.links.map((l) => <Item key={l.label} l={l} />)}
                        </div>
                      ))}
                    </div>
                    {m.foot && (
                      <a className="nvd__foot" href={m.foot.href} onClick={go({ label: m.foot.label, href: m.foot.href })} data-cursor="go">
                        <span>
                          <b>{m.foot.label}</b>
                          <small>{m.foot.d}</small>
                        </span>
                        <ArrowR />
                      </a>
                    )}
                  </div>
                </li>
              ))}
              {links.map((l) => (
                <li key={l.label} className="nv__li">
                  <a className="nv__item" href={l.href} onPointerEnter={(e) => { hl(e); hoverClose(e); }} onClick={go(l)} data-cursor="go">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nv__end">
            <button type="button" className="nv__search" onClick={() => setSearch(true)} aria-label="Search the site (Ctrl K)" data-cursor="search">
              <SearchIco />
            </button>
            <div className="nv__li nv__li--login">
              <button
                ref={(el) => { trig.current.login = el; }}
                type="button"
                className={open === 'login' ? 'nv__login is-on' : 'nv__login'}
                aria-expanded={open === 'login'}
                aria-controls="nvd-login"
                onClick={() => setOpen((o) => (o === 'login' ? null : 'login'))}
                onKeyDown={trigKey('login')}
                data-cursor="login"
              >
                {login.label}
              </button>
              <div
                id="nvd-login"
                ref={(el) => { drop.current.login = el; }}
                className={`nvd nvd--login${open === 'login' ? ' is-on' : ''}`}
                style={pos && open === 'login' ? ({ ['--x' as string]: `${pos.x}px` } as CSSProperties) : undefined}
                onKeyDown={panelKey}
                inert={open !== 'login'}
              >
                <p className="nvd__lt">{login.title}</p>
                <p className="nvd__lb">{login.body}</p>
                <button type="button" className="nvd__lbtn" onClick={() => { close(); openConsult({ from: 'nav-login' }); }}>
                  {login.primary} <ArrowR />
                </button>
                <a className="nvd__llink" href={login.secondary.href} onClick={close}>{login.secondary.label}</a>
              </div>
            </div>
            <a className="nv__cta" href={cta.href} onPointerMove={mag} onPointerLeave={magOut} onClick={() => { close(); setMob(false); }} data-cursor="start">
              <span>{cta.label}</span>
              <ArrowR />
            </a>
            <button type="button" className="nv__burger" aria-expanded={mob} aria-controls="nv-mob" aria-label={mob ? 'Close menu' : 'Open menu'} onClick={() => setMob((m) => !m)}>
              <i /><i />
            </button>
          </div>

          {/* the one frosted panel that morphs between dropdowns */}
          <span
            className="nv__glass"
            aria-hidden="true"
            style={pos ? ({ ['--x' as string]: `${pos.x}px`, ['--w' as string]: `${pos.w}px`, ['--h' as string]: `${pos.h}px` } as CSSProperties) : undefined}
          />
        </div>

        {/* mobile sheet */}
        <div className="nvm" id="nv-mob" inert={!mob} data-lenis-prevent="">
          <div className="nvm__in">
            {menus.map((m) => (
              <div className={acc === m.id ? 'nvm__acc is-on' : 'nvm__acc'} key={m.id}>
                <button type="button" className="nvm__h" aria-expanded={acc === m.id} aria-controls={`nvm-${m.id}`} onClick={() => setAcc((a) => (a === m.id ? null : m.id))}>
                  {m.label}
                  <Chevron />
                </button>
                <div className="nvm__body" id={`nvm-${m.id}`}>
                  <div className="nvm__clip">
                    {m.groups.map((g) => (
                      <div key={g.h} className="nvm__g">
                        <p className="nvd__h">{g.h}</p>
                        {g.links.map((l) => <Item key={l.label} l={l} />)}
                      </div>
                    ))}
                    {m.foot && (
                      <a className="nvd__foot" href={m.foot.href} onClick={go({ label: m.foot.label, href: m.foot.href })}>
                        <span><b>{m.foot.label}</b><small>{m.foot.d}</small></span>
                        <ArrowR />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {links.map((l) => (
              <a key={l.label} className="nvm__link" href={l.href} onClick={go(l)}>
                {l.label}
                <ArrowR />
              </a>
            ))}
            <div className="nvm__foot">
              <button type="button" className="nvm__btn" onClick={() => { setMob(false); setSearch(true); }}>
                <SearchIco /> Search
              </button>
              <button type="button" className="nvm__btn" onClick={() => { setMob(false); openConsult({ from: 'nav-login' }); }}>
                {login.label}
              </button>
            </div>
            <p className="nvm__note">{login.body}</p>
          </div>
        </div>
      </header>
      <button type="button" className={mob ? 'nv-scrim is-on' : 'nv-scrim'} aria-hidden="true" tabIndex={-1} onClick={() => setMob(false)} />
      <Search open={search} onClose={() => setSearch(false)} />
    </>
  );
}

/* ───────────────────────── command palette ───────────────────────── */
const KIND: Record<SearchItem['kind'], string> = { action: 'start', section: 'on this page', program: 'programs', question: 'questions' };

function score(it: SearchItem, q: string) {
  const label = it.label.toLowerCase();
  const hay = `${label} ${it.hint} ${it.keys ?? ''}`.toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.every((w) => hay.includes(w))) return -1;
  return (label.startsWith(q) ? 6 : 0) + (label.includes(q) ? 4 : 0) + words.filter((w) => label.includes(w)).length * 2 + (it.kind === 'action' ? 1 : 0);
}

function Mark({ t, q }: { t: string; q: string }) {
  const w = q.trim().split(/\s+/)[0];
  if (!w) return <>{t}</>;
  const i = t.toLowerCase().indexOf(w.toLowerCase());
  if (i < 0) return <>{t}</>;
  return (
    <>
      {t.slice(0, i)}
      <mark>{t.slice(i, i + w.length)}</mark>
      {t.slice(i + w.length)}
    </>
  );
}

function Search({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [k, setK] = useState(0);
  const query = q.trim().toLowerCase();
  const results = query
    ? searchIndex.map((it) => ({ it, s: score(it, query) })).filter((r) => r.s >= 0).sort((a, b) => b.s - a.s).slice(0, 8).map((r) => r.it)
    : searchIndex.filter((it) => it.kind !== 'question').slice(0, 7);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) {
      setQ('');
      setK(0);
      d.showModal();
      site.lenis?.stop();
      requestAnimationFrame(() => input.current?.focus());
    }
    if (!open && d.open) d.close();
  }, [open]);

  const pick = (it: SearchItem) => {
    onClose();
    // let the dialog close (and the page unlock) before scrolling
    window.setTimeout(() => follow(it), 40);
  };

  return (
    <dialog
      ref={dlg}
      className="nvk"
      aria-label="Search SamarthX"
      data-lenis-prevent=""
      onClose={() => {
        site.lenis?.start();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="nvk__in">
        <div className="nvk__field">
          <SearchIco />
          <input
            ref={input}
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setK(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setK((x) => Math.min(x + 1, results.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setK((x) => Math.max(x - 1, 0)); }
              if (e.key === 'Enter' && results[k]) { e.preventDefault(); pick(results[k]); }
            }}
            placeholder="search programs, mentors, pricing, questions…"
            aria-label="Search"
            aria-controls="nvk-list"
            aria-activedescendant={results[k] ? `nvk-${k}` : undefined}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="nvk__list" id="nvk-list" role="listbox" aria-label="Results">
          {results.length === 0 && <li className="nvk__empty">nothing yet for “{q}”. try “dropper”, “refund” or “parents”.</li>}
          {results.map((it, i) => (
            <li
              key={it.label + i}
              id={`nvk-${i}`}
              role="option"
              aria-selected={i === k}
              className={i === k ? 'nvk__it is-on' : 'nvk__it'}
              onPointerMove={() => setK(i)}
              onClick={() => pick(it)}
            >
              <span className="nvk__k">{KIND[it.kind]}</span>
              <span className="nvk__t">
                <b><Mark t={it.label} q={q} /></b>
                <small>{it.hint}</small>
              </span>
              <span className="nvk__go" aria-hidden="true">↵</span>
            </li>
          ))}
        </ul>
        <p className="nvk__foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>ctrl</kbd><kbd>k</kbd> anytime</span>
        </p>
      </div>
    </dialog>
  );
}
