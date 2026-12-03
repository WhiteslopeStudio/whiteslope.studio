'use client';

import Image from 'next/image';

// Loga firm i osób, z którymi współpracujemy. Pole `bialeNaPrzezroczystym` oznacza wersje
// logo w kolorze białym (te same pliki co na czarnym pasku z logotypami), które na jasnym
// tle zamieniamy na ciemną sylwetkę.
export const PARTNERZY = [
  {
    nazwa: 'Wiesławski Studio',
    adres: '/_resources/grafika/wieslawski studio logo biale.webp',
    szerokosc: 1280,
    wysokosc: 213,
    bialeNaPrzezroczystym: true,
    duze: false,
  },
  {
    nazwa: 'Easylesson',
    adres: '/_resources/grafika/LogoEasyLessonWhite.webp',
    szerokosc: 256,
    wysokosc: 58,
    bialeNaPrzezroczystym: true,
    duze: false,
  },
  {
    nazwa: 'Damian Bogdanowicz',
    adres: '/_resources/logos/damianLogo.webp',
    szerokosc: 700,
    wysokosc: 1000,
    bialeNaPrzezroczystym: false,
    duze: false,
  },
  {
    nazwa: 'Jawa Białystok',
    // Sam owal: bialy napis "Bialystok" z pelnego pliku nie byl widoczny na jasnym tle.
    adres: '/_resources/logos/jawa_owal.webp',
    szerokosc: 574,
    wysokosc: 319,
    bialeNaPrzezroczystym: false,
    duze: true,
  },
  {
    nazwa: 'Adventure Riders Poland',
    adres: '/_resources/logos/AdventureRidersPolandLogo.png',
    szerokosc: 275,
    wysokosc: 285,
    bialeNaPrzezroczystym: false,
    duze: true,
  },
  {
    nazwa: 'HMN Audio',
    adres: '/_resources/logos/hmnAudioLogo.webp',
    szerokosc: 1024,
    wysokosc: 572,
    bialeNaPrzezroczystym: false,
    duze: true,
  },
  {
    nazwa: 'Uroczyście',
    adres: '/_resources/logos/uroczysciaLogo.webp',
    szerokosc: 640,
    wysokosc: 224,
    bialeNaPrzezroczystym: false,
    duze: false,
  },
];

// Pasek "Współpracujemy z:" - etykieta po lewej i rząd logotypów w skali szarości po prawej.
export default function PasekWspolpracy() {
  return (
    <div className="mb-14 flex flex-col gap-6 border-b border-zinc-200 pb-10 lg:flex-row lg:items-center lg:gap-12">
      <p className="shrink-0 text-[18px] font-semibold tracking-tight text-zinc-950">
        Współpracujemy z:
      </p>

      <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
        {PARTNERZY.map((partner) => (
          <Image
            key={partner.nazwa}
            src={partner.adres}
            alt={`Logo ${partner.nazwa}`}
            width={partner.szerokosc}
            height={partner.wysokosc}
            sizes={`${Math.ceil((partner.szerokosc / partner.wysokosc) * 45)}px`}
            className={`${partner.duze ? 'max-h-[56px]' : 'max-h-[38px]'} w-auto opacity-70 transition-opacity duration-300 hover:opacity-100 ${
              partner.bialeNaPrzezroczystym ? 'brightness-0' : 'grayscale'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
