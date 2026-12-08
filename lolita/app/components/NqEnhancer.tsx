import { useEffect, useState } from 'react';

/** Scroll reveal for [data-nq-reveal] + back-to-top button. Mounted through the `footer:end` slot. */
export function NqEnhancer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const seen = new WeakSet<Element>();
    const io = 'IntersectionObserver' in window && !reduce
      ? new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            io?.unobserve(e.target);
          });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
      : null;
    const scan = () => {
      document.querySelectorAll('[data-nq-reveal]').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (io) io.observe(el); else el.classList.add('is-in');
      });
    };
    document.documentElement.classList.add('nq-js');
    scan();
    const mo = new MutationObserver(scan); // blocks mount lazily as they scroll into view
    mo.observe(document.body, { childList: true, subtree: true });
    const onScroll = () => {
      setShow(window.scrollY > 700);
      // elements inside the bottom observer margin at the very end of the page never intersect
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        document.querySelectorAll('[data-nq-reveal]').forEach((el) => el.classList.add('is-in'));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io?.disconnect(); mo.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <button
      type="button"
      className={`nq-top${show ? ' is-on' : ''}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  );
}
