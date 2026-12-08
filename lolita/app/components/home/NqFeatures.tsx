import { memo } from 'react';

type Feature = { icon?: string; title?: string; description?: string };

/** Replaces `store-features`: icon strip. `icon` is a Salla icon class chosen by the merchant. */
export const NqFeatures = memo(function NqFeatures({ data }: { data: { features?: Feature[] } }) {
  const list = data.features ?? [];
  if (!list.length) return null;
  return (
    <section className="nq-features">
      <div className="nq-wrap">
        <div className="nq-feat-grid">
          {list.map((f, i) => (
            <div key={i} className="nq-feat" data-nq-reveal="" style={{ ['--nq-d' as string]: `${(i % 4) * 0.09}s` }}>
              <span className="nq-feat-ico" aria-hidden="true">{f.icon ? <i className={f.icon} /> : null}</span>
              <div>
                {f.title && <h3>{f.title}</h3>}
                {f.description && <p>{f.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
