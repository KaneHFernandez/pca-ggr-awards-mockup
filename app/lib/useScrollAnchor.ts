import { useCallback, useEffect, useRef } from "react";

/**
 * Keeps an element fixed on screen while the layout around it animates, so a
 * long list collapsing above (or below) it doesn't yank the page away from the
 * reader. Call `hold(element)` right before toggling content open or closed.
 */
export function useScrollAnchor(durationMs = 500) {
  const frame = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    },
    [],
  );

  return useCallback(
    (element: HTMLElement) => {
      if (frame.current) cancelAnimationFrame(frame.current);

      // Pin the element to the spot on screen where it was clicked. Setting an
      // absolute scroll position (rather than nudging by deltas) stays correct
      // even when the browser clamps the scroll as the page gets shorter.
      const screenTop = element.getBoundingClientRect().top;
      let endTime: number | undefined;
      const step = (time: number) => {
        endTime ??= time + durationMs + 100;
        const drift = element.getBoundingClientRect().top - screenTop;
        if (Math.abs(drift) >= 1) window.scrollTo(0, window.scrollY + drift);
        if (time < endTime) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [durationMs],
  );
}
