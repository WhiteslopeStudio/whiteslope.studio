'use client';

import { motion } from 'framer-motion';

// Tlo aktywnej pozycji, ktore przelatuje do kolejnej. Pozycje z tej samej grupy maja to samo "grupa".
export function SunacePodswietlenie({ grupa, ksztalt = 'rounded-full', className = '' }: { grupa: string; ksztalt?: string; className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      layoutId={grupa}
      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
      className={`absolute inset-0 -z-10 ${ksztalt} ${className}`}
    />
  );
}
