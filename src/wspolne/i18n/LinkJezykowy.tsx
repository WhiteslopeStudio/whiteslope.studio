'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';
import { dopasowanie_adresu, rozpoznawanie_jezyka } from './jezyki';

// Zwykly Link, ktory na stronach angielskich sam kieruje na angielski adres (jesli taki istnieje).
export function LinkJezykowy({ href, ...reszta }: ComponentProps<typeof Link>) {
  const jezyk = rozpoznawanie_jezyka(usePathname());
  return <Link href={typeof href === 'string' ? dopasowanie_adresu(href, jezyk) : href} {...reszta} />;
}
