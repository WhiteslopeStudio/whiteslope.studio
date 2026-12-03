import Image from 'next/image';

// Mocno rozmyte zdjecie pod trescia, domyslnie przyciemnione (napisy biale). "jasne" prawie calkiem je wybiela
// (napisy ciemne). Rodzic musi miec "relative isolate overflow-hidden".
// "ruch" powoli przesuwa tlo; uzywa sie go tylko ze zdjeciem rozmytym juz w pliku (filtrZbedny),
// bo animowanie filtra rozmycia potrafi zacinac strone.
export function RozmyteTlo({ zdjecie, filtrZbedny = false, ruch = false, jasne = false }: { zdjecie: string; filtrZbedny?: boolean; ruch?: boolean; jasne?: boolean }) {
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
      <div className={`absolute inset-0 ${jasne ? 'bg-white/90' : 'bg-black/70'}`} />
      {/* Dol jasnego tla przechodzi w kolor nastepnej sekcji (SekcjaJasna), zeby nie bylo widac laczenia */}
      {jasne && <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-b from-transparent to-zinc-100" />}
    </div>
  );
}
