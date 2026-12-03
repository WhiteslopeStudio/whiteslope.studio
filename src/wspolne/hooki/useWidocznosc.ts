'use client';

import { useEffect, useRef, useState } from 'react';

// Zwraca informację, czy element pojawił się już na ekranie.
export function useWidocznosc<T extends HTMLElement>(prog = 0.4) {
  const ref = useRef<T>(null);
  const [widoczny, setWidoczny] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const obserwator = new IntersectionObserver(
      ([wpis]) => {
        if (wpis.isIntersecting) {
          setWidoczny(true);
          obserwator.disconnect();
        }
      },
      { threshold: prog }
    );
    obserwator.observe(element);
    return () => obserwator.disconnect();
  }, [prog]);

  return { ref, widoczny };
}
