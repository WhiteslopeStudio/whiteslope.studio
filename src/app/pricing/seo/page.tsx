import { StronaSeo } from '@/domeny/seo/StronaSeo';
import { budowanie_schematu_seo } from '@/domeny/seo/schemaSeo';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('uslugaSeo');

export default function SeoServicePage() {
  return (
    <>
      {budowanie_schematu_seo('pl').map((schemat) => (
        <script key={schemat['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemat) }} />
      ))}
      <StronaSeo />
    </>
  );
}
