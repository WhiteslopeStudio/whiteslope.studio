import { useState } from 'react';
import { czy_dodatek_dostepny, czy_dodatek_wliczony, DODATKI, obliczanie_wyceny, type IdDodatku, type PakietKalkulatora } from './dane';

// Stan kalkulatora oddzielony od wygladu. Wycena zaczyna sie od wybranego pakietu, a zmiana pakietu
// ustawia jego najmniejsza liczbe podstron i odrzuca dodatki, ktorych pakiet nie ma lub juz zawiera.
export function useWycena(pakiety: PakietKalkulatora[]) {
  const [idPakietu, ustawianie_pakietu] = useState(pakiety[0].id);
  const pakiet = pakiety.find((pozycja) => pozycja.id === idPakietu) ?? pakiety[0];
  const [podstrony, ustawianie_podstron] = useState(pakiet.podstronyOd);
  const [wybrane, ustawianie_wybranych] = useState<IdDodatku[]>([]);

  const wybieranie_pakietu = (id: string) => {
    const nowy = pakiety.find((pozycja) => pozycja.id === id);
    if (!nowy) return;
    ustawianie_pakietu(id);
    ustawianie_podstron(nowy.podstronyOd);
    ustawianie_wybranych((lista) => lista.filter((dodatek) => {
      const opis = DODATKI.find((pozycja) => pozycja.id === dodatek);
      return opis && czy_dodatek_dostepny(opis, id) && !czy_dodatek_wliczony(opis, id);
    }));
  };

  return {
    pakiet,
    podstrony,
    wybrane,
    wycena: obliczanie_wyceny(pakiet, podstrony, wybrane),
    wybieranie_pakietu,
    zmienianie_podstron: (o: number) =>
      ustawianie_podstron((liczba) => Math.min(pakiet.podstronyDo, Math.max(pakiet.podstronyOd, liczba + o))),
    przelaczanie_dodatku: (id: IdDodatku) =>
      ustawianie_wybranych((lista) => (lista.includes(id) ? lista.filter((pozycja) => pozycja !== id) : [...lista, id])),
  };
}
