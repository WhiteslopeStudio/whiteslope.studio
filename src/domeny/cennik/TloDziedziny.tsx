import Image from 'next/image';

// Tlo karty dziedziny: zdjecie albo cichy film w petli. Film pobiera sie tylko na szerokim ekranie.
export function TloDziedziny({ zdjecie, film, klasy }: { zdjecie: string; film: string | null; klasy: string }) {
  if (film) {
    return (
      <video autoPlay muted loop playsInline aria-hidden="true" poster={zdjecie} className={`absolute inset-0 h-full w-full object-cover ${klasy}`}>
        <source src={film} type="video/mp4" media="(min-width: 768px)" />
      </video>
    );
  }
  return (
    <Image
      src={zdjecie}
      alt=""
      fill
      sizes="(max-width: 1023px) 100vw, 540px"
      className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${klasy}`}
    />
  );
}
