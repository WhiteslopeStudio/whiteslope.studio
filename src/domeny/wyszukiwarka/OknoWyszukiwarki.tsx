'use client';

import { motion } from 'framer-motion';
import { ZnakLupy } from '@/domeny/naglowek/ZnakiMenu';
import { useSearchEngine } from '@/utils/hooks/useSearchEngine';
import { PrzelacznikPigulek } from '@/wspolne/ui/PrzelacznikPigulek';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { ListaWynikow } from './ListaWynikow';
import { SkrotyWyszukiwarki } from './SkrotyWyszukiwarki';
import { useTresciWyszukiwarki } from './tresci';
import { useWyszukiwanie, type Kategoria } from './useWyszukiwanie';

// Pas zjezdzajacy od gory na cala szerokosc, w tym samym stylu co rozwijana oferta.
function PasWyszukiwarki({ zamykanie }: { zamykanie: () => void }) {
  const tresci = useTresciWyszukiwarki();
  const { zapytanie, wpisywanie, kategoria, kategorie, wybieranie_kategorii, wyniki, wskazany, ustawianie_wskazanego, przechodzenie } = useWyszukiwanie(zamykanie);

  const nazwy_kategorii: { id: Kategoria; nazwa: string }[] = [
    { id: 'wszystko', nazwa: tresci.wszystko },
    ...kategorie.map((id) => ({ id, nazwa: tresci.kategorie[id] })),
  ];

  return (
    <div className="fixed inset-0 z-[60]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={zamykanie} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={tresci.pole}
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[88svh] flex-col rounded-b-panel bg-zinc-200 text-zinc-950 shadow-karta-mocny"
      >
        <div className="flex items-center gap-4 rounded-none bg-zinc-950 px-6 py-5 text-marka-biel md:px-12">
          <ZnakLupy className="!h-7 !w-7 shrink-0" />
          <input
            autoFocus
            type="text"
            value={zapytanie}
            onChange={(zdarzenie) => wpisywanie(zdarzenie.target.value)}
            placeholder={tresci.pole}
            aria-label={tresci.pole}
            className="min-w-0 flex-1 bg-transparent text-[clamp(24px,2.6vw,40px)] font-medium tracking-tight outline-none placeholder:text-white/35"
          />
          <Przycisk kolor="bialy" wariant="obrys" rozmiar="maly" onClick={zamykanie}>
            {tresci.zamknij}
          </Przycisk>
        </div>

        <div className="overflow-y-auto px-6 py-6 md:px-12">
          {!zapytanie.trim() ? (
            <SkrotyWyszukiwarki zamykanie={zamykanie} />
          ) : wyniki.length === 0 ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <p className="text-[20px] font-medium">{tresci.brak}</p>
              <Przycisk href="/contact" rozmiar="maly" strzalka onClick={zamykanie}>{tresci.napisz}</Przycisk>
            </div>
          ) : (
            <>
              <PrzelacznikPigulek wyglad="obrys" etykieta={tresci.etykietaKategorii} pozycje={nazwy_kategorii} wybrana={kategoria} wybieranie={wybieranie_kategorii} className="mb-4" />
              <ListaWynikow wyniki={wyniki} wskazany={wskazany} wskazywanie={ustawianie_wskazanego} przechodzenie={przechodzenie} />
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// Osobny komponent pasa sprawia, ze kazde otwarcie zaczyna sie od pustego pola.
export default function OknoWyszukiwarki() {
  const { isOpen, close } = useSearchEngine();
  return isOpen ? <PasWyszukiwarki zamykanie={close} /> : null;
}
