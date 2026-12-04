import HomePage from '../page';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('glownaEn');

export default function EnglishHomePage() {
  return (
    <div lang="en">
      <HomePage />
    </div>
  );
}
