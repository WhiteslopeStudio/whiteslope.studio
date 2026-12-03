// Karta o twardych rogach. Tlo "ciemne" na czarne sekcje, "jasne" na biale.
const TLA = {
  ciemne: 'border-marka-biel/10 bg-marka-biel/[0.04] text-marka-biel',
  jasne: 'border-marka-czern/10 bg-marka-biel text-marka-czern',
} as const;

export function Karta({
  children, tlo = 'ciemne', className = '',
}: {
  children: React.ReactNode;
  tlo?: keyof typeof TLA;
  className?: string;
}) {
  return <div className={`rounded-karta border p-6 md:p-8 ${TLA[tlo]} ${className}`}>{children}</div>;
}
