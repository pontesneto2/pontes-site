"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Height of the active slide of a horizontal rail, so the rail can shrink to it instead of
 * keeping the height of its tallest slide (which leaves a blank area under the short ones).
 * Returns undefined while the media query doesn't match: the rail then keeps its natural height.
 */
export function useActiveSlideHeight(
  railRef: RefObject<HTMLElement>,
  activeIndex: number,
  mediaQuery: string,
  /** Change it when the slides themselves change (e.g. a filter), so the new ones are observed. */
  slidesKey: unknown = null,
): number | undefined {
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const slide = railRef.current?.children[activeIndex] as HTMLElement | undefined;
    const media = window.matchMedia(mediaQuery);
    const update = () => setHeight(media.matches && slide ? slide.offsetHeight : undefined);

    update();
    const observer = new ResizeObserver(update);
    if (slide) observer.observe(slide);
    media.addEventListener("change", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, [railRef, activeIndex, mediaQuery, slidesKey]);

  return height;
}
