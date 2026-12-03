import { useState } from 'react';

// Wspólna logika rozwijania pytań dla wersji na komputer i telefon.
export function useOtwartePytania() {
  const [otwarte, ustawianie_otwartych] = useState<Set<string>>(new Set());

  const przelaczanie_pytania = (id: string) =>
    ustawianie_otwartych((poprzednie) => {
      const nowe = new Set(poprzednie);
      if (!nowe.delete(id)) nowe.add(id);
      return nowe;
    });

  return { otwarte, przelaczanie_pytania };
}
