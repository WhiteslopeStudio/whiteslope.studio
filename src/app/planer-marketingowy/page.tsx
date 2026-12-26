import { StronaPlanera } from '@/domeny/planer/StronaPlanera';
import { liczenie_roku_planera } from '@/domeny/planer/rokPlanera';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('planer');

export default function PlanerMarketingowyPage() {
  // Rok bazowy z serwera, przeglądarka koryguje go po załadowaniu.
  return <StronaPlanera rokBazowy={liczenie_roku_planera()} />;
}
