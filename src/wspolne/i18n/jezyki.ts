export const JEZYKI = ['pl', 'en'] as const;
export type Jezyk = (typeof JEZYKI)[number];
export const JEZYK_DOMYSLNY: Jezyk = 'pl';

// Polski zostaje pod obecnymi adresami (bez utraty SEO), angielski dostaje przedrostek /en.
export function rozpoznawanie_jezyka(sciezka: string): Jezyk {
  return sciezka === '/en' || sciezka.startsWith('/en/') ? 'en' : 'pl';
}

export function budowanie_adresu(sciezka: string, jezyk: Jezyk) {
  const bez_jezyka = sciezka.replace(/^\/en(?=\/|$)/, '') || '/';
  if (jezyk === 'pl') return bez_jezyka;
  return bez_jezyka === '/' ? '/en' : `/en${bez_jezyka}`;
}

// Strony, ktore maja juz wersje angielska. Tylko na nich pokazuje sie przelacznik jezyka.
export const TRASY_Z_ANGIELSKIM: readonly string[] = ['/', '/contact', '/projects', '/pricing/website', '/pricing/seo'];
// Grupy stron z angielskim: strona kazdej realizacji (/projects/nazwa) ma wersje /en/projects/nazwa
const PREFIKSY_Z_ANGIELSKIM: readonly string[] = ['/projects/'];

export function czy_ma_angielski(sciezka: string) {
  const polska = budowanie_adresu(sciezka, 'pl');
  return TRASY_Z_ANGIELSKIM.includes(polska) || PREFIKSY_Z_ANGIELSKIM.some((prefiks) => polska.startsWith(prefiks));
}

// Odnosnik wewnetrzny prowadzi do wersji angielskiej tylko wtedy, gdy ona istnieje. Parametry i kotwica zostaja.
export function dopasowanie_adresu(adres: string, jezyk: Jezyk) {
  if (!adres.startsWith('/')) return adres;
  const [, sciezka, reszta] = adres.match(/^([^?#]*)(.*)$/) as RegExpMatchArray;
  return czy_ma_angielski(sciezka) ? `${budowanie_adresu(sciezka, jezyk)}${reszta}` : adres;
}
