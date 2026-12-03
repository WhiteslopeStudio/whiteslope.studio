// Jedno miejsce wysylki wiadomosci z formularzy. Serwer (api/contact) przyjmuje typ "question"
// z tematem (min. 3 znaki), trescia (min. 10 znakow) i priorytetem.
export function wysylanie_pytania(dane: { name: string; email: string; phone: string; subject: string; message: string }) {
  return fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      formType: 'question',
      formData: { ...dane, preferredContact: 'email', priority: 'medium' },
    }),
  });
}
