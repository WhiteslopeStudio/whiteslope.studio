'use client';

import { useEffect, useId, useMemo, useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Star, X } from 'lucide-react';

export interface TrustReview {
  name: string;
  company: string;
  headline: string;
  text: string;
  rating: number;
  link?: string;
  zGoogle?: boolean;
  avatarUrl?: string;
}

// Wizytówka Google Whiteslope Studio
const LINK_WIZYTOWKA_GOOGLE = 'https://maps.app.goo.gl/ijbMhGdJGPKJ2xMZA';

// Kolorowe logo Google jako czysty SVG (brak takiej ikony w lucide-react)
function IkonaGoogle({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={`${className} shrink-0`} aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

interface TrustOverlayProps {
  title?: string;
  score?: number;
  scoreLabel?: string;
  reviews?: TrustReview[];
  ctaHref?: string;
  ctaLabel?: string;
  accentLabel?: string;
}

const DEFAULT_REVIEWS: TrustReview[] = [
  {
    name: 'Dariusz Kuciel',
    company: 'Lokalny przewodnik w Google',
    headline: 'Szybko, sprawnie, elastycznie',
    text: 'Dobre podejście do klienta. Szybko, sprawnie, elastycznie. Warto sprawdzić. Będę korzystał regularnie z usług.',
    rating: 5,
    link: LINK_WIZYTOWKA_GOOGLE,
    zGoogle: true,
  },
  {
    name: 'Sławek Wiesławski',
    company: 'Wiesławski Studio',
    headline: 'Szybkość działania jest świetna',
    text: 'Pierwsze zapytania od klientów pojawiły się bardzo szybko po starcie strony. Dobry i bezproblemowy kontakt.',
    rating: 5,
    link: 'https://wieslawski.studio',
    avatarUrl: '/_resources/reviews/slawekWieslawski.webp',
  },
  {
    name: 'Damian Bogdanowicz',
    company: 'Filmy i fotografia',
    headline: 'Strona robi efekt!',
    text: 'Zupełnie inna jakość. Strona jest estetyczna. Jestem pod wrażeniem!',
    rating: 5,
    link: 'https://damian-bogdanowicz-site.vercel.app/',
    avatarUrl: '/_resources/reviews/damianBogdanowicz.webp',
  },
  {
    name: 'Easylesson.app',
    company: 'Produkt SaaS',
    headline: 'Nasz produkt SaaS dla korepetytorów działa świetnie!',
    text: 'Naszym celem było stworzenie produktu SaaS dla korepetytorów. Chłopaki z Whiteslope wykonali całą stronę, dashboard i tablice interaktywną na której uczniowie mogą rysować i pisać w czasie rzeczywistym. Wszystko działa świetnie! Na pewno będziemy wracać po więcej.',
    rating: 5,
    link: 'https://easylesson.app/',
    avatarUrl: '/_resources/reviews/easylesson.webp',
  },
];

// Dawna zielona ikonka - zastąpiona logo Google na zakładce i w panelu.
// Zostaje w kodzie, bo może się przydać w innym miejscu.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function TrustBadgeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M10.917 6.575c-.155-.669-.287-1.235-.43-1.68l6.634 1.925c.044.013.158.063.315.476c.154.404.294.997.494 1.859l.12.516q.04.172.079.328l-6.012-1.666l-.304-.172c-.43-.245-.508-.302-.564-.38c-.062-.086-.099-.206-.22-.73zm3.425 3.412l5.008 1.387l.304.173c.706.403 1.183.676 1.493.924c.297.238.348.38.352.502c.005.127-.041.287-.327.573c-.294.295-.751.636-1.423 1.136l-.4.296c-.188.14-.359.266-.502.408l-6.805-1.974l.358-.266c.631-.469 1.15-.854 1.503-1.208c.367-.368.638-.783.618-1.316a1.4 1.4 0 0 0-.179-.635m-2.968 4.273l7.012 2.034q-.041.211-.077.457l-.081.527c-.077.5-.191.947-.312 1.325c-.213.665-.268.758-.428.85c-.068.04-.133.056-.269.041c-.166-.018-.379-.078-.742-.184l-5.794-1.68q.104-.222.171-.464c.145-.497.25-1.175.379-2.012l.075-.488c.027-.174.048-.305.066-.406"
        opacity=".5"
      />
      <path
        fill="currentColor"
        d="M7.406 6.073c.572-.639.964-1.074 1.28-1.338c.32-.266.425-.239.458-.23c.043.013.157.064.315.477c.154.404.293.997.494 1.858l.12.516c.093.403.17.738.364 1.008c.199.278.488.442.818.63l.064.035l.357.204c.707.403 1.183.676 1.493.924c.297.238.349.38.353.501c.005.128-.042.287-.327.574c-.294.295-.752.636-1.424 1.136l-.399.296c-.317.235-.584.433-.756.728c-.169.289-.22.627-.284 1.045l-.081.527c-.137.884-.232 1.496-.356 1.922c-.07.24-.137.373-.193.45c-.108-.04-.253-.1-.423-.181a6.5 6.5 0 0 1-1.517-1.022l-.312-.28l-.014-.013a7 7 0 0 0-.43-.37a1.4 1.4 0 0 0-.474-.25c-.324-.094-.659-.031-1.02.037l-.077.014l-.4.075c-.794.147-1.325.243-1.706.25c-.366.007-.443-.072-.484-.129c-.058-.08-.111-.236-.022-.674c.089-.436.289-1.017.58-1.857l.172-.497c.138-.4.25-.72.237-1.057c-.013-.34-.148-.646-.315-1.024l-.208-.47c-.35-.795-.591-1.343-.711-1.762c-.119-.415-.082-.583-.022-.685c.05-.085.139-.175.5-.22c.38-.047.915-.026 1.714.008l.404.017l.076.004c.367.016.703.03 1.015-.107c.303-.134.532-.39.795-.685l.055-.061z"
      />
    </svg>
  );
}

function Stars({
  rating,
  className = '',
  size = 'h-4 w-4',
  animuj,
  opoznienie = 0,
}: {
  rating: number;
  className?: string;
  size?: string;
  // Gdy podane: gwiazdki wskakują po kolei (true) albo chowają się (false)
  animuj?: boolean;
  opoznienie?: number;
}) {
  const gradientBaseId = useId();
  const widoczne = animuj === undefined || animuj;

  return (
    <div className={`flex items-center gap-0.5 ${className}`} role="img" aria-label={`${rating} z 5 gwiazdek`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          className={`${size} origin-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            widoczne ? 'scale-100' : 'scale-0'
          }`}
          style={
            animuj === undefined
              ? undefined
              : { transitionDelay: animuj ? `${opoznienie + index * 80}ms` : '0ms' }
          }
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${gradientBaseId}-${index}`} x1="14.5" x2="1.125" y1="14.332" y2="1.72" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ff9500" />
              <stop offset="1" stopColor="#ffee05" />
            </linearGradient>
          </defs>
          <path
            d="M7.194 2.102a.9.9 0 0 1 1.614 0l1.521 3.082l3.401.494a.9.9 0 0 1 .5 1.535l-2.462 2.4l.581 3.387a.9.9 0 0 1-1.306.948L8.001 12.35l-3.042 1.6A.9.9 0 0 1 3.653 13l.58-3.387l-2.46-2.399a.9.9 0 0 1 .499-1.535l3.4-.494z"
            fill={index < rating ? `url(#${gradientBaseId}-${index})` : '#E5E7EB'}
          />
        </svg>
      ))}
    </div>
  );
}

// Licznik oceny: po otwarciu panelu płynnie rośnie od 0 do wartości docelowej
function useLicznik(cel: number, aktywny: boolean, czasMs = 1100) {
  const [wartosc, setWartosc] = useState(cel);

  useEffect(() => {
    if (!aktywny) {
      setWartosc(0);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWartosc(cel);
      return;
    }

    let klatka = 0;
    const start = performance.now() + 250; // krótkie opóźnienie, aż panel się wysunie

    const krok = (teraz: number) => {
      const postep = Math.min(Math.max((teraz - start) / czasMs, 0), 1);
      const wygladzony = 1 - Math.pow(1 - postep, 3);
      setWartosc(cel * wygladzony);
      if (postep < 1) klatka = requestAnimationFrame(krok);
    };

    klatka = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(klatka);
  }, [aktywny, cel, czasMs]);

  return wartosc;
}

// Karta opinii w stylu wersji mobilnej: biała karta z miękkim cieniem, gwiazdki, cytat,
// stopka z awatarem i niebieski link ze strzałką. Wjeżdża z rozmyciem po otwarciu panelu.
const CIEN_KARTY = '0 1px 2px rgba(0, 0, 0, 0.40), 0 8px 24px rgba(0, 0, 0, 0.50)';

function KartaOpinii({
  review,
  otwarty,
  indeks,
}: {
  review: TrustReview;
  otwarty: boolean;
  indeks: number;
}) {
  return (
    <div
      style={{ transitionDelay: otwarty ? `${250 + indeks * 100}ms` : '0ms' }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        otwarty ? 'translate-y-0 scale-100 opacity-100 blur-0' : 'translate-y-6 scale-95 opacity-0 blur-sm'
      }`}
    >
      <div
        className="flex flex-col rounded-[6px] border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07]"
        style={{ boxShadow: CIEN_KARTY }}
      >
        <Stars rating={review.rating} size="h-3 w-3" className="mb-3" animuj={otwarty} opoznienie={450 + indeks * 100} />

        <p className="mb-3 line-clamp-4 text-[13px] leading-relaxed text-white/75">
          &bdquo;{review.text}&rdquo;
        </p>

        {/* Stopka karty - awatar, imię, firma */}
        <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-3">
          {review.avatarUrl ? (
            <img
              src={review.avatarUrl}
              alt={review.name}
              width={36}
              height={36}
              className="h-[36px] w-[36px] shrink-0 rounded-full object-cover"
            />
          ) : (
            // Brak zdjęcia autora opinii z Google - inicjał zamiast pustego kółka
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-white/15 text-[14px] font-semibold text-white">
              {review.name.charAt(0)}
            </span>
          )}
          <div className="flex min-w-0 flex-col">
            <span className="flex items-center gap-1.5 truncate text-[13px] font-semibold leading-tight text-white">
              {review.name}
              {review.zGoogle && <IkonaGoogle className="h-3.5 w-3.5" />}
            </span>
            <span className="truncate text-[11px] text-white/50">{review.company}</span>
          </div>
        </div>

        {review.link && (
          <a
            href={review.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center text-[13px] font-medium text-[#0070ff]"
          >
            {review.zGoogle ? 'Zobacz opinię w Google' : 'Zobacz realizację'}
            <ArrowRight className="ml-1.5 h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        )}
      </div>
    </div>
  );
}

// Boczna zakladka z opiniami jest na razie ukryta na calej stronie (opinie pokazuje sekcja
// na stronie glownej). Zeby ja przywrocic, wystarczy ustawic true.
const ZAKLADKA_OPINII_WIDOCZNA: boolean = false;

export default function TrustOverlay({
  title = 'Opinie klientów',
  score = 5.0,
  scoreLabel = 'Trust score',
  reviews = DEFAULT_REVIEWS,
  ctaHref = '/contact',
  ctaLabel = 'Napisz do nas',
  accentLabel = 'SPRAWDŹ OPINIE',
}: TrustOverlayProps) {
  const [open, setOpen] = useState(false);
  // Zakładka pojawia się dopiero po wyjściu poza sekcję hero (pierwsza sekcja strony)
  const [poZaHero, setPoZaHero] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sprawdzamy_pozycje = () => {
      const hero = document.querySelector('main section');
      // Bez hero (inna podstrona) zakładka jest od razu widoczna
      const poZa = hero ? hero.getBoundingClientRect().bottom < 120 : true;
      setPoZaHero(poZa);
      if (!poZa) setOpen(false);
    };
    sprawdzamy_pozycje();
    window.addEventListener('scroll', sprawdzamy_pozycje, { passive: true });
    window.addEventListener('resize', sprawdzamy_pozycje);
    return () => {
      window.removeEventListener('scroll', sprawdzamy_pozycje);
      window.removeEventListener('resize', sprawdzamy_pozycje);
    };
  }, []);

  const scoreText = useMemo(() => score.toFixed(1), [score]);
  const licznik = useLicznik(score, open);

  // Funkcje obsługujące najechanie i zjechanie myszką
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 150); // 150ms opóźnienia pozwala na płynne przesunięcie kursora z zakładki na panel
  };

  if (!ZAKLADKA_OPINII_WIDOCZNA) return null;

  return (
    <>
      {/* ZAKŁADKA BOCZNA - czarna, wąska (42px), żeby nie nachodziła na treść sekcji.
          Delikatnie pulsuje białą poświatą, a po jej powierzchni co kilka sekund przejeżdża błysk. */}
      <button
        type="button"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-hidden={!poZaHero}
        tabIndex={poZaHero ? 0 : -1}
        aria-label="Pokaż opinie klientów"
        className={`fixed left-0 top-1/2 z-40 hidden w-[42px] -translate-y-1/2 cursor-pointer flex-col items-center gap-2 rounded-r-2xl border border-l-0 border-white/20 bg-black/85 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 ease-out hover:border-white/40 md:flex motion-safe:animate-[trust-glow_7s_ease-in-out_infinite] ${
          open || !poZaHero
            ? '-translate-x-full opacity-0'
            : 'translate-x-0 opacity-100 delay-150'
        } ${poZaHero ? '' : 'pointer-events-none'}`}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-r-2xl">
          <span className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent motion-safe:animate-[trust-shimmer_12s_ease-in-out_infinite]" />
        </span>

        <span className="relative rotate-180 text-[10px] font-semibold uppercase tracking-[0.02em] text-white/80 [writing-mode:vertical-lr]">
          {accentLabel}
        </span>

        <IkonaGoogle className="relative h-5 w-5" />

        <span className="relative text-[15px] font-semibold text-white">{scoreText}</span>
      </button>

      {/* Tło przyciemniające tylko dla mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/5 transition-opacity md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* WŁAŚCIWY PANEL BOCZNY - czarny jak sekcja opinii w wersji mobilnej,
          z subtelnym odbiciem światła przy otwarciu i kartami wjeżdżającymi po kolei */}
      <aside
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-hidden={!open}
        className={`fixed bottom-0 left-0 top-0 z-50 flex w-full max-w-[400px] flex-col overflow-hidden border-r border-white/10 bg-black shadow-[0_16px_48px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Odbicie światła przy otwarciu (neutralne, bez kolorów) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div
            className={`absolute -inset-y-10 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent ${
              open
                ? 'translate-x-[320%] transition-transform duration-[1400ms] delay-200 ease-out'
                : '-translate-x-full transition-none'
            }`}
          />
        </div>

        {/* Górna belka panelu - nagłówek i ocena jak w wersji mobilnej */}
        <div className="relative z-10 flex shrink-0 items-start justify-between gap-4 border-b border-white/10 p-6">
          <div className="flex flex-col">
            <p className="hero-mobile-h1 mb-3 max-w-[280px] text-[22px] leading-[1.25] tracking-tight text-white text-balance">
              Zobacz, komu ostatnio poprawiliśmy dzień
            </p>
            <div className="flex items-center gap-2">
              <Stars rating={5} size="h-4 w-4" animuj={open} opoznienie={250} />
              <span className="text-[15px] font-semibold tabular-nums text-white">{licznik.toFixed(1)}</span>
              <span className="text-[13px] text-white/70">
                średnia ocen &middot; {reviews.length} opinie
              </span>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded-full border border-white/20 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Zamknij panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Lista opinii (przewijana) */}
        <div className="relative z-10 flex-1 overflow-y-auto p-5 [scrollbar-color:rgba(255,255,255,0.2)_transparent] [scrollbar-width:thin]">
          <div className="flex flex-col gap-4">
            {reviews.map((review, index) => (
              <KartaOpinii key={`${review.name}-${index}`} review={review} otwarty={open} indeks={index} />
            ))}
          </div>
        </div>

        {/* Stopka panelu - biała pigułka z logo Google jak w wersji mobilnej */}
        <div className="relative z-10 flex shrink-0 justify-center border-t border-white/10 p-5">
          <a
            href={LINK_WIZYTOWKA_GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-medium text-zinc-950 shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform active:scale-95"
          >
            <IkonaGoogle className="h-4 w-4" />
            Zobacz opinie na wizytówce Google
          </a>
        </div>
      </aside>
    </>
  );
}
