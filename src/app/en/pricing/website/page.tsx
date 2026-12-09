commi enimport { getServicePackages } from '@/lib/data';
import { StronaUslugiStron } from '@/domeny/strony/StronaUslugiStron';
import { budowanie_schematu_uslugi_stron } from '@/domeny/strony/schemaUslugiStron';
import { budowanie_metadanych } from '@/wspolne/seo/metadane';

export const metadata = budowanie_metadanych('uslugaStronEn');

export default function EnglishWebsiteServicePage() {
  const pakiety = getServicePackages('website');

  return (
    <div lang="en">
      {budowanie_schematu_uslugi_stron(pakiety).map((schemat) => (
        <script key={schemat['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemat) }} />
      ))}
      <StronaUslugiStron pakiety={pakiety} />
    </div>
  );
}
