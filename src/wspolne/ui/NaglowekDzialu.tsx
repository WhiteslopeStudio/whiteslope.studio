import type { ComponentProps, ReactNode } from 'react';
import { LogoDzialu } from './LogoDzialu';

type Wlasciwosci = {
  dzial: ComponentProps<typeof LogoDzialu>['dzial'];
  children: ReactNode;
};

// Gora okienka dzialu: napisy w lewym gornym rogu, male logo w prawym.
// W bardzo waskim okienku logo staje nad napisami (nadal po prawej), zeby na nie nie nachodzilo.
export function NaglowekDzialu({ dzial, children }: Wlasciwosci) {
  return (
    <div className="@container">
      <div className="flex flex-col-reverse gap-3 @min-[320px]:flex-row @min-[320px]:items-start @min-[320px]:justify-between">
        <div className="min-w-0">{children}</div>
        <LogoDzialu dzial={dzial} className="self-end @min-[320px]:self-start" />
      </div>
    </div>
  );
}
