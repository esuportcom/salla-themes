import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useSlider, SLIDER_SPEED } from './useSlider';

type Slide = { image?: string; title?: string; sub_title?: string; button_text?: string; url?: string };
type Data = {
  slides?: Slide[];
  align?: string | { value?: string }[] | { value?: string };
  light_text?: boolean;
  autoplay?: boolean;
  overlay?: number | string;
};

/** A dropdown value can arrive as a string, `{ value }` or `[{ value }]` (see the Settings docs). */
function pick(raw: unknown, allowed: string[], fallback: string): string {
  const first = Array.isArray(raw) ? raw[0] : raw;
  const v = typeof first === 'string' ? first : (first as { value?: string } | undefined)?.value;
  return v && allowed.includes(v) ? v : fallback;
}

/** Custom home block `home.nq-hero`: image + headline + text + button per slide, staged caption motion. */
export const NqHeroText = memo(function NqHeroText({ data }: { data: Data }) {
  const slides = (data.slides ?? []).filter((s) => s.image || s.title);
  const { cur, go, auto, paused, handlers } = useSlider(slides.length, data.autoplay !== false);
  if (!slides.length) return null;

  const align = pick(data.align, ['left', 'center', 'right'], 'left');
  const overlay = Math.min(Math.max(Number(data.overlay) || 0, 0), 60) / 100;
  const light = data.light_text === true;

  return (
    <div className="nq-hero" {...handlers} style={{ ['--nq-overlay' as string]: `rgba(0,0,0,${overlay})` }}>
      {slides.map((s, i) => (
        <section
          key={i}
          className={`hero nq-slide nq-pos-${align}${light ? ' nq-light' : ''}`}
          hidden={i !== cur}
          aria-roledescription="slide"
        >
          <div className="nq-slide-bg">
            {s.image ? (
              <img className="nq-slide-img" src={s.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} />
            ) : (
              <span className="nq-slide-art" />
            )}
          </div>
          <div className="nq-slide-inner">
            <div className="nq-caption">
              {s.title && <h2 className="nq-c1">{s.title}</h2>}
              {s.sub_title && <p className="nq-c2">{s.sub_title}</p>}
              {s.button_text && (
                <Link to={s.url || '#'} className="nq-btn nq-c3">{s.button_text}</Link>
              )}
            </div>
          </div>
        </section>
      ))}
      {slides.length > 1 && (
        <>
          <div className="eb-slider-controls">
            <button type="button" aria-label="Previous" onClick={() => go(cur - 1)}>&#8592;</button>
            <button type="button" aria-label="Next" onClick={() => go(cur + 1)}>&#8594;</button>
          </div>
          <div className={`nq-dots${auto ? '' : ' no-auto'}${paused ? ' is-paused' : ''}`} style={{ ['--nq-speed' as string]: `${SLIDER_SPEED / 1000}s` }}>
            {slides.map((_, i) => (
              <button key={i} type="button" aria-label={`${i + 1}`} aria-current={i === cur ? 'true' : undefined} onClick={() => go(i)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
});
