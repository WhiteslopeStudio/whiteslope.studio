import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { ZnakStrzalki } from '@/wspolne/ui/ZnakStrzalki';

type Przycisk = { href: string; tekst: string };

// Dwa przyciski pod opisem hero na telefonie: główny (biały, ze strzałką) i drugi (obrys).
// Jedno miejsce dla strony głównej i podstron usług.
export function PrzyciskiHeroMobilne({ glowny, drugi }: { glowny: Przycisk; drugi: Przycisk }) {
  return (
    <div className="flex w-full flex-nowrap items-center justify-center gap-2">
      <LinkJezykowy
        href={glowny.href}
        prefetch={false}
        className="group flex items-center justify-center gap-2 min-w-0 flex-1 whitespace-nowrap rounded-full bg-white px-3 py-2 text-[13px] min-[360px]:text-sm font-normal text-black transition-transform active:scale-95"
      >
        {glowny.tekst}
        <ZnakStrzalki className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      </LinkJezykowy>
      <LinkJezykowy
        href={drugi.href}
        className="flex items-center justify-center gap-2 min-w-0 flex-1 whitespace-nowrap rounded-full border border-white/50 px-3 py-2 text-[13px] min-[360px]:text-sm font-normal text-white transition-transform active:scale-95"
      >
        {drugi.tekst}
      </LinkJezykowy>
    </div>
  );
}
