// Opinie klientow (dane niezalezne od widoku). Teksty opinii sa w oryginalnym jezyku klienta.
// Wizytówka Google Whiteslope Studio
export const LINK_WIZYTOWKA_GOOGLE = 'https://maps.app.goo.gl/ijbMhGdJGPKJ2xMZA';

export type Review = {
  id: number;
  name: string;
  company: string;
  text: string;
  link: string;
  avatarUrl?: string;
  projectImage?: string;
  // Logo zamiast zrzutu strony - wpisujemy je w kadr (object-contain na białym tle)
  obrazekToLogo?: boolean;
  // Nazwa z listy PARTNERZY: logo pokazywane w rogu zdjecia
  logoFirmy?: string;
  zGoogle?: boolean;
  // Kolory karty: tło, tekst, tekst przygaszony i kolor linku
  motyw: { tlo: string; tekst: string; przygaszony: string; przycisk: string; obwodka?: string };
};

// Stonowana paleta: jasne szarości kart na białym tle sekcji.
// Niebieski marki pojawia się tylko jako akcent (linki, przyciski).
export const REVIEWS: Review[] = [
  {
    id: 0,
    name: 'Dariusz Kuciel',
    company: 'Lokalny przewodnik w Google',
    text: 'Dobre podejście do klienta. Szybko, sprawnie, elastycznie. Warto sprawdzić. Będę korzystał regularnie z usług.',
    link: LINK_WIZYTOWKA_GOOGLE,
    projectImage: '/_resources/logos/jawa_owal.webp',
    obrazekToLogo: true,
    zGoogle: true,
    motyw: { tlo: '#f4f4f5', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 1,
    name: 'Sławek Wiesławski',
    company: 'Wiesławski Studio',
    text: 'Pierwsze zapytania od klientów pojawiły się bardzo szybko po starcie strony. Dobry i bezproblemowy kontakt.',
    link: 'https://www.wieslawski.studio',
    avatarUrl: '/_resources/reviews/slawekWieslawski.webp',
    projectImage: '/_resources/stronyInternetowe/WieslawskiStudio.webp',
    logoFirmy: 'Wiesławski Studio',
    motyw: { tlo: '#e9e9ec', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 2,
    name: 'Damian Bogdanowicz',
    company: 'Filmy i fotografia',
    text: 'Zupełnie inna jakość. Strona jest estetyczna. Jestem pod wrażeniem!',
    link: 'https://damian-bogdanowicz-site.vercel.app/',
    avatarUrl: '/_resources/reviews/damianBogdanowicz.webp',
    projectImage: '/_resources/stronyInternetowe/DamianBogdanowicz.webp',
    logoFirmy: 'Damian Bogdanowicz',
    motyw: { tlo: '#dedee3', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 3,
    name: 'Easylesson.app',
    company: 'Produkt SaaS',
    text: 'Whiteslope pomogło nam stworzyć produkt SaaS dla korepetytorów. Włożyli w to ogrom pracy: strona, dashboard i interaktywna tablica. Wszystko działa świetnie, na pewno wrócimy!',
    link: 'https://www.easylesson.app',
    avatarUrl: '/_resources/reviews/easylesson.webp',
    projectImage: '/_resources/stronyInternetowe/Easylesson.webp',
    logoFirmy: 'Easylesson',
    motyw: { tlo: '#d2d2d8', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
];
