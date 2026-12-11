import { StronaSeo } from '@/domeny/seo/StronaSeo';
import { budowanie_schematu_seo } from '@/domeny/seo/schemaSeo';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('uslugaSeoEn');

export default function EnglishSeoServicePage() {
  return (
    <div lang="en">
      {budowanie_schematu_seo('en').map((schemat) => (
        <script key={schemat['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemat) }} />
      ))}
      <StronaSeo />
    </div>
  );
}
