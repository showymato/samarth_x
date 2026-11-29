'use client';
// #parents: the same week, two audiences. Each tile keeps its place and flips its meaning.
import { useState, type CSSProperties } from 'react';
import { parents as P } from '@/lib/mentorship';
import { Head, Tag, ConsultButton, Arrow } from './ui';
import { Segmented } from './StartCards';

type V = (typeof P.views)[number]['id'];

export default function Parents() {
  const [v, setV] = useState<V>('parent');
  return (
    <section className="mx mx--par" id="parents" aria-labelledby="parents-t">
      <Head id="parents-t" eyebrow={P.eyebrow} lines={P.lines} lede={P.lede} />
      <div className="wrap par">
        <div className={`pv pv--${v}`}>
          <div className="pv__bar">
            <Segmented label="Choose a perspective" value={v} options={P.views.map((x) => ({ id: x.id, label: x.label }))} onChange={setV} />
            <Tag>{P.sample}</Tag>
          </div>
          <p className="pv__who" key={v} aria-live="polite">
            {v === 'parent' ? 'Aarav’s week, as a parent sees it · week 14' : 'your week · week 14'}
          </p>
          <ul className="pv__grid">
            {P.tiles.map((t, i) => {
              const x = t[v];
              return (
                <li key={t.k} className={`pv__t pv__t--${t.k}`} style={{ ['--j' as string]: i } as CSSProperties}>
                  <div className="pv__face" key={v}>
                    <span className="pv__h">{x.h}</span>
                    <b className="pv__v">{x.v}</b>
                    <span className="pv__d">{x.d}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="par__side">
          <ul className="par__list">
            {P.list.map((l) => (
              <li key={l} data-reveal="">{l}</li>
            ))}
          </ul>
          <div className="par__ctas">
            <ConsultButton detail={{ who: 'parent', from: 'parents' }} cursor="call">{P.call}</ConsultButton>
            <a className="mx-link" href={P.report.href} target="_blank" rel="noopener" data-cursor="pdf">
              {P.report.label} <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
