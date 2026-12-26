import type { Metadata } from 'next';
import { StronaPlanera } from '@/domeny/planer/StronaPlanera';
import { liczenie_roku_planera } from '@/domeny/planer/rokPlanera';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

// Rok w tytule jest ten sam, który pokazuje menu i nagłówek planera.
export function generateMetadata(): Metadata {
  const rok = liczenie_roku_planera();
  return budowanie_metadanych('planer', {
    tytul: `Planer marketingowy ${rok}: kalendarz okazji na cały rok | Whiteslope Białystok`,
    opis: `Darmowy planer marketingowy ${rok}: kalendarz okazji na cały rok z dobrymi praktykami i pomysłami na treści. Wybierz branżę i zapisz plan w kalendarzu. Agencja z Białegostoku.`,
  });
}

export default function PlanerMarketingowyPage() {
  // Rok bazowy z serwera, przeglądarka koryguje go po załadowaniu.
  return <StronaPlanera rokBazowy={liczenie_roku_planera()} />;
}
