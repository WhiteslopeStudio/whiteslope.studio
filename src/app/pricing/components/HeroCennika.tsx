import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import EmblematBadge from '@/components/ui/EmblematBadge';
import { IkonaLokalizacji, IkonaPlatnosci, IkonaPotwierdzenia } from '@/components/ui/BadgeIcons';
import KartaPrezent from '@/components/ui/KartaPrezent';
import KartaKontakt from '@/components/ui/KartaKontakt';
import { KATEGORIE_CENNIKA } from './kategorie';

// Góra cennika w stylu hero ze strony głównej: ciemny zaokrąglony panel, odznaki,
// lekki nagłówek, pigułki i karty kontaktu po prawej.
export default function HeroCennika() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl bg-[#141414] md:mb-6 md:min-h-[720px] md:rounded-[16px]">
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        poster="/animationHero/HeroShowReel-poster.jpg"
        src="/animationHero/HeroShowReel.mp4"
        className="absolute inset-0 h-full w-full scale-[1.2] object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.65) 55%, rgba(0,0,0,0.94) 100%)' }}
      />

      <div className="relative mx-auto flex w-full max-w-[1640px] flex-col justify-end gap-10 px-6 pb-12 pt-[130px] md:min-h-[720px] md:px-12 md:pb-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <EmblematBadge ikona={<IkonaPotwierdzenia />} podpowiedz="Wycenę dostajesz do 48 godzin od opisu projektu.">
              Błyskawiczna wycena
            </EmblematBadge>
            <EmblematBadge ikona={<IkonaLokalizacji />} podpowiedz="Jesteśmy z Białegostoku. Działamy zdalnie.">
              Białystok i Podlasie
            </EmblematBadge>
            <EmblematBadge ikona={<IkonaPlatnosci />} podpowiedz="Dotyczy tylko projektów stron internetowych.">
              Płatność po realizacji
            </EmblematBadge>
          </div>

          <h1 className="hero-mobile-h1 mb-6 max-w-[900px] text-[clamp(36px,4vw,64px)] leading-[1.05] tracking-tight text-white text-balance">
            Cennik usług, na które każdy może sobie pozwolić.
          </h1>

          <p className="mb-8 max-w-[560px] text-[16px] font-medium leading-relaxed text-gray-300 text-balance md:text-[18px]">
            Projektujemy i wdrażamy dedykowane rozwiązania cyfrowe. Sprawdź nasze progi wejścia i wybierz usługę dla siebie.
          </p>

          <nav aria-label="Kategorie cennika" className="mb-4 flex flex-wrap gap-3">
            {KATEGORIE_CENNIKA.map((kategoria) => (
              <Link
                key={kategoria.id}
                href={`#${kategoria.id}`}
                className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3 text-[15px] text-black transition-all duration-300 hover:bg-white/90 active:scale-95"
              >
                {kategoria.nazwa}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ))}
            <Link
              href="/contact"
              prefetch={false}
              className="flex items-center gap-2 whitespace-nowrap rounded-full bg-black px-6 py-3 text-[15px] text-white transition-all duration-300 hover:bg-neutral-900 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Umów rozmowę
            </Link>
          </nav>
        </div>

        <div className="hidden w-[320px] shrink-0 flex-col gap-3 lg:flex">
          <KartaPrezent />
          <KartaKontakt />
        </div>
      </div>
    </section>
  );
}
