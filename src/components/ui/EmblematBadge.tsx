import { Dymek } from '@/wspolne/ui/Dymek';

type EmblematBadgeProps = {
  // Dowolna ikona (np. z BadgeIcons.tsx albo ikona lucide)
  ikona: React.ReactNode;
  // Opcjonalna podpowiedź: po najechaniu (lub fokusie) wysuwa się pod odznaką
  podpowiedz?: string;
  children: React.ReactNode;
};

/**
 * Odznaka w stylu przycisków CTA z hero: płaska pigułka bez obwódki,
 * bardzo mały cień, bez efektów po najechaniu na samą pigułkę. Tak samo wygląda
 * kicker w wersji mobilnej. Opcjonalnie pokazuje dymkę z ikoną info.
 * Jedyny komponent odznak na stronie: nowe odznaki dodajemy przez niego,
 * a nie przez kopiowanie stylów.
 */
export default function EmblematBadge({ ikona, podpowiedz, children }: EmblematBadgeProps) {
  return (
    <div
      className="group relative inline-flex outline-none"
      tabIndex={podpowiedz ? 0 : undefined}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md text-[13px] font-normal text-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] ${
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
