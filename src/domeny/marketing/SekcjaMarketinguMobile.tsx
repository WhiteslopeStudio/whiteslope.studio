'use client';

import { ZajawkaPlanera } from '@/domeny/planer/ZajawkaPlanera';
import { useEffect, useRef, useState } from 'react';
import { KartaUslugiMobilna } from '@/wspolne/ui/KartaUslugiMobilna';
import { Play, X } from 'lucide-react';
import { useTresciMarketingu } from './tresci';

type VideoCard = {
  id: keyof ReturnType<typeof useTresciMarketingu>['filmy'];
  src: string;
};

// Magda: tylko jeden filmik - "wizytówka" (o niej samej), nie UGC produktowe.
// Mati: 3 filmiki motocyklowe z portfolio.
const KLASY_ZNACZNIKOW = ['bg-yellow-400/25 text-yellow-900', 'bg-amber-400/20 text-amber-900', 'bg-yellow-300/30 text-yellow-800'];

export const VIDEOS: VideoCard[] = [
  {
    id: 'magda-wizytowka',
    src: '/_resources/videoMarketing/magda/NEW_Magda_Wideo_wizytowka.mp4',
  },
  {
    id: 'marek-suslik',
    src: '/_resources/videoMarketing/mati/Whiteslope_MarekSuslik.mp4',
  },
  {
    id: 'patrycja-travel',
    src: '/_resources/videoMarketing/patrycja/PORTFOLIO_Patrycja_1.mp4',
  },
  {
    id: 'jawa-prezentacja',
    src: '/_resources/videoMarketing/mati/PORTFOLIO_Pokazanie_Jawa_350CL.mp4',
  },
  {
    id: 'jawa-ubrania',
    src: '/_resources/videoMarketing/mati/Whiteslope_Jawa_ubrania_5.mp4',
  },
  {
    id: 'jawa-skladanie',
    src: '/_resources/videoMarketing/mati/PORTFOLIO_skladanie_jawy8_poprawka.mp4',
  },
];

// Pojedyncza karta - odtwarza wideo tylko wtedy, gdy realnie jest widoczna
// (IntersectionObserver), żeby nie odpalać 6 filmów naraz w tle - to samo
// podejście do wydajności co reszta strony (patrz komentarze w page.tsx).
export const VideoTile = ({
  video,
  wymiary = 'w-[280px] h-[500px]',
}: {
  video: VideoCard;
  wymiary?: string;
}) => {
  const tresci = useTresciMarketingu();
  const opisFilmu = tresci.filmy[video.id];
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    const videoEl = videoRef.current;
    if (!el || !videoEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {
            // Autoplay bywa blokowane przez przeglądarkę - nie jest to błąd krytyczny.
          });
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={wrapperRef}
        className={`relative shrink-0 ${wymiary} rounded-lg overflow-hidden bg-zinc-900 snap-center`}
      >
        <video
          ref={videoRef}
          src={video.src}
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Przyciemnienie od dołu, żeby tekst/CTA było czytelne na każdym materiale */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent pointer-events-none" />

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-white font-bold text-[15px] leading-tight truncate">{opisFilmu.autor}</p>
            <p className="text-white/70 text-[12px] truncate">{opisFilmu.kategoria}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-700 text-white text-[12px] font-medium active:scale-95 transition-transform"
          >
            <Play className="w-3 h-3 fill-white" />
            {tresci.obejrzyj}
          </button>
        </div>
      </div>

      {/* Modal - wideo na cały ekran, z dźwiękiem */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5"
          onClick={() => setIsModalOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label={tresci.zamknij}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-7 h-7" />
          </button>
          <div
            className="relative w-full max-w-[420px] aspect-[9/16] rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={video.src}
              autoPlay
              loop
              controls
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default function VideoShowcaseMobile() {
  const tresci = useTresciMarketingu();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const firstCard = el.firstElementChild as HTMLElement | null;
      const cardStep = firstCard ? firstCard.offsetWidth + 16 : 296; // 16px = gap-4
      const index = Math.round(el.scrollLeft / cardStep);
      setActive(Math.min(VIDEOS.length - 1, Math.max(0, index)));
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    const card = el?.children[index] as HTMLElement | undefined;
    if (el && card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="marketing"
      className="relative w-full overflow-hidden px-4 py-8"
      style={{ background: 'linear-gradient(to bottom left, #b8c3ff 0%, #ffffff 100%)' }}
    >
      <KartaUslugiMobilna
        media={
          <div className="pt-4">
            {/* Karuzela - pasek przewijania ukryty przez arbitralne klasy Tailwind */}
            <div
              ref={scrollRef}
              className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {VIDEOS.map((video) => (
                <VideoTile key={video.id} video={video} />
              ))}
            </div>

            {/* Kropki nawigacyjne */}
            <div className="mt-3 flex items-center justify-center gap-2">
              {VIDEOS.map((video, index) => (
                <button
                  key={video.id}
                  type="button"
                  aria-label={`${tresci.przejdzDoFilmu} ${index + 1}`}
                  onClick={() => scrollToIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${index === active ? 'w-6 bg-[#3561ff]' : 'w-1.5 bg-zinc-300'}`}
                />
              ))}
            </div>
          </div>
        }
        logo={{
          src: '/_resources/logos/whiteslopeStudioLogoZolty_dzialAMARKETING_czarny.webp',
          szerokosc: 916,
          wysokosc: 215,
          opis: 'Whiteslope Studio Marketing',
          klasa: 'h-[46px]',
        }}
        znaczniki={tresci.znaczniki}
        klasyZnacznikow={KLASY_ZNACZNIKOW}
        naglowek={tresci.naglowek}
        opis={tresci.opisMobilny}
        usluga_etykieta={tresci.etykietaUslug}
        uslugi={tresci.uslugi}
        glowny={{ href: '/pricing/video-marketing', tekst: tresci.wiecej }}
        wycena={{ href: '/contact', tekst: tresci.wycena }}
      />
      <ZajawkaPlanera className="mt-4" />
    </section>
  );
}
