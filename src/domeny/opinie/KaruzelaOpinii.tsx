'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CIEN_KARTY, KaruzelaPozioma, StrzalkaSvg } from '@/wspolne/ui/KaruzelaPozioma';
import { LINK_WIZYTOWKA_GOOGLE, REVIEWS, type Review } from './dane';
import { useTresciOpinii } from './tresci';
import { PARTNERZY } from '@/components/sections/PasekWspolpracy';

// Opinie jako pozioma karuzela na jasnym tle: karty wjezdzaja od prawej, a nastepna wystaje spod krawedzi.
// Tor, strzalki i przewijanie: wspolny KaruzelaPozioma (wspolne/ui).
// Uzywane na podstronach uslug; na stronie glownej zostaje stos kart (components/sections/Reviews).

function GwiazdkiPieciu({ rozmiar }: { rozmiar: string }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((numer) => (
        <svg key={numer} viewBox="0 0 24 24" className={`${rozmiar} fill-[#facc15]`}>
          <polygon points="12,2 15.1,8.6 22,9.3 16.8,14 18.2,21 12,17.5 5.8,21 7.2,14 2,9.3 8.9,8.6" />
        </svg>
      ))}
    </span>
  );
}

// Logo firmy w lewym gornym rogu karty; biale loga (bialeNaPrzezroczystym) sciemniamy, zeby byly widoczne na jasnym tle.
function LogoFirmy({ firma }: { firma: string }) {
  const partner = PARTNERZY.find((pozycja) => pozycja.nazwa === firma);
  if (!partner) return null;

  return (
    <Image
      src={partner.adres}
      alt={`Logo ${partner.nazwa}`}
      width={partner.szerokosc}
      height={partner.wysokosc}
      sizes="160px"
      className={`h-auto max-h-10 w-auto max-w-[160px] object-contain object-left ${partner.bialeNaPrzezroczystym ? 'brightness-0' : ''}`}
    />
  );
}

function KartaOpinii({ review }: { review: Review }) {
  const tresci = useTresciOpinii();
  const firma = (tresci.firmy as Record<string, string>)[review.company] ?? review.company;

  return (
    <li
      className={`flex shrink-0 snap-start flex-col overflow-hidden rounded-panel bg-zinc-100 ${CIEN_KARTY} basis-[88%] sm:basis-[78%] lg:basis-[calc(62%-16px)] lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8 lg:p-8`}
    >
      <div className="order-last flex flex-1 flex-col justify-between gap-8 p-6 lg:order-first lg:p-0">
        <div className="flex flex-col gap-5">
          {review.logoFirmy && <LogoFirmy firma={review.logoFirmy} />}
          {review.zGoogle && (
            <span className="w-fit rounded-full bg-marka-biel px-3 py-1 text-[12px] font-medium text-marka-czern">
              {tresci.zGoogle}
            </span>
          )}
          <p className="hero-mobile-h1 text-[clamp(20px,1.7vw,26px)] leading-[1.35] tracking-tight text-marka-czern">
            &bdquo;{review.text}&rdquo;
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <div className="flex min-w-0 items-center gap-3.5">
            {review.avatarUrl ? (
              <Image src={review.avatarUrl} alt={review.name} width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            ) : (
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-marka-biel text-[20px] font-semibold text-marka-czern">
                {review.name.charAt(0)}
              </span>
            )}
            <div className="flex min-w-0 flex-col gap-1">
              <GwiazdkiPieciu rozmiar="h-4 w-4" />
              <span className="truncate text-[16px] font-semibold leading-tight text-marka-czern">{review.name}</span>
              <span className="truncate text-[14px] text-marka-czern/60">{firma}</span>
            </div>
          </div>

          <Link
            href={review.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-medium text-marka-niebieski"
          >
            {review.zGoogle ? tresci.opinia : tresci.realizacja}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              <StrzalkaSvg kierunek="prawo" />
            </span>
          </Link>
        </div>
      </div>

      <div
        className={`relative order-first aspect-[16/10] overflow-hidden lg:order-last lg:aspect-auto lg:min-h-[340px] lg:rounded-karta ${
          review.obrazekToLogo ? 'bg-marka-biel' : 'bg-zinc-200'
        }`}
      >
        {review.projectImage && (
          <Image
            src={review.projectImage}
            alt={`Realizacja: ${review.company}`}
            fill
            sizes="(min-width: 1024px) 480px, 90vw"
            className={review.obrazekToLogo ? 'object-contain p-10' : 'object-cover'}
          />
        )}
      </div>
    </li>
  );
}

// "naglowek": nadtytul i tytul sekcji (podstrony maja wlasne teksty pod SEO).
// "ciemna": czarne tlo sekcji i jasny naglowek; karty opinii zostaja jasne.
export function KaruzelaOpinii({ naglowek, ciemna = false }: { naglowek?: { nadtytul: string; tytul: string }; ciemna?: boolean }) {
  const tresci = useTresciOpinii();
  const { nadtytul, tytul } = naglowek ?? tresci;

  return (
    <section className={`relative w-full py-16 md:py-24 ${ciemna ? 'bg-marka-czern' : 'bg-marka-biel'}`}>
      <KaruzelaPozioma
        etykietaPoprzednia="Poprzednia opinia"
        etykietaNastepna="Następna opinia"
        naglowek={
          <>
            <p className={`mb-3 text-[clamp(16px,1.4vw,21px)] font-medium ${ciemna ? 'text-marka-biel/70' : 'text-marka-czern/70'}`}>{nadtytul}</p>
            <h2 className={`hero-mobile-h1 max-w-[760px] text-[clamp(26px,2.6vw,40px)] leading-[1.25] tracking-tight text-balance ${ciemna ? 'text-marka-biel' : 'text-marka-czern'}`}>
              {tytul}
            </h2>
            <a
              href={LINK_WIZYTOWKA_GOOGLE}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] ${ciemna ? 'text-marka-biel/70' : 'text-marka-czern/70'}`}
            >
              <span className={`hero-mobile-h1 text-[22px] ${ciemna ? 'text-marka-biel' : 'text-marka-czern'}`}>5.0</span>
              <GwiazdkiPieciu rozmiar="h-4 w-4" />
              <span>{tresci.oceniaja}</span>
              <span className="font-medium text-marka-niebieski underline-offset-4 hover:underline">{tresci.wszystkie}</span>
            </a>
          </>
        }
      >
        {REVIEWS.map((review) => (
          <KartaOpinii key={review.id} review={review} />
        ))}
      </KaruzelaPozioma>
    </section>
  );
}
