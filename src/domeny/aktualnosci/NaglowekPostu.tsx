import Image from 'next/image';
import { formatowanie_daty, SYGNET_PROFILU } from './posty';

// Wiersz z awatarem, nazwą profilu i datą: wspólny dla karty na telefonie i okna na komputerze
export function NaglowekPostu({ nazwa, znacznik }: { nazwa: string; znacznik: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="block h-10 w-10 shrink-0 overflow-hidden rounded-full bg-zinc-100">
        <Image src={SYGNET_PROFILU} alt="" width={40} height={40} className="h-full w-full object-cover" />
      </span>
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[15px] font-semibold">{nazwa}</p>
        <p className="text-[13px] text-zinc-500">{formatowanie_daty(znacznik)}</p>
      </div>
    </div>
  );
}
