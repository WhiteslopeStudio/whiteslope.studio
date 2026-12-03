import { ListaRealizacji } from './ListaRealizacji';

// Na telefonie karty przewija sie w bok, jak opinie i filmy.
export default function SekcjaRealizacjiMobile() {
  return (
    <ListaRealizacji
      ukladKart="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      ukladKarty="w-[85%] shrink-0 snap-start"
    />
  );
}
