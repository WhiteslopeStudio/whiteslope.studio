'use client';

import { useTresciHero } from './tresci';
import { Mail, Phone } from 'lucide-react';

// Dane kontaktowe zespołu (te same numery i adres co w pływającym widżecie "Szybki kontakt")
const KONTAKTY_TELEFONICZNE = [
  { imie: 'Patryk', telefon: '+48 662 581 368' },
  { imie: 'Mateusz', telefon: '+48 731 721 760' },
] as const;

const ADRES_EMAIL = 'kontakt@whiteslope.studio';

// Mała karta szybkiego kontaktu pod kartą bezpłatnej wizualizacji (hero, desktop):
// ciemne, półprzezroczyste okienko z numerami telefonów i adresem e-mail.
export default function KartaKontakt() {
  const tresci = useTresciHero();
  return (
    <div className="rounded-[6px] bg-black/45 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.30)] backdrop-blur-md">
      <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-white/60">
        {tresci.szybkiKontakt}
      </p>
      <div className="flex flex-col gap-2">
        {KONTAKTY_TELEFONICZNE.map((kontakt) => (
          <a
            key={kontakt.imie}
            href={`tel:${kontakt.telefon.replace(/\s+/g, '')}`}
            className="group flex cursor-pointer items-start gap-2.5 text-white"
          >
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-white" />
            <span>
              <span className="block text-[14px] font-medium">{kontakt.telefon}</span>
              <span className="block text-[12px] text-white/60">{`${kontakt.imie}: ${tresci.zakresyTelefonow[kontakt.imie]}`}</span>
            </span>
          </a>
        ))}
        <a
          href={`mailto:${ADRES_EMAIL}`}
          className="group flex cursor-pointer items-center gap-2.5 text-white"
        >
          <Mail className="h-4 w-4 shrink-0 text-white/60 transition-colors group-hover:text-white" />
          <span className="text-[14px] font-medium">{ADRES_EMAIL}</span>
        </a>
      </div>
    </div>
  );
}
