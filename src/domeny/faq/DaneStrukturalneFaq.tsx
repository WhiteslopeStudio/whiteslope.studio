// Pytania i odpowiedzi w formacie czytelnym dla wyszukiwarek i asystentow AI.
export function DaneStrukturalneFaq({ pytania }: { pytania: { question: string; answer: string }[] }) {
  const dane = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pytania.map((pozycja) => ({
      '@type': 'Question',
      name: pozycja.question,
      acceptedAnswer: { '@type': 'Answer', text: pozycja.answer },
    })),
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dane) }} />;
}
