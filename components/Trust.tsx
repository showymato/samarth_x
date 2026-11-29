'use client';
// #trust: how mentors are chosen and checked, and a ledger that sorts every claim on this page
// into commitments, illustrations, and things we won't show until they are verified.
import { useState, type CSSProperties } from 'react';
import { trust as T } from '@/lib/mentorship';
import { Head } from './ui';

export default function Trust() {
  const [k, setK] = useState(T.ledger[0].id);
  const cur = T.ledger.find((l) => l.id === k)!;
  return (
    <section className="mx mx--trust" id="trust" aria-labelledby="trust-t">
      <Head id="trust-t" eyebrow={T.eyebrow} lines={T.lines} lede={T.lede} />
      <div className="wrap tr">
        <div className="tr__sel">
          <div className="tr__h">
            <h3 className="eyebrow">{T.selectionTitle}</h3>
            {!T.selectionConfirmed && <span className="mx-tag">{T.selectionPending}</span>}
          </div>
          <ol className="tr__steps">
            {T.selection.map((s, i) => (
              <li key={s.k} data-reveal="" style={{ ['--j' as string]: i } as CSSProperties}>
                <span className="tr__n">{String(i + 1).padStart(2, '0')}</span>
                <b>{s.k}</b>
                <span>{s.d}</span>
              </li>
            ))}
          </ol>
          <div className="tr__eval">
            <h3 className="eyebrow">{T.evalTitle}</h3>
            <ul>
              {T.evaluation.map((e) => <li key={e} data-reveal="">{e}</li>)}
            </ul>
          </div>
        </div>

        <div className="tr__led">
          <div className="tr__h">
            <h3 className="eyebrow">{T.ledgerTitle}</h3>
            <p className="muted">{T.ledgerSub}</p>
          </div>
          <div className="tr__tabs" role="tablist" aria-label={T.ledgerTitle}>
            {T.ledger.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={l.id === k}
                aria-controls="tr-panel"
                id={`tr-${l.id}`}
                className={`tr__tab tr__tab--${l.id}${l.id === k ? ' is-on' : ''}`}
                onClick={() => setK(l.id)}
                data-cursor="show"
              >
                <b>{l.label}</b>
                <span>{l.items.length}</span>
              </button>
            ))}
          </div>
          <div className={`tr__panel tr__panel--${k}`} id="tr-panel" role="tabpanel" aria-labelledby={`tr-${k}`} key={k}>
            <p className="tr__d">{cur.d}</p>
            <ul>
              {cur.items.map((it, i) => (
                <li key={it} style={{ ['--j' as string]: i } as CSSProperties}>
                  <i aria-hidden="true">{k === 'commit' ? '✓' : k === 'illus' ? '◌' : '…'}</i>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
