// Usługi w rozwijanej ofercie, pogrupowane w trzy działy (każdy z własnym logo, jak na stronie głównej).
// Te same pozycje co w widgecie wyboru usług w hero.
export const DZIALY = [
  {
    logo: { src: '/_resources/logos/whiteslopeStudioLogoNiebieski_dzialWEBDEV.webp', szerokosc: 916, wysokosc: 215, opis: 'Whiteslope Studio Web Development', wysokoscKlasa: 'h-[30px]' },
    uslugi: [
      { nazwa: 'Strony internetowe', adres: '/pricing/website' },
      { nazwa: 'Aplikacje SaaS', adres: '/pricing/website' },
      { nazwa: 'Poprawki stron', adres: '/pricing/website' },
      { nazwa: 'SEO', adres: '/pricing/seo' },
    ],
  },
  {
    logo: { src: '/_resources/logos/whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI.webp', szerokosc: 916, wysokosc: 215, opis: 'Whiteslope Studio Automation & AI', wysokoscKlasa: 'h-[30px]' },
    uslugi: [
      { nazwa: 'Automatyzacja AI', adres: '/pricing/ai-integration/chatbot' },
      { nazwa: 'Chatbot', adres: '/pricing/ai-integration/chatbot' },
    ],
  },
  {
    logo: { src: '/_resources/logos/whiteslopeStudioLogoZolty_dzialAMARKETING.webp', szerokosc: 916, wysokosc: 215, opis: 'Whiteslope Studio Marketing', wysokoscKlasa: 'h-[30px]' },
    uslugi: [
      { nazwa: 'Marketing', adres: '/pricing/video-marketing' },
      { nazwa: 'UGC', adres: '/pricing/video-marketing' },
      { nazwa: 'Planer marketera', adres: '/planer-marketingowy-2027' },
    ],
  },
] as const;
