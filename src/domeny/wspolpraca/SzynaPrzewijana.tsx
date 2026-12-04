'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

// Proces na telefonie: kroki jeden pod drugim, a linia dorysowuje sie w dol razem z przewijaniem strony.
export function SzynaPrzewijana({ hasla, opisy }: { hasla: string[]; opisy: string[] }) {
  const lista = useRef<HTMLOListElement>(null);
  const bezRuchu = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: lista, offset: ['start 0.8', 'end 0.65'] });

  return (
    <div className="relative px-6 pb-16 pt-9">
      <ol ref={lista} className="relative mx-auto max-w-[520px]">
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-marka-chaber/15" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top bg-marka-chaber"
          style={{ scaleY: bezRuchu ? 1 : scrollYProgress }}
        />
        {hasla.map((haslo, numer) => (
          <motion.li
            key={haslo}
            className="relative pb-8 pl-10 last:pb-0"
            initial={bezRuchu ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -18% 0px' }}
            transition={{ duration: 0.45 }}
          >
            <span aria-hidden="true" className="absolute left-0 top-[6px] h-4 w-4 rounded-full border-[3px] border-marka-chaber bg-white" />
            <p className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1 text-[13px] font-medium leading-snug text-white">
              <span className="tabular-nums text-white/55">{String(numer + 1).padStart(2, '0')}</span>
              {haslo}
            </p>
            <p className="mt-2 rounded-karta bg-marka-biel px-4 py-3 text-[14px] leading-relaxed text-zinc-800 shadow-karta-miekki">
              {opisy[numer]}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
