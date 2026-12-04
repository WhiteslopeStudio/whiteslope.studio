import { budowanie_metadanych } from '@/wspolne/seo/metadane';

// Strona jest komponentem klienckim, dlatego metadane ustawia sie w ukladzie.
export const metadata = budowanie_metadanych('darmowyProjekt');

export default function UkladDarmowegoProjektu({ children }: { children: React.ReactNode }) {
  return children;
}
