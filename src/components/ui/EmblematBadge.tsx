import { Dymek } from '@/wspolne/ui/Dymek';

type EmblematBadgeProps = {
  // Dowolna ikona (np. z BadgeIcons.tsx albo ikona lucide)
  ikona: React.ReactNode;
  // Opcjonalna podpowiedź: po najechaniu (lub fokusie) wysuwa się pod odznaką
  podpowiedz?: string;
  // Mniejsza odznaka (hero na telefonie)
  maly?: boolean;
  children: React.ReactNode;
};

/**
 * Odznaka z hero: pigułka z cienką obwódką (border-white/25), bez tła
 * i bez cienia, bez efektów po najechaniu na samą pigułkę. Tak samo wygląda
 * kicker w wersji mobilnej. Opcjonalnie pokazuje dymkę z ikoną info.
 * Jedyny komponent odznak na stronie: nowe odznaki dodajemy przez niego,
 * a nie przez kopiowanie stylów.
 */
export default function EmblematBadge({ ikona, podpowiedz, maly = false, children }: EmblematBadgeProps) {
  return (
    <div
      className="group relative inline-flex outline-none"
      tabIndex={podpowiedz ? 0 : undefined}
    >
      <div
        className={`inline-flex items-center rounded-full border border-white/25 font-medium text-white/80 ${
          maly ? 'gap-1 whitespace-nowrap px-2 py-0.5 text-[clamp(9.5px,2.7vw,11px)] [&_svg]:h-3 [&_svg]:w-3 [&_svg]:shrink-0' : 'gap-2 px-3.5 py-1.5 text-[13px]'
        } ${
          podpowiedz ? 'cursor-help' : ''
        }`}
      >
        {ikona}
        <span>{children}</span>
      </div>

      {podpowiedz && <Dymek>{podpowiedz}</Dymek>}
    </div>
  );
}
