import localFont from 'next/font/local';

// Inter Display tylko dla naglowkow (h1-h6 i .font-heading). Reszta strony to zwykly Inter.
// Pliki z paczki inter-ui 4.1.1 (licencja w czcionki/LICENCJA.txt), przyciete do znakow lacinskich.
// Grubosci odpowiadaja tym z globals.css: 700 domyslnie, 600 w FAQ na mobile, 500 w hero na mobile.
export const czcionkaNaglowkow = localFont({
  src: [
    { path: './czcionki/inter-display-500.woff2', weight: '500', style: 'normal' },
    { path: './czcionki/inter-display-600.woff2', weight: '600', style: 'normal' },
    { path: './czcionki/inter-display-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter-display',
  display: 'swap',
});
