import ProjectsClient from './ProjectsClient';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('realizacje');

export default function ProjectsPage() {
  return <ProjectsClient />;
}