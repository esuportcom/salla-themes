import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useSlider, SLIDER_SPEED } from './useSlider';

type Img = { url?: string; alt?: string; small_url?: string } | string | undefined;
type Item = { image?: Img; url?: string; link_type?: string };
type Props = { data: { items?: Item[]; autoplay?: boolean } };

const src = (i: Img) => (typeof i === 'string' ? i : i?.url);
const alt = (i: Img) => (typeof i === 'string' ? '' : i?.alt ?? '');
/** Replaces the built-in `photos-slider`: full-bleed hero, slow zoom, progress dots, swipe, autoplay. */
export const NqHero = memo(function NqHero({ data }: Props) {
  const items = (data.items ?? []).filter((i) => src(i.image));
  const { cur, go, auto, paused, handlers } = useSlider(items.length, data.autoplay !== false);
  if (!items.length) return null;

  return (
    <div className="nq-hero" {...handlers}>
      {items.map((it, i) => {
        const img = (
          <img
            className="nq-slide-img"
            src={src(it.image)}
            alt={alt(it.image)}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
          />
        );
        return (
          <section key={i} className="hero nq-slide" hidden={i !== cur} aria-roledescription="slide">
            <div className="nq-slide-bg">{it.url ? <Link to={it.url}>{img}</Link> : img}</div>
          </section>
        );
      })}
      {items.length > 1 && (
        <>
          <div className="eb-slider-controls">
            <button type="button" aria-label="Previous" onClick={() => go(cur - 1)}>&#8592;</button>
            <button type="button" aria-label="Next" onClick={() => go(cur + 1)}>&#8594;</button>
          </div>
          <div className={`nq-dots${auto ? '' : ' no-auto'}${paused ? ' is-paused' : ''}`} style={{ ['--nq-speed' as string]: `${SLIDER_SPEED / 1000}s` }}>
            {items.map((_, i) => (
              <button key={i} type="button" aria-label={`${i + 1}`} aria-current={i === cur ? 'true' : undefined} onClick={() => go(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
});
