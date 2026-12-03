import { useState } from 'react';
import { NAJWIECEJ_PODSTRON, obliczanie_widelek, type IdDodatku } from './dane';

// Stan kalkulatora oddzielony od wygladu, zeby wersja na telefon mogla z niego skorzystac.
export function useWycena() {
  const [podstrony, ustawianie_podstron] = useState(0);
  const [wybrane, ustawianie_wybranych] = useState<IdDodatku[]>([]);

  return {
    podstrony,
    wybrane,
    widelki: obliczanie_widelek(podstrony, wybrane),
    zmienianie_podstron: (o: number) =>
      ustawianie_podstron((liczba) => Math.min(NAJWIECEJ_PODSTRON, Math.max(0, liczba + o))),
    przelaczanie_dodatku: (id: IdDodatku) =>
      ustawianie_wybranych((lista) => (lista.includes(id) ? lista.filter((pozycja) => pozycja !== id) : [...lista, id])),
  };
}
