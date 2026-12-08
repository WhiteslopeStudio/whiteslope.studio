import { useEffect, useState } from 'react';

const SZEROKOSC_TELEFONU_PX = 768;

// Czy ekran jest wezszy niz 768 px. Przed pierwszym pomiarem (HTML z serwera) zwraca false,
// wiec wersja na komputer jest domyslna, tak jak na stronie glownej.
export function useTelefon() {
  const [telefon, ustawianie_telefonu] = useState(false);

  useEffect(() => {
    const sprawdzanie_szerokosci = () => ustawianie_telefonu(window.innerWidth < SZEROKOSC_TELEFONU_PX);
    sprawdzanie_szerokosci();
    window.addEventListener('resize', sprawdzanie_szerokosci);
    return () => window.removeEventListener('resize', sprawdzanie_szerokosci);
  }, []);

  return telefon;
}
