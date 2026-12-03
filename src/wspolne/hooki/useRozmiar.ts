import { useEffect, useState, type RefObject } from 'react';

// Rozmiar elementu w pikselach, odswiezany przy kazdej zmianie. Przed pomiarem zwraca wartosc startowa.
export function useRozmiar(ref: RefObject<HTMLElement | null>, startowy: { szerokosc: number; wysokosc: number }) {
  const [rozmiar, ustawianie_rozmiaru] = useState(startowy);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const obserwator = new ResizeObserver(([wpis]) => {
      const { width, height } = wpis.contentRect;
      if (width && height) ustawianie_rozmiaru({ szerokosc: width, wysokosc: height });
    });
    obserwator.observe(element);
    return () => obserwator.disconnect();
  }, [ref]);

  return rozmiar;
}
