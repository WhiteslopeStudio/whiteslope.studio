'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { APP_CONFIG } from '@/lib/constants';
import Image from 'next/image';
import MapaZaZgoda from '@/components/cookies/MapaZaZgoda';
import PrzyciskUstawienCookies from '@/components/cookies/PrzyciskUstawienCookies';
import { useTresciStopki } from '@/domeny/stopka/tresci';
import { DZIALY } from '@/domeny/naglowek/dzialyOferty';
import { ZnakFacebook, ZnakInstagram, ZnakYoutube } from '@/domeny/naglowek/ZnakiSpolecznosci';
import { PanelZachetyStopki } from '@/domeny/stopka/PanelZachetyStopki';

// Miasta zostaja dla lokalnego SEO, ale jako jedna, dyskretna linia tekstu
// zamiast wczesniejszej chmury "pigulek".
const MIASTA = [
  'Białystok', 'Suwałki', 'Łomża', 'Augustów', 'Bielsk Podlaski', 'Grajewo', 'Zambrów',
  'Hajnówka', 'Sokółka', 'Łapy', 'Siemiatycze', 'Wasilków', 'Kolno', 'Mońki', 'Wysokie Mazowieckie',
];

const STRONY_FIRMY = [
  { name: 'Strona główna', href: '/' },
  { name: 'Realizacje', href: '/projects' },
  { name: 'Cennik', href: '/pricing' },
  { name: 'Aktualności', href: '/blog-o-rozwoju-firmy-w-sieci' },
  { name: 'Planer marketingowy', href: '/planer-marketingowy-2027' },
  { name: 'Kontakt', href: '/contact' },
];

const SOCIALE = [
  { name: 'Instagram', href: 'https://www.instagram.com/whiteslopestudio/', Znak: ZnakInstagram },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61583927894860', Znak: ZnakFacebook },
  { name: 'YouTube', href: 'https://www.youtube.com/@WhiteslopeStudio', Znak: ZnakYoutube },
];

// Jedna klasa dla naglowkow sekcji stopki (male napisy nad blokami)
const KLASA_NAGLOWKA = 'hero-mobile-h1 mb-3 text-[12px] font-semibold uppercase tracking-wide text-white/40';

// Jeden separator dla calej stopki: cienka linia, ktora zanika przy krawedziach, zawsze z tym samym odstepem
function Separator() {
  return <div aria-hidden="true" className="my-9 h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />;
}

export default function FooterMobile() {
  const currentYear = new Date().getFullYear();
  const tresci = useTresciStopki();

  const numeryTelefonow = APP_CONFIG.phone.split(',').map((numer) => numer.trim());

  return (
    <footer className="md:hidden relative w-full bg-black border-t border-white/10 px-4 pt-10 pb-8">

      {/* --- ZACHĘTA: hasło i przycisk na tle z niebieską poświatą od dołu --- */}
      <PanelZachetyStopki />

      {/* --- MARKA --- */}
      <div className="mt-10">
        <Image
          src="/_resources/logoWhiteSlope.webp"
          alt={APP_CONFIG.name}
          width={180}
          height={60}
          className="w-auto h-[30px] object-contain object-left mb-4"
          style={{ filter: 'brightness(0) invert(1)' }}
        />
        <p className="text-[15px] leading-relaxed text-white/60 max-w-[340px] text-balance">
          Strony, aplikacje i automatyzacje dla firm. Projektujemy, wdrażamy i utrzymujemy.
        </p>
      </div>

      {/* --- KONTAKT: zwykły tekst na czarnym tle, bez ramek i kart --- */}
      <div className="mt-8 flex flex-col gap-5">
        <div>
          <span className="block text-[12px] text-white/40">E-mail</span>
          <a href={`mailto:${APP_CONFIG.email}`} className="block break-all text-[16px] text-white active:opacity-70 transition-opacity">
            {APP_CONFIG.email}
          </a>
        </div>
        <div>
          <span className="block text-[12px] text-white/40">Telefon</span>
          <div className="flex flex-col gap-1">
            {numeryTelefonow.map((numer) => (
              <a
                key={numer}
                href={`tel:${numer.replace(/\s+/g, '')}`}
                className="text-[16px] text-white active:opacity-70 transition-opacity"
              >
                {numer}
              </a>
            ))}
          </div>
        </div>
      </div>

      <Separator />

      {/* --- OFERTA: bez ramek, trzy działy jeden pod drugim: logo i pod nim zwykłe linki --- */}
      <h3 className={KLASA_NAGLOWKA}>Oferta</h3>
      <div className="flex flex-col gap-7">
        {DZIALY.map((dzial) => (
          <div key={dzial.logo.opis}>
            <Image
              src={dzial.logo.src}
              width={dzial.logo.szerokosc}
              height={dzial.logo.wysokosc}
              alt={dzial.logo.opis}
              sizes="160px"
              className="mb-3 h-[30px] w-auto object-contain object-left"
            />
            <ul className="flex flex-col gap-2">
              {dzial.uslugi.map((usluga) => (
                <li key={usluga.nazwa}>
                  <LinkJezykowy href={usluga.adres} className="block text-[15px] text-white/65 active:text-white transition-colors">
                    {usluga.nazwa}
                  </LinkJezykowy>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Separator />

      {/* --- STRONY FIRMY: małe pigułki z cienką ramką --- */}
      <h3 className={KLASA_NAGLOWKA}>Firma</h3>
      <nav aria-label="Firma" className="flex flex-wrap gap-2">
        {STRONY_FIRMY.map((item) => (
          <LinkJezykowy
            key={item.name}
            href={item.href}
            className="rounded-full border border-white/20 px-4 py-2 text-[14px] text-white/75 active:bg-white/10 transition-colors"
          >
            {item.name}
          </LinkJezykowy>
        ))}
      </nav>

      <Separator />

      {/* --- SOCIAL MEDIA: zachęta i trzy okrągłe przyciski --- */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-[15px] text-white/70">{tresci.zaobserwuj}</p>
        <div className="flex items-center gap-2">
          {SOCIALE.map(({ name, href, Znak }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors active:bg-white/10 active:scale-95"
            >
              <Znak className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      <Separator />

      {/* --- LOKALIZACJA + MAPA W CIEMNYM STYLU --- */}
      <h3 className={KLASA_NAGLOWKA}>Białystok &middot; działamy zdalnie</h3>
      <div className="h-[120px] w-full overflow-hidden rounded-panel border border-white/10 bg-white/[0.03]">
        <MapaZaZgoda>
          <iframe
            src="https://www.google.com/maps?q=Bia%C5%82ystok,Polska&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ border: 0, filter: 'grayscale(1) invert(0.92) contrast(0.88) brightness(0.85)' }}
            referrerPolicy="no-referrer-when-downgrade"
            title="Whiteslope Studio - lokalizacja Białystok"
          />
        </MapaZaZgoda>
      </div>

      {/* --- MIASTA: jedna dyskretna linia, zachowana pod lokalne SEO --- */}
      <p className="mt-6 text-[11px] leading-relaxed text-white/25">
        Obsługujemy: {MIASTA.join(' · ')}
      </p>

      <Separator />

      {/* --- DÓŁ: odnośniki prawne w jednym wierszu i copyright --- */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <LinkJezykowy
            href="/privacy&cookies/privacyPolicy"
            className="text-[12px] text-white/45 hover:text-white transition-colors"
          >
            Polityka prywatności
          </LinkJezykowy>
          <PrzyciskUstawienCookies className="text-[12px] text-white/45 hover:text-white transition-colors" />
        </div>
        <p className="text-[12px] text-white/40">
          &copy; {currentYear} {APP_CONFIG.name}. Wszelkie prawa zastrzeżone.
        </p>
      </div>
    </footer>
  );
}
