// Ilustracja po prawej stronie okna "Zostaw numer": okno rozmowy wideo, telefon z potwierdzeniem i plakietka zniżki. Te same figury co na kartach zespolu (kolo, romb, obrocony kwadrat, luk).
// Tlem jest kontener (niebieski). Rysunek skaluje sie do szerokosci kolumny (cala tresc zawsze widoczna), a duze figury wychodza poza ramke (overflow-visible) i wypelniaja gore i dol kolumny.
export function RysunekOknaOddzwonienia({ opis, className = '' }: { opis: string; className?: string }) {
  return (
    <svg role="img" aria-label={opis} viewBox="0 0 440 640" preserveAspectRatio="xMidYMid meet" className={`overflow-visible ${className}`}>
      <circle cx="340" cy="110" r="150" className="fill-[#6f9cff]" opacity="0.5" />
      <circle cx="380" cy="720" r="180" className="fill-[#9db8ff]" />
      <rect x="-50" y="420" width="200" height="200" transform="rotate(18 50 520)" className="fill-marka-granat" />
      <path d="M70 70 L96 96 L70 122 L44 96 Z" className="fill-marka-granat" />

      {/* okno rozmowy wideo */}
      <g transform="translate(62 150)">
        <rect width="316" height="214" rx="14" className="fill-marka-biel" />
        <path d="M0 14 A14 14 0 0 1 14 0 H302 A14 14 0 0 1 316 14 V34 H0 Z" className="fill-marka-mgielka-jasna" />
        <circle cx="20" cy="17" r="4.5" className="fill-marka-pomarancz" />
        <circle cx="36" cy="17" r="4.5" className="fill-[#9db8ff]" />
        <circle cx="52" cy="17" r="4.5" className="fill-marka-chaber" />
        <rect x="14" y="46" width="140" height="118" rx="8" className="fill-marka-mgielka-jasna" />
        <rect x="162" y="46" width="140" height="118" rx="8" className="fill-marka-mgielka" />
        <circle cx="84" cy="88" r="24" className="fill-marka-niebieski" />
        <path d="M40 164 C40 128 128 128 128 164 Z" className="fill-marka-niebieski" />
        <circle cx="232" cy="88" r="24" className="fill-marka-granat" />
        <path d="M188 164 C188 128 276 128 276 164 Z" className="fill-marka-granat" />
        <circle cx="130" cy="190" r="12" className="fill-marka-mgielka-jasna" />
        <circle cx="158" cy="190" r="12" className="fill-marka-pomarancz" />
        <circle cx="186" cy="190" r="12" className="fill-marka-mgielka-jasna" />
      </g>

      {/* telefon z potwierdzeniem rozmowy */}
      <g transform="translate(78 330) rotate(-7 60 120)">
        <rect width="132" height="236" rx="22" className="fill-marka-granat" />
        <rect x="9" y="9" width="114" height="218" rx="15" className="fill-marka-biel" />
        <rect x="46" y="16" width="40" height="6" rx="3" className="fill-marka-granat" />
        <circle cx="66" cy="74" r="26" className="fill-marka-chaber" />
        <path d="M54 75 L63 84 L79 65" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="stroke-marka-biel" />
        <rect x="26" y="116" width="80" height="9" rx="4.5" className="fill-marka-granat" />
        <rect x="36" y="134" width="60" height="7" rx="3.5" className="fill-[#9db8ff]" />
        <rect x="22" y="170" width="88" height="34" rx="17" className="fill-marka-pomarancz" />
      </g>

      {/* fale sygnalu przy telefonie */}
      <g fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-marka-biel" opacity="0.85">
        <path d="M236 420 A26 26 0 0 1 236 468" />
        <path d="M254 404 A48 48 0 0 1 254 484" opacity="0.7" />
        <path d="M272 388 A70 70 0 0 1 272 500" opacity="0.45" />
      </g>

      {/* plakietka zniżki */}
      <g transform="translate(350 300) rotate(12)">
        <circle r="56" className="fill-marka-pomarancz" />
        <circle r="46" fill="none" strokeWidth="2" strokeDasharray="4 6" className="stroke-marka-biel" />
        <text textAnchor="middle" y="12" fontSize="36" fontWeight="700" className="fill-marka-biel">-5%</text>
      </g>
    </svg>
  );
}
