import Image from 'next/image';

// Przyciemnione, mocno rozmyte zdjecie pod trescia. Rodzic musi miec "relative isolate overflow-hidden".
// "ruch" powoli przesuwa tlo; uzywa sie go tylko ze zdjeciem rozmytym juz w pliku (filtrZbedny),
// bo animowanie filtra rozmycia potrafi zacinac strone.
export function RozmyteTlo({ zdjecie, filtrZbedny = false, ruch = false }: { zdjecie: string; filtrZbedny?: boolean; ruch?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <Image
        src={zdjecie}
        alt=""
        fill
        priority
        sizes="50vw"
        className={`scale-125 object-cover ${filtrZbedny ? '' : 'blur-[22px] saturate-150'} ${ruch ? 'motion-safe:animate-[ruch-tla_18s_ease-in-out_infinite_alternate]' : ''}`}
      />
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
