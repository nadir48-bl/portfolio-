"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hook that tracks whether an element is in the viewport.
 * Used to trigger subtle fade-up animations as sections scroll into view.
 */
export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -80px 0px",
      ...options,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [options]);

  return { ref, inView };
}
