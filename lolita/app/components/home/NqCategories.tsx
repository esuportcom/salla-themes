import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';

type Img = { url?: string; alt?: string } | string | undefined;
type Item = { image?: Img; url?: string; text?: string };

const src = (i: Img) => (typeof i === 'string' ? i : i?.url);

/** Replaces `square-photos`: 4-up image tiles with a button-style label at the bottom. */
export const NqCategories = memo(function NqCategories({ data }: { data: { title?: string; items?: Item[] } }) {
  const items = (data.items ?? []).filter((i) => src(i.image));
  if (!items.length) return null;
  return (
    <section className="nq-sec">
      <div className="nq-wrap">
        {data.title && <h2 className="nq-title" data-nq-reveal="">{data.title}</h2>}
        <div className="categories" style={{ ['--nq-cat-cols' as string]: Math.min(items.length, 4) }}>
          {items.slice(0, 8).map((it, i) => (
            <Link key={i} to={it.url ?? '#'} data-nq-reveal="" style={{ ['--nq-d' as string]: `${(i % 4) * 0.1}s` }}>
              <span className="nq-cat-media">
                <img src={src(it.image)} alt="" loading="lazy" />
              </span>
              {it.text && <span className="nq-btn nq-cat-btn">{it.text}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});
