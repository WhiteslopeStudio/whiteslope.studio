import {
  AppWindow, BookOpen, ChartNoAxesCombined, ClipboardList, CloudUpload, Film, FlaskConical, Image, MessagesSquare,
  PanelsTopLeft, PenTool, Plug, Search, Send, SlidersHorizontal, Target, Video, Workflow,
} from 'lucide-react';

// Ikony krokow procesu: spokojne, cienkie linie na ciemnym kwadracie. Bez rysunkowych animacji.
const IKONY = {
  rozmowa: MessagesSquare,
  struktura: PanelsTopLeft,
  zdjecie: Image,
  krzywa: PenTool,
  wdrozenie: CloudUpload,
  wzrost: ChartNoAxesCombined,
  lupa: Search,
  plan: ClipboardList,
  kamera: Video,
  montaz: Film,
  wysylka: Send,
  scenariusz: Workflow,
  wtyczka: Plug,
  kolba: FlaskConical,
  cel: Target,
  ksiazka: BookOpen,
  suwaki: SlidersHorizontal,
  okno: AppWindow,
} as const;

export type NazwaIkony = keyof typeof IKONY;

export function IkonaKroku({ nazwa, className = '' }: { nazwa: NazwaIkony; className?: string }) {
  const Ikona = IKONY[nazwa];
  return (
    <span aria-hidden="true" className={`flex items-center justify-center rounded-karta ${className}`}>
      <Ikona className="h-[44%] w-[44%]" strokeWidth={1.4} />
    </span>
  );
}
