// Autorskie znaki pozycji w menu "Oferta": cienka kreska, siatka 24x24, bez animacji.
// Kolejnosc w kazdej liscie odpowiada kolejnosci pozycji w plikach tresci.

const RYSUNKI = {
  strony: [
    // strona internetowa
    'M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01M7 13h6M7 16h4',
    // pozycjonowanie
    'M4 20v-5M9 20v-8M14 20v-4M19 20v-7M4 9l5-4 5 3 6-5M16 3h4v4',
    // aplikacja SaaS
    'M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
    // dedykowany system
    'M3 3h8v18H3zM13 3h8v8h-8zM13 13h8v8h-8z',
    // poprawki
    'M4 7h9M17 7h3M4 17h3M11 17h9M13 5h4v4h-4zM7 15h4v4H7z',
  ],
  automatyzacje: [
    // pomoc 24/7
    'M20 12a8 8 0 11-3-6.25M17 2.5V6h-3.500M12 8v4l3 2',
    // chatbot do sklepu
    'M5 8h14l-1 13H6L5 8zM9 10V6a3 3 0 016 0v4M9.500 15h.01M12 15h.01M14.500 15h.01',
    // chatbot rezerwacji
    'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15.500l2 2 4-4',
    // obieg dokumentow
    'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7M2 9v8',
    // zarzadzanie leadami
    'M3 4h18l-7 8.500V20l-4-2.500v-5L3 4zM7 8h10',
    // integracje API
    'M3 3h6v6H3zM15 15h6v6h-6zM9 6h9v9M15 18H6V9',
  ],
  marketing: [
    // email marketing
    'M3 5h18v14H3zM3 6l9 7 9-7',
    // tworcy UGC
    'M7 2.500h10v19H7zM10.500 8.500l5 3.500-5 3.500v-7zM10.500 18.500h3',
    // wideo marketing
    'M3 6h12v12H3zM15 10.500l6-3.500v10l-6-3.500',
    // kampanie Meta Ads
    'M20 12a8 8 0 11-8-8M16 12a4 4 0 11-4-4M12 12l8-8M16 4h4v4',
    // grafika 2D i 3D
    'M12 3l8 4.500v9L12 21l-8-4.500v-9L12 3zM4 7.500l8 4.500 8-4.500M12 12v9',
    // obrobka dzwieku
    'M3 10v4M6.600 7v10M10.200 4v16M13.800 8v8M17.400 6v12M21 10v4',
  ],
} as const;

export function ZnakPozycji({ dziedzina, indeks }: { dziedzina: keyof typeof RYSUNKI; indeks: number }) {
  return (
    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-karta border border-current/20">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="h-[22px] w-[22px]">
        <path d={RYSUNKI[dziedzina][indeks]} />
      </svg>
    </span>
  );
}
