import ProjectsPage from '../../projects/page';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('realizacjeEn');

export default function EnglishProjectsPage() {
  return (
    <div lang="en">
      <ProjectsPage />
    </div>
  );
}
