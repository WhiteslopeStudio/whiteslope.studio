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
export const TRASY_Z_ANGIELSKIM: readonly string[] = ['/'];

export function czy_ma_angielski(sciezka: string) {
  return TRASY_Z_ANGIELSKIM.includes(budowanie_adresu(sciezka, 'pl'));
}
