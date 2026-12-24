// Biale i kolorowe wersje logotypow klientow, czytelne na ciemnym tle.
// Korzystaja z nich: pas pod hero (LogoTicker), siatka w hero na telefonie (WyborUslug)
// i karty realizacji. Logo dodaje sie albo usuwa tylko tutaj.
export type LogoKlienta = {
  nazwa: string;
  adres: string;
  szerokosc: number;
  wysokosc: number;
  wysokie: boolean;
  siatka: string;
  // Dodatkowa klasa tylko dla przesuwanego pasa (karuzeli) pod hero
  karuzela?: string;
  // Inny plik tylko dla pasa i siatki pod hero
  podHero?: { adres: string; szerokosc: number; wysokosc: number };
};

export const LOGA_KLIENTOW = {
  wieslawski: { nazwa: 'Wiesławski Studio', adres: '/_resources/grafika/wieslawski studio logo biale.webp', szerokosc: 1280, wysokosc: 213, wysokie: false, siatka: '' },
  easylesson: { nazwa: 'Easylesson', adres: '/_resources/grafika/LogoEasyLessonWhite.webp', szerokosc: 256, wysokosc: 58, wysokie: false, siatka: '' },
  // Logo pionowe: przy tej samej wysokosci wyglada drobniej, stad powiekszenie w siatce
  damian: { nazwa: 'Damian Bogdanowicz', adres: '/_resources/logos/damianLogo.webp', szerokosc: 700, wysokosc: 1000, wysokie: false, siatka: 'scale-125' },
  jawa: { nazwa: 'Jawa Białystok', adres: '/_resources/logos/jawa_bialystok.webp', szerokosc: 256, wysokosc: 58, wysokie: true, siatka: '' },
  adventure: { nazwa: 'Adventure Riders Poland', adres: '/_resources/logos/AdventureRidersPolandLogo.png', szerokosc: 275, wysokosc: 285, wysokie: true, siatka: 'scale-110' },
  // Zwykle logo HMN. Tylko pod hero pokazywana jest wersja odwrocona, bo inaczej ginie na czerni.
  hmn: {
    nazwa: 'HMN Audio', adres: '/_resources/logos/hmnAudioLogo.webp', szerokosc: 1024, wysokosc: 572, wysokie: true, siatka: '',
    podHero: { adres: '/_resources/logos/hmnAudioLogo-jasne.webp', szerokosc: 803, wysokosc: 438 },
  },
  uroczyscie: { nazwa: 'Uroczyście', adres: '/_resources/logos/uroczysciaLogo-jasne.webp', szerokosc: 640, wysokosc: 224, wysokie: false, siatka: '' },
  abike: { nazwa: '4aBIKE', adres: '/_resources/logos/4abike_pl.webp', szerokosc: 1000, wysokosc: 121, wysokie: false, siatka: '' },
  majka: { nazwa: 'Światłoterapia Majka', adres: '/_resources/logos/swiatloterapiaMajkaLogo-jasne.webp', szerokosc: 239, wysokosc: 48, wysokie: false, siatka: 'scale-[0.7]', karuzela: 'scale-[0.7]' },
} satisfies Record<string, LogoKlienta>;

// Lista dla pasa i siatki pod hero
export const LISTA_LOG_KLIENTOW: readonly LogoKlienta[] = Object.values<LogoKlienta>(LOGA_KLIENTOW)
  .map((logo) => ({ ...logo, ...logo.podHero }));
