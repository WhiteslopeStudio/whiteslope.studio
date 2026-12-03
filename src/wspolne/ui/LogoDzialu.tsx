import Image from 'next/image';

// Logo dzialu Whiteslope w wersji dobranej do tla okienka:
// na bialym z czarnym napisem, na czarnym i chabrowym z bialym.
const LOGA = {
  strony: { plik: 'whiteslopeStudioLogoNiebieski_dzialWEBDEV_czarny', opis: 'Whiteslope Studio, Professional Web Development' },
  automatyzacje: { plik: 'whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI', opis: 'Whiteslope Studio, Automation and AI' },
  marketing: { plik: 'whiteslopeStudioLogoZolty_dzialAMARKETING', opis: 'Whiteslope Studio, Marketing' },
} as const;

export function LogoDzialu({ dzial, className = '' }: { dzial: keyof typeof LOGA; className?: string }) {
  const { plik, opis } = LOGA[dzial];
  return <Image src={`/_resources/logos/${plik}.webp`} alt={opis} width={916} height={215} sizes="150px" className={`h-auto w-[120px] shrink-0 2xl:w-[140px] ${className}`} />;
}
