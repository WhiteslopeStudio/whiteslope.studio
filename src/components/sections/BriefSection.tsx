'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CheckCircle, Mail, Phone, MapPin, Clock, Send, AlertCircle } from 'lucide-react';

// Formularz kontaktowy zgodny z WCAG 2.0 AA: etykiety powiązane z polami (id/htmlFor),
// komunikaty błędów czytane przez czytniki ekranu (role="alert", aria-describedby),
// widoczny fokus, kontrast tekstu min. 4.5:1 oraz błędy oznaczone ikoną i tekstem,
// a nie samym kolorem.

type WlasciwosciPola = {
  id: string;
  etykieta: string;
  blad?: string;
  autoComplete?: string;
  type?: string;
  value: string;
  onChange: (wartosc: string) => void;
  placeholder: string;
};

const KLASY_POLA =
  'w-full rounded-lg border border-zinc-600 bg-white/[0.04] px-4 py-3.5 text-[16px] text-white placeholder-zinc-400 transition-colors duration-300 hover:border-zinc-300 focus:border-[#9db8ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9db8ff] aria-[invalid=true]:border-red-400';

function KomunikatBledu({ id, tresc }: { id: string; tresc?: string }) {
  if (!tresc) return null;
  return (
    <p id={id} role="alert" className="mt-2 ml-1 flex items-center gap-1.5 text-[14px] text-red-300">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {tresc}
    </p>
  );
}

function EtykietaPola({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <label htmlFor={id} className="mb-2 ml-1 block text-[15px] font-medium text-white">
      {children} <span aria-hidden="true" className="text-[#9db8ff]">*</span>
      <span className="sr-only"> (pole wymagane)</span>
    </label>
  );
}

function PoleTekstowe({ id, etykieta, blad, autoComplete, type = 'text', value, onChange, placeholder }: WlasciwosciPola) {
  const idBledu = `${id}-blad`;
  return (
    <div>
      <EtykietaPola id={id}>{etykieta}</EtykietaPola>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-required="true"
        aria-invalid={blad ? true : undefined}
        aria-describedby={blad ? idBledu : undefined}
        className={KLASY_POLA}
      />
      <KomunikatBledu id={idBledu} tresc={blad} />
    </div>
  );
}

// Wiersz z danymi kontaktowymi (ikona + podpis + wartość)
function WierszKontaktu({
  ikona: Ikona,
  podpis,
  children,
}: {
  ikona: React.ComponentType<{ className?: string; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  podpis: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Ikona className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.5} aria-hidden={true} />
      <div>
        <div className="mb-0.5 text-[13px] text-zinc-300">{podpis}</div>
        {children}
      </div>
    </div>
  );
}

const KLASY_LINKU = 'block text-[16px] font-medium text-white underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none';

// Dwa prostokatne zdjecia obok siebie: Mateusz po lewej, Patryk po prawej
const OSOBY_KONTAKTOWE = [
  { imie: 'Mateusz', rola: 'Web Designer', src: '/_resources/team/Mati_new.jpg', pozycja: '50% 15%' },
  { imie: 'Patryk', rola: 'Fullstack Developer', src: '/_resources/team/Patryk_new.jpg', pozycja: '50% 20%' },
];

function ZdjeciaZespolu() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {OSOBY_KONTAKTOWE.map((osoba) => (
        <figure key={osoba.imie} className="m-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-zinc-800">
            <Image
              src={osoba.src}
              alt={`${osoba.imie} z Whiteslope Studio`}
              fill
              sizes="(min-width: 1024px) 20vw, 50vw"
              className="object-cover"
              style={{ objectPosition: osoba.pozycja }}
            />
          </div>
          <figcaption className="mt-3">
            <span className="block text-[16px] font-medium text-white">{osoba.imie}</span>
            <span className="block text-[14px] text-zinc-400">{osoba.rola}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function BriefSection() {
  const [imieNazwisko, setImieNazwisko] = useState('');
  const [email, setEmail] = useState('');
  const [tytul, setTytul] = useState('');
  const [tresc, setTresc] = useState('');

  const [bledy, setBledy] = useState<Record<string, string>>({});
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslano, setWyslano] = useState(false);
  const [bladWysylki, setBladWysylki] = useState('');

  const waliduje_formularz = () => {
    const nowe_bledy: Record<string, string> = {};

    if (!imieNazwisko.trim() || imieNazwisko.trim().length < 2) {
      nowe_bledy.imieNazwisko = 'Podaje się imię i nazwisko (min. 2 znaki)';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nowe_bledy.email = 'Podaje się prawidłowy adres email';
    }
    if (!tytul.trim()) {
      nowe_bledy.tytul = 'Podaje się temat wiadomości';
    }
    if (!tresc.trim() || tresc.trim().length < 20) {
      nowe_bledy.tresc = 'Opisuje się wiadomość (min. 20 znaków)';
    }

    setBledy(nowe_bledy);
    return Object.keys(nowe_bledy).length === 0;
  };

  const wysyla_wiadomosc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waliduje_formularz()) return;

    setWysylanie(true);
    setBladWysylki('');
    try {
      const odpowiedz = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'quick',
          formData: {
            name: imieNazwisko,
            email,
            phone: '',
            company: '',
            projectType: '',
            budget: '',
            timeline: 'Nie określono',
            description: tresc,
            requirements: [],
            inspirations: '',
            hasExistingSite: false,
            currentSiteUrl: '',
            preferredContact: 'email',
            contactHours: '',
            subject: tytul,
          },
        }),
      });

      if (!odpowiedz.ok) {
        const dane_bledu = await odpowiedz.json().catch(() => ({}));
        throw new Error(dane_bledu.error || 'Błąd serwera');
      }

      setWyslano(true);
    } catch (blad: unknown) {
      const wiadomosc_bledu = blad instanceof Error ? blad.message : '';
      setBladWysylki(
        `Wystąpił błąd podczas wysyłania${wiadomosc_bledu ? `: ${wiadomosc_bledu}` : ''}. Spróbuj ponownie lub napisz na kontakt@whiteslope.studio`
      );
    } finally {
      setWysylanie(false);
    }
  };

  return (
    <section id="BriefHomePage" className="relative w-full bg-black py-[96px]" aria-labelledby="brief-naglowek">
      <div className="mx-auto w-full max-w-[1640px] px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          {/* LEWO: male zdjecia w masce sygnetu i dane kontaktowe */}
          <div className="flex max-w-[560px] flex-col justify-center gap-12">
            <div>
              <p className="mb-5 text-[15px] text-zinc-300">Po drugiej stronie jesteśmy my</p>
              <ZdjeciaZespolu />
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              <WierszKontaktu ikona={Mail} podpis="Email">
                <a href="mailto:kontakt@whiteslope.studio" className={KLASY_LINKU}>kontakt@whiteslope.studio</a>
              </WierszKontaktu>
              <WierszKontaktu ikona={Phone} podpis="Telefon">
                <a href="tel:+48731721760" className={`${KLASY_LINKU} mb-1`}>+48 731 721 760 <span className="font-normal text-zinc-400">(Mateusz)</span></a>
                <a href="tel:+48662581368" className={KLASY_LINKU}>+48 662 581 368 <span className="font-normal text-zinc-400">(Patryk)</span></a>
              </WierszKontaktu>
              <WierszKontaktu ikona={MapPin} podpis="Lokalizacja">
                <div className="text-[16px] font-medium text-white">Białystok, Polska</div>
              </WierszKontaktu>
              <WierszKontaktu ikona={Clock} podpis="Godziny pracy">
                <div className="text-[16px] font-medium text-white">Pon – Pt: 9:00 – 20:00</div>
              </WierszKontaktu>
            </div>
          </div>

          {/* PRAWO: nagłówek i formularz bez karty */}
          <div className="flex w-full flex-col justify-center">
            <h2 id="brief-naglowek" className="hero-mobile-h1 mb-4 max-w-[640px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white text-balance">
              Napisz do nas
            </h2>
            <p className="mb-10 max-w-[520px] text-[18px] leading-relaxed text-zinc-300">
              Opisz krótko, czego potrzebujesz. Odpowiadamy najszybciej jak to możliwe, zwykle w ciągu jednego dnia roboczego.
            </p>
            {wyslano ? (
              <div role="status" className="py-12">
                <CheckCircle className="mb-6 h-10 w-10 text-[#9db8ff]" aria-hidden="true" />
                <p className="hero-mobile-h1 mb-3 text-[28px] leading-[1.25] tracking-tight text-white">Dziękujemy!</p>
                <p className="max-w-[480px] text-[17px] leading-relaxed text-zinc-300">
                  Wiadomość została wysłana. Odezwiemy się na podany adres email tak szybko, jak to możliwe.
                </p>
              </div>
            ) : (
              <form onSubmit={wysyla_wiadomosc} noValidate className="space-y-5" aria-label="Formularz kontaktowy">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <PoleTekstowe
                    id="brief-imie"
                    etykieta="Imię i nazwisko"
                    autoComplete="name"
                    value={imieNazwisko}
                    onChange={setImieNazwisko}
                    placeholder="Jan Kowalski"
                    blad={bledy.imieNazwisko}
                  />
                  <PoleTekstowe
                    id="brief-email"
                    etykieta="Email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="jan@example.com"
                    blad={bledy.email}
                  />
                </div>
                <PoleTekstowe
                  id="brief-tytul"
                  etykieta="Tytuł"
                  value={tytul}
                  onChange={setTytul}
                  placeholder="np. Wycena strony internetowej"
                  blad={bledy.tytul}
                />

                <div>
                  <EtykietaPola id="brief-tresc">Treść wiadomości</EtykietaPola>
                  <textarea
                    id="brief-tresc"
                    name="brief-tresc"
                    value={tresc}
                    onChange={(e) => setTresc(e.target.value)}
                    placeholder="Opisz, w czym możemy Ci pomóc..."
                    rows={6}
                    aria-required="true"
                    aria-invalid={bledy.tresc ? true : undefined}
                    aria-describedby={bledy.tresc ? 'brief-tresc-blad' : undefined}
                    className={`${KLASY_POLA} resize-y`}
                  />
                  <KomunikatBledu id="brief-tresc-blad" tresc={bledy.tresc} />
                </div>

                {bladWysylki && (
                  <p role="alert" className="flex items-start gap-2 text-[15px] text-red-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {bladWysylki}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={wysylanie}
                  aria-busy={wysylanie}
                  className="group inline-flex h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-white px-8 text-[15px] font-medium text-zinc-950 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9db8ff] focus-visible:ring-offset-2 focus-visible:ring-offset-black active:scale-95 disabled:opacity-60 sm:w-auto"
                >
                  {wysylanie ? (
                    <>
                      <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-zinc-950" aria-hidden="true" />
                      Wysyłanie...
                    </>
                  ) : (
                    <>
                      Wyślij wiadomość
                      <Send className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
