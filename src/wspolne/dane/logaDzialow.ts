// Loga dzialow Whiteslope Studio w wersji na ciemne tlo. Nazwa dzialu jest czescia grafiki.
const WYMIARY = { szerokosc: 916, wysokosc: 215 } as const;

export const LOGA_DZIALOW = {
  strony: { ...WYMIARY, nazwa: 'Whiteslope Studio: Professional Web Development', adres: '/_resources/logos/whiteslopeStudioLogoNiebieski_dzialWEBDEV.webp' },
  automatyzacje: { ...WYMIARY, nazwa: 'Whiteslope Studio: Automation & AI', adres: '/_resources/logos/whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI.webp' },
  marketing: { ...WYMIARY, nazwa: 'Whiteslope Studio: Marketing', adres: '/_resources/logos/whiteslopeStudioLogoZolty_dzialAMARKETING.webp' },
} as const;

export type LogoDzialu = (typeof LOGA_DZIALOW)[keyof typeof LOGA_DZIALOW];
