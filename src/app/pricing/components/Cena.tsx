export default function Cena({ kwota }: { kwota: string }) {
  if (kwota === 'indywidualna') {
    return <span className="whitespace-nowrap text-[16px] font-semibold text-white">Wycena indywidualna</span>;
  }
  return (
    <span className="flex items-baseline gap-1.5 whitespace-nowrap text-white">
      <span className="text-[13px] text-white/60">od</span>
      <span className="text-[30px] font-semibold leading-none tracking-tight">{kwota}</span>
      <span className="text-[13px] text-white/60">PLN</span>
    </span>
  );
}
