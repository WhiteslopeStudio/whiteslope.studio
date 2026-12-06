import { ListaPrzypadkow } from '@/domeny/realizacje/ListaPrzypadkow';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('realizacje');

export default function ProjectsPage() {
  return <ListaPrzypadkow />;
}
