'use client';

import Image from 'next/image';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { KartaRozdzialu } from '@/wspolne/ui/KartaRozdzialu';
import { SekcjaRozdzialow } from '@/wspolne/ui/SekcjaRozdzialow';

const LINK_INSTAGRAM = 'https://www.instagram.com/whiteslopestudio/';
const LINK_FACEBOOK = 'https://www.facebook.com/profile.php?id=61583927894860&locale=pl_PL';
const LINK_YOUTUBE = 'https://www.youtube.com/@WhiteslopeStudio';
const MINIATURA_FILMU = 'https://img.youtube.com/vi/_4TJyWuqkUk/maxresdefault.jpg';

// Trzy kanały, w których pokazujemy, jak pracujemy.
const ROZDZIALY = [
  {
    nazwa: 'Instagram',
    haslo: 'Kulisy i realizacje',
    opis: 'Tu pokazujemy projekty, zanim trafią do portfolio: od pierwszych szkiców po gotowe strony i materiały wideo.',
    link: LINK_INSTAGRAM,
    ikona: Instagram,
    etykieta: '@whiteslopestudio',
    miniatura: '/_resources/social/tloInstagram.webp' as string | null,
  },
  {
    nazwa: 'YouTube',
    haslo: 'Filmy o tym, jak pracujemy',
    opis: 'Dłuższe formy: jak powstaje strona, jak pozyskiwać klientów w sieci i co dzieje się za kulisami współpracy.',
    link: LINK_YOUTUBE,
    ikona: Youtube,
    etykieta: 'Whiteslope Studio',
    miniatura: MINIATURA_FILMU as string | null,
  },
  {
    nazwa: 'Facebook',
    haslo: 'Z nami na bieżąco',
    opis: 'Aktualności, nowe wdrożenia i krótkie podsumowania tego, co udało się zrobić razem z klientami.',
    link: LINK_FACEBOOK,
    ikona: Facebook,
    etykieta: 'Whiteslope Studio',
    miniatura: '/_resources/social/tloFacebook.webp' as string | null,
  },
];

// Sekcja "Nasza historia w sieci": opowieść o tym, jak budujemy markę na trzech kanałach.
// Działa bez API Instagrama, więc nie znika, gdy wygaśnie token.
export default function SpolecznoscStory() {
  return (
    <SekcjaRozdzialow
      tlo="mgielka"
      odstep="podLinia"
      nadtytul="Śledź nas w social mediach"
      tytul="Od kulis, przez filmy, po bieżące realizacje: śledź nas tam, gdzie pokazujemy, jak pracujemy"
    >
      <div className="grid grid-cols-3 gap-5">
        {ROZDZIALY.map((rozdzial, indeks) => (
          <KartaRozdzialu
            key={rozdzial.nazwa}
            indeks={indeks}
            adres={rozdzial.link}
            ikona={<rozdzial.ikona className="h-7 w-7" />}
            nazwa={rozdzial.nazwa}
            etykieta={rozdzial.etykieta}
            haslo={rozdzial.haslo}
            opis={rozdzial.opis}
            dzialanie="Zobacz profil"
            tlo={rozdzial.miniatura && (
              <Image
                src={rozdzial.miniatura}
                alt=""
                fill
                sizes="33vw"
                className="object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />
            )}
          />
        ))}
      </div>
    </SekcjaRozdzialow>
  );
}
