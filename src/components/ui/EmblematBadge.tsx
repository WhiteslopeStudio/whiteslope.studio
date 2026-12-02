import { IkonaInfo } from '@/components/ui/BadgeIcons';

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

      {podpowiedz && (
        <div
          role="tooltip"
          className="pointer-events-none absolute left-0 top-full z-30 mt-3 flex w-max items-center whitespace-nowrap origin-top-left translate-y-1.5 scale-95 gap-2.5 rounded-2xl border border-white/15 bg-neutral-900/90 px-3.5 py-2.5 text-[12.5px] leading-snug text-white/90 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100"
        >
          {/* Strzałka wskazująca na odznakę */}
          <span
            aria-hidden="true"
            className="absolute -top-1 left-8 h-2 w-2 rotate-45 border-l border-t border-white/15 bg-neutral-900"
          />
          <span className="flex">
            <IkonaInfo />
          </span>
          <span>{podpowiedz}</span>
        </div>
      )}
    </div>
  );
}
