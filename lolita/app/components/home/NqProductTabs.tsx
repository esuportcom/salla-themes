import { memo, useState, type KeyboardEvent } from 'react';
import { ProductCard } from '@salla.sa/twilight-theme-engine/product';
import type { Product } from '@salla.sa/twilight-theme-engine/types';

type Group = { title?: string; products?: Product[] };

/** Replaces `featured-products:style2`: underlined tabs, one grid per group, staggered fade-up. */
export const NqProductTabs = memo(function NqProductTabs({ data }: { data: { items?: Group[] } }) {
  const groups = (data.items ?? []).filter((g) => g.products?.length);
  const [cur, setCur] = useState(0);
  if (!groups.length) return null;
  const onKey = (e: KeyboardEvent, i: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = e.key === 'ArrowRight' ? (rtl ? -1 : 1) : e.key === 'ArrowLeft' ? (rtl ? 1 : -1) : 0;
    if (step) { e.preventDefault(); setCur((i + step + groups.length) % groups.length); }
  };
  return (
    <section className="nq-sec nq-products">
      <div className="nq-wrap">
        {groups.length > 1 && (
          <div className="nq-tabs" role="tablist" style={{ display: 'flex' }}>
            {groups.map((g, i) => (
              <button key={i} type="button" role="tab" aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} onClick={() => setCur(i)} onKeyDown={(e) => onKey(e, i)}>
                {g.title}
              </button>
            ))}
          </div>
        )}
        {groups.length === 1 && groups[0].title && <h2 className="nq-title">{groups[0].title}</h2>}
        {groups.map((g, gi) => (
          <div key={gi} className="nq-panel" role="tabpanel" hidden={gi !== cur}>
            <div className="nq-grid">
              {g.products!.map((p, i) => (
                <div key={p.id} className="tile" style={{ animationDelay: `${Math.min(i, 4) * 0.07}s` }}>
                  <ProductCard product={p} index={i} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});
