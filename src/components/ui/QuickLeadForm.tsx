'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MessageSquare, Phone } from 'lucide-react';
import { useTresciHero } from '@/domeny/hero/tresci';
import { IKONA_MEET } from '@/wspolne/dane/meet';
import { Przycisk } from '@/wspolne/ui/Przycisk';

const LIMIT_WIADOMOSCI = 1000;

// Pola w ukladzie pionowym: bez ikon, etykieta nad polem.
const POLE_JASNE =
  'bg-white border border-zinc-400 hover:border-zinc-950 text-zinc-950 placeholder-zinc-500';
const POLE_CIEMNE =
  'bg-transparent border border-white/30 hover:border-white text-white placeholder-zinc-500';
const KLASY_POLA_WSPOLNE =
  'w-full focus:border-marka-chaber focus:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber rounded-[6px] px-3 py-3 text-[13px] sm:text-[15px] transition-colors duration-300';
const klasy_pola_prostego = (ciemny: boolean, zwarty = false) =>
  `${ciemny ? POLE_CIEMNE : POLE_JASNE} ${KLASY_POLA_WSPOLNE}${zwarty ? ' !px-2.5 !py-2 !text-[13px]' : ''}`;

function PoleZEtykieta({ id, etykieta, ciemny, children, className = '' }: { id: string; etykieta: string; ciemny: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className={`text-[13px] font-semibold ${ciemny ? 'text-white' : 'text-zinc-950'}`}>
        {etykieta}
      </label>
      {children}
    </div>
  );
}

// Flaga Polski (proporcje 8:5) przy prefiksie +48.
function FlagaPolski() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 10" className="h-3.5 w-[22px] shrink-0 rounded-[2px] ring-1 ring-zinc-300">
      <rect width="16" height="5" fill="#ffffff" />
      <rect y="5" width="16" height="5" fill="#dc143c" />
    </svg>
  );
}

// placeholder-zinc-700 zamiast zinc-500: mocniejszy kontrast na białym tle (ok. 8:1),
// z zapasem ponad próg WCAG 2.0 AA dla tekstu.
const KLASY_POLA =
  'w-full bg-white border border-zinc-400 hover:border-zinc-950 focus:border-marka-chaber focus:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber rounded-[6px] pl-9 pr-3 py-3 text-[13px] sm:text-[15px] text-zinc-950 placeholder-zinc-500 transition-colors duration-300';

/**
 * Formularz szybkiego kontaktu (bezpłatna wizualizacja strony).
 * Uzywany na podstronie /darmowy-projekt oraz pod Hero na stronach ofertowych.
 */
// "pionowy": uklad bardziej kwadratowy (pola jedno pod drugim), szerokosc wyznacza kolumna rodzica,
// a naglowek zostaje tylko na telefonie, bo na komputerze stoi nad formularzem.
// W ukladzie pionowym formularz ma pola jak u konkurencji: imie i nazwisko, e-mail, telefon z prefiksem +48
// (tylko Polska) i zgoda telekomunikacyjna, bez pola wiadomosci.
// "ciemny": ciemna karta (czarne tlo), uzywana na telefonie pod hero. Przycisk wysylania to przycisk marki (Przycisk) w jednolitym karminie (marka-pomarancz, jak "Poproś o wycenę" w cenniku), bez gradientu.
// "naglowek": wlasny naglowek na gorze karty (zastepuje domyslne zdanie).
// "wyborRozmowy": dodatkowy wybor formy rozmowy (online lub telefon), do okna "Zostaw numer"; "dopisek" trafia do wiadomosci dla firmy (np. kod rabatowy i zrodlo zgloszenia).
// "bezRamki": formularz bez wlasnej karty (ramka, tlo, odstepy), gdy stoi juz w oknie. "komunikatPoWyslaniu": wlasne podziekowanie zamiast tego o bezplatnej wizualizacji.
type FormaRozmowy = 'online' | 'telefon';
const OPIS_ROZMOWY_DLA_FIRMY: Record<FormaRozmowy, string> = { online: 'rozmowa online (Google Meet)', telefon: 'rozmowa telefoniczna' };

export default function QuickLeadForm({ pionowy = false, zwarty = false, naglowek, ciemny = false, wyborRozmowy = false, dopisek, bezRamki = false, komunikatPoWyslaniu }: {
  pionowy?: boolean;
  // Mniejsze pola i odstępy, imię i e-mail obok siebie (karta w hero na komputerze)
  zwarty?: boolean;
  naglowek?: React.ReactNode;
  ciemny?: boolean;
  wyborRozmowy?: boolean;
  dopisek?: string;
  bezRamki?: boolean;
  komunikatPoWyslaniu?: { tytul: string; opis: string };
}) {
  const t = useTresciHero().szybkiFormularz;
  const szerokoscKarty = pionowy ? 'max-w-none' : 'max-w-[720px]';
  const tloKarty = bezRamki
    ? ''
    : ciemny
      ? 'bg-[#0c0c0c] border-white/10 border p-5 sm:p-7'
      : zwarty ? 'bg-white border-zinc-200 shadow-karta-mocny border p-5' : 'bg-white border-zinc-200 shadow-karta-mocny border p-5 sm:p-7';
  const tekstDrugi = ciemny ? 'text-zinc-400' : 'text-zinc-600';
  // numery wierszy siatki: w ukladzie pionowym jest jedna kolumna, wiec kontakt i zgoda schodza nizej
  const kontakt = pionowy ? '' : 'col-start-2 row-start-2';
  const zgodaWiersz = pionowy ? '' : 'row-start-3';
  // Unikalny przedrostek identyfikatorow: ten sam formularz bywa w DOM dwa razy (komputer i telefon),
  // a powtorzone id sprawialo, ze klikniecie napisu przy zgodzie zaznaczalo ukryte pole, nie widoczne.
  const uid = useId();
  const [wiadomosc, setWiadomosc] = useState('');
  const [imie, setImie] = useState('');
  const [telefon, setTelefon] = useState('');
  const [email, setEmail] = useState('');
  const [zgoda, setZgoda] = useState(false);
  const [forma, setForma] = useState<FormaRozmowy>('online');
  const [firma, setFirma] = useState(''); // honeypot - ukryte pole na boty

  const [blad, setBlad] = useState('');
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslano, setWyslano] = useState(false);

  const telefon_wymagany = !wyborRozmowy || forma === 'telefon';
  const telefon_pominiety_przy_wysylce = (pion: boolean, cyfry: string, surowy: string) => (cyfry.length === 0 ? '' : pion ? `+48 ${cyfry}` : surowy);

  const wysyla_zgloszenie = async (e: React.FormEvent) => {
    e.preventDefault();
    setBlad('');

    const cyfry_telefonu = telefon.replace(/\D/g, '');
    if (pionowy && imie.trim().length < 2) {
      setBlad(t.bledy.imie);
      return;
    }
    // W oknie "Zostaw numer" telefon jest opcjonalny (wymagany jest e-mail), chyba ze ktos wybral rozmowe telefoniczna: wtedy bez numeru nie mamy gdzie zadzwonic.
    const telefon_pominiety = !telefon_wymagany && cyfry_telefonu.length === 0;
    if (!telefon_pominiety && (pionowy ? cyfry_telefonu.length !== 9 : !/^[+]?[\d\s\-()]{9,}$/.test(telefon.trim()))) {
      setBlad(t.bledy.telefon);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setBlad(t.bledy.email);
      return;
    }
    if (!zgoda) {
      setBlad(t.bledy.zgoda);
      return;
    }

    setWysylanie(true);
    try {
      const odpowiedz = await fetch('/api/quick-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imie: pionowy ? imie.trim() : undefined,
          telefon: telefon_pominiety_przy_wysylce(pionowy, cyfry_telefonu, telefon),
          email,
          wiadomosc: wyborRozmowy ? [dopisek, `Forma rozmowy: ${OPIS_ROZMOWY_DLA_FIRMY[forma]}`, wiadomosc].filter(Boolean).join('\n') : wiadomosc,
          rodzaj: wyborRozmowy ? 'rozmowa' : undefined,
          zgoda,
          firma,
        }),
      });

      const dane = await odpowiedz.json().catch(() => ({}));

      if (!odpowiedz.ok || !dane.success) {
        throw new Error(dane.error || t.bledy.wysylka);
      }

      setWyslano(true);
    } catch (wyjatek: unknown) {
      setBlad(wyjatek instanceof Error ? wyjatek.message : t.bledy.wysylka);
    } finally {
      setWysylanie(false);
    }
  };

  if (wyslano) {
    return (
      <div className={`w-full ${szerokoscKarty} mx-auto ${tloKarty} rounded-[6px] text-center ${bezRamki ? 'py-6' : ''}`}>
        <CheckCircle2 className="w-10 h-10 text-marka-chaber mx-auto mb-3" aria-hidden />
        <p className={`text-[22px] font-bold mb-2 ${ciemny ? 'text-white' : 'text-zinc-950'}`}>{komunikatPoWyslaniu?.tytul ?? t.wyslano.tytul}</p>
        <p className={`text-[14px] ${tekstDrugi} leading-relaxed max-w-[440px] mx-auto`}>
          {komunikatPoWyslaniu?.opis ?? t.wyslano.opis}
        </p>
        {!komunikatPoWyslaniu && <p className={`mt-4 text-[12px] ${tekstDrugi} leading-relaxed max-w-[440px] mx-auto ${ciemny ? 'bg-white/5' : 'bg-zinc-50'} border-l-[3px] border-marka-chaber rounded-r-[4px] px-4 py-3 text-left`}>
          {t.wyslano.przypomnienie}
        </p>}
      </div>
    );
  }

  return (
    <div className={`w-full ${szerokoscKarty} mx-auto ${tloKarty} rounded-[6px]`}>
      {naglowek && <div className={zwarty ? 'mb-3' : 'mb-5'}>{naglowek}</div>}
      {/* Reszta zdania lżejsza (font-medium), akcent tylko na "bezpłatną wizualizację" */}
      <p className={`text-[19px] sm:text-[24px] font-medium text-zinc-800 leading-[1.25] tracking-tight text-center max-w-[460px] mx-auto mb-5 text-balance ${bezRamki || (pionowy && naglowek) ? 'hidden' : pionowy ? 'md:hidden' : ''}`}>
        <MessageSquare className="inline-block align-[-3px] mr-2 w-5 h-5 text-zinc-800" aria-hidden />
        {t.intro}{' '}
        <span className="font-bold text-zinc-950">{t.introMocne}</span>{' '}
        {t.introKoniec}
      </p>

      {/* Dwie kolumny również na telefonie: wiadomość po lewej, kontakt po prawej */}
      <form onSubmit={wysyla_zgloszenie} className={`grid gap-3 sm:gap-4 ${pionowy ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {!pionowy && (
          <>
        {/* Etykieta w osobnym wierszu siatki - wyrównuje górne krawędzie obu kolumn */}
        <div className="col-start-1 row-start-1 flex items-center justify-between">
          <label htmlFor={`${uid}-wiadomosc`} className="text-[13px] font-semibold text-zinc-950">
            {t.wiadomosc}
          </label>
          <span className="text-[11px] text-zinc-500">
            {wiadomosc.length}/{LIMIT_WIADOMOSCI}
          </span>
        </div>

        <div className="col-start-1 row-start-2 flex flex-col">
          <textarea
            id={`${uid}-wiadomosc`}
            name="wiadomosc"
            maxLength={LIMIT_WIADOMOSCI}
            value={wiadomosc}
            onChange={(e) => setWiadomosc(e.target.value)}
            placeholder={t.wiadomoscPrzyklad}
            className={`flex-1 min-h-[132px] w-full bg-white border border-zinc-400 hover:border-zinc-950 focus:border-marka-chaber focus:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber rounded-[6px] px-3 py-3 text-[13px] sm:text-[15px] text-zinc-950 placeholder-zinc-500 resize-none transition-colors duration-300`}
          />
        </div>
          </>
        )}

        <div className={`${kontakt} ${zwarty ? 'grid grid-cols-2 gap-x-3 gap-y-2.5' : 'flex flex-col gap-3'}`}>
          {pionowy ? (
            <>
              <PoleZEtykieta id={`${uid}-imie`} etykieta={t.imie} ciemny={ciemny}>
                <input
                  id={`${uid}-imie`}
                  name="imie"
                  type="text"
                  autoComplete="name"
                  required
                  value={imie}
                  onChange={(e) => setImie(e.target.value)}
                  placeholder={t.imiePrzyklad}
                  className={klasy_pola_prostego(ciemny, zwarty)}
                />
              </PoleZEtykieta>
              <PoleZEtykieta id={`${uid}-email`} etykieta={t.email} ciemny={ciemny}>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPrzyklad}
                  className={klasy_pola_prostego(ciemny, zwarty)}
                />
              </PoleZEtykieta>
              <PoleZEtykieta id={`${uid}-telefon`} etykieta={telefon_wymagany ? t.telefon : `${t.telefon} ${t.opcjonalnie}`} ciemny={ciemny} className={zwarty ? 'col-span-2' : ''}>
                <div className={`flex overflow-hidden rounded-[6px] border transition-colors duration-300 focus-within:border-marka-chaber focus-within:ring-2 focus-within:ring-marka-chaber ${ciemny ? 'border-white/30 hover:border-white' : 'border-zinc-400 bg-white hover:border-zinc-950'}`}>
                  <span className={`flex shrink-0 items-center gap-2 border-r px-3 text-[14px] ${ciemny ? 'border-white/20 bg-white/5 text-zinc-300' : 'border-zinc-200 bg-zinc-50 text-zinc-700'}`}>
                    <FlagaPolski />
                    +48
                  </span>
                  <input
                    id={`${uid}-telefon`}
                    name="telefon"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    required={telefon_wymagany}
                    value={telefon}
                    onChange={(e) => setTelefon(e.target.value)}
                    placeholder={t.telefonPrzyklad}
                    className={`w-full bg-transparent px-3 ${zwarty ? 'py-2 text-[14px]' : 'py-3 text-[13px] sm:text-[15px]'} placeholder-zinc-500 focus:outline-none ${ciemny ? 'text-white' : 'text-zinc-950'}`}
                  />
                </div>
              </PoleZEtykieta>
            </>
          ) : (
            <>
          <div className="relative">
            <label htmlFor={`${uid}-telefon`} className="sr-only">
              {t.telefonKrotki}
            </label>
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" aria-hidden />
            <input
              id={`${uid}-telefon`}
              name="telefon"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={telefon}
              onChange={(e) => setTelefon(e.target.value)}
              placeholder="123 123 123"
              className={KLASY_POLA}
            />
          </div>

          <div className="relative">
            <label htmlFor={`${uid}-email`} className="sr-only">
              {t.emailKrotki}
            </label>
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" aria-hidden />
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailKrotki}
              className={KLASY_POLA}
            />
          </div>

            </>
          )}

          {wyborRozmowy && (
            <div role="radiogroup" aria-label={t.rozmowa.etykieta} className={`flex flex-col gap-1.5 ${zwarty ? 'col-span-2' : ''}`}>
              <span className={`text-[13px] font-semibold ${ciemny ? 'text-white' : 'text-zinc-950'}`}>{t.rozmowa.etykieta}</span>
              <div className="grid grid-cols-2 gap-2">
                {(['online', 'telefon'] as const).map((wartosc) => {
                  const wybrane = forma === wartosc;
                  return (
                    <button
                      key={wartosc}
                      type="button"
                      role="radio"
                      aria-checked={wybrane}
                      onClick={() => setForma(wartosc)}
                      className={`flex cursor-pointer items-center gap-2 rounded-[6px] border-2 px-2.5 ${zwarty ? 'py-1.5' : 'py-2.5'} sm:gap-2.5 sm:px-3 text-left text-[13px] font-medium leading-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber sm:text-[14px] ${wybrane ? 'border-marka-niebieski bg-marka-mgielka-jasna/60 text-zinc-950' : 'border-zinc-300 bg-white text-zinc-950 hover:border-zinc-950'}`}
                    >
                      {/* pole wyboru: puste, gdy opcja nie jest zaznaczona, z ptaszkiem na niebieskim tle, gdy jest */}
                      <span aria-hidden className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border-2 ${wybrane ? 'border-marka-niebieski bg-marka-niebieski' : 'border-zinc-400 bg-white'}`}>
                        {wybrane && (
                          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2.5 6.5 L5 9 L9.5 3.5" />
                          </svg>
                        )}
                      </span>
                      {wartosc === 'online' ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={IKONA_MEET} alt="" width={22} height={18} className="h-[18px] w-[22px] shrink-0 object-contain" />
                      ) : (
                        <svg aria-hidden viewBox="0 0 24 24" className="h-[22px] w-[22px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                          <path d="M10.5 5.5 H13.5" />
                          <circle cx="12" cy="18" r="0.9" fill="currentColor" stroke="none" />
                        </svg>
                      )}
                      <span>{t.rozmowa[wartosc]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <Przycisk type="submit" kolor="niebieski" disabled={wysylanie} className={`mt-auto w-full ${zwarty ? 'col-span-2 h-[44px]' : 'h-[52px]'} !border-marka-pomarancz !bg-marka-pomarancz !text-marka-biel !shadow-none hover:!bg-marka-pomarancz/85`}>
            {wysylanie ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                {t.wysylanie}
              </>
            ) : (
              pionowy ? t.wyslij : t.potwierdz
            )}
          </Przycisk>
        </div>

        {/* Honeypot - ukryty przed użytkownikiem, wypełniają go boty */}
        <input
          type="text"
          name="firma"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={firma}
          onChange={(e) => setFirma(e.target.value)}
          className="absolute left-[-9999px] w-px h-px opacity-0"
        />

        <div className={`col-span-full ${zgodaWiersz}`}>
          <label htmlFor={`${uid}-zgoda`} className="flex items-start gap-2.5 cursor-pointer">
            <input
              id={`${uid}-zgoda`}
              name="zgoda"
              type="checkbox"
              required
              checked={zgoda}
              onChange={(e) => setZgoda(e.target.checked)}
              className={`mt-0.5 w-5 h-5 shrink-0 rounded-[3px] ${ciemny ? 'accent-white' : 'accent-black'}`}
            />
            <span className={`text-[12px] ${tekstDrugi} leading-relaxed`}>
              {pionowy ? t.zgodaPionowa : t.zgodaKrotka}
            </span>
          </label>

          <p className={`mt-2 text-[11px] leading-relaxed text-zinc-500`}>
            {t.administrator}{' '}
            <Link
              href="/privacy&cookies/privacyPolicy"
              className={`underline underline-offset-2 ${ciemny ? 'text-white' : 'text-zinc-950'}`}
            >
              {t.szczegoly}
            </Link>
          </p>

          {blad && (
            <p role="alert" className="mt-2 text-red-700 text-[13px]">
              {blad}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
