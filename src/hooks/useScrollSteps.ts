import { CSSProperties, useCallback, useEffect, useRef, useState } from 'react';

/**
 * Scroll-pinned stepper ("scroll jacking" without hijacking the wheel).
 * The outer wrapper is made tall; the inner stage is `position: sticky`, so the
 * section stays pinned in the viewport while scroll progress advances the steps.
 * The page only continues past the section once the last step is reached.
 *
 * If the content can't fit in the viewport (small/short screens) pinning is
 * disabled and the caller's own controls (dots/arrows) drive the steps instead.
 */
export function useScrollSteps(count: number, stepVh = 60) {
  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [navH, setNavH] = useState(88);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      raf = 0;
      const outer = outerRef.current;
      const content = contentRef.current;
      if (!outer || !content) return;

      const header = document.querySelector('header');
      const nav = header ? header.getBoundingClientRect().height : 0;
      setNavH(nav);

      const avail = window.innerHeight - nav;
      const canPin = content.offsetHeight <= avail - 24 && window.innerWidth >= 640;
      setPinned(canPin);
      if (!canPin) return;

      const rect = outer.getBoundingClientRect();
      const total = outer.offsetHeight - avail;
      if (total <= 0) return;
      const progressed = Math.min(Math.max(nav - rect.top, 0), total);
      const p = progressed / total;
      setStep(Math.min(count - 1, Math.floor(p * count)));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = new ResizeObserver(schedule);
    if (contentRef.current) ro.observe(contentRef.current);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  const goTo = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(count - 1, i));
      const outer = outerRef.current;
      if (!pinned || !outer) {
        setStep(target);
        return;
      }
      const avail = window.innerHeight - navH;
      const total = outer.offsetHeight - avail;
      const top =
        window.scrollY + outer.getBoundingClientRect().top - navH + ((target + 0.5) / count) * total;
      window.scrollTo({ top, behavior: 'smooth' });
    },
    [count, navH, pinned],
  );

  const outerStyle: CSSProperties = pinned
    ? { height: `calc(100vh - ${navH}px + ${(count - 1) * stepVh}vh)`, position: 'relative' }
    : {};

  const stageStyle: CSSProperties = pinned
    ? {
        position: 'sticky',
        top: navH,
        height: `calc(100vh - ${navH}px)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'stretch',
      }
    : {};

  return { outerRef, contentRef, step, goTo, pinned, outerStyle, stageStyle };
}
