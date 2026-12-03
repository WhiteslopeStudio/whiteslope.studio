'use client';

import { useEffect, useState } from 'react';
import ContactForm from '@/app/contact/components/ContactForm';
import ContactHeroMobile from '@/app/contact/components/ContactHeroMobile';
import BriefSection from '@/components/sections/BriefSection';
import { FAQSection } from '@/domeny/faq/SekcjaFaq';
import { HeroPodstrony } from '@/wspolne/ui/HeroPodstrony';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciKontaktu } from './tresci';
import { WyborEksperta } from './WyborEksperta';

// Podstrona Kontakt zbudowana z tych samych klockow co strona glowna.
// Ponizej 1024px zostaje dotychczasowa wersja na telefon.
export function StronaKontaktu() {
  const tresci = useTresciKontaktu().hero;
  const [naTelefonie, ustawianie_widoku] = useState<boolean | null>(null);

  useEffect(() => {
    const sprawdzanie_szerokosci = () => ustawianie_widoku(window.innerWidth < 1024);
    sprawdzanie_szerokosci();
    window.addEventListener('resize', sprawdzanie_szerokosci);
    return () => window.removeEventListener('resize', sprawdzanie_szerokosci);
  }, []);

  if (naTelefonie === null) return <main className="min-h-screen bg-marka-czern" />;

  if (naTelefonie) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-white">
        <ContactHeroMobile />
        <ContactForm />
      </main>
    );
  }

  return (
    <main>
      <HeroPodstrony
        rozmiar="maly"
        nadtytul={tresci.nadtytul}
        tytul={tresci.tytul}
        opis={tresci.opis}
        przyciski={
          <>
            <Przycisk href="#konsultacja" kolor="bialy">{tresci.konsultacja}</Przycisk>
            <Przycisk href="#BriefHomePage" kolor="bialy" wariant="obrys">{tresci.wiadomosc}</Przycisk>
          </>
        }
      />
      <WyborEksperta />
      <BriefSection zTelefonem />
      <FAQSection />
    </main>
  );
}
