'use client';

import { useTresciCennika } from '@/domeny/cennik/tresci';

export default function NotaPrawna() {
  const { nota } = useTresciCennika();
  return (
    <div className="w-full bg-black">
      <p className="mx-auto max-w-[1640px] border-t border-white/10 px-6 py-8 text-[12px] leading-relaxed text-white/45 md:px-12">
        {nota}
      </p>
    </div>
  );
}
