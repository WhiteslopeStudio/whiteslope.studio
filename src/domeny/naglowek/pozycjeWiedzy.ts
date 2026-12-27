// Podstrony rozwijanego menu "Nowości i wiedza". Kolejność jak w plikach treści (klucz wiedza).
export const ADRESY_WIEDZY = ['/stories', '/blog-o-rozwoju-firmy-w-sieci', '/youtube'] as const;

// Czy adres (bez przedrostka języka) należy do działu wiedzy: wtedy pozycja w menu jest podświetlona.
export const czy_adres_wiedzy = (adres: string) => ADRESY_WIEDZY.some((wiedza) => adres === wiedza || adres.startsWith(`${wiedza}/`));
