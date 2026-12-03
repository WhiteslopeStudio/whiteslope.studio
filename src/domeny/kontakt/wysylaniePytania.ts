import type { Zgody } from './ZgodyFormularza';

// Jedno miejsce wysylki wiadomosci z formularzy. Serwer (api/contact) przyjmuje typ "question"
// z tematem (min. 3 znaki), trescia (min. 10 znakow) i priorytetem.
// Zgody sa dopisywane do tresci wiadomosci razem z data, zeby zostal po nich slad w poczcie.
export function dopisywanie_zgod(tekst: string, zgody: Zgody) {
  const tak_nie = (zgoda: boolean) => (zgoda ? 'TAK' : 'NIE');
  const slad = `[Zgody z ${new Date().toISOString()}] kontakt w sprawie zgłoszenia: ${tak_nie(zgody.kontakt)}; informacje handlowe: ${tak_nie(zgody.marketing)}; strona: ${window.location.pathname}`;
  return `${tekst.slice(0, 4800)}\n\n${slad}`;
}

export function wysylanie_pytania(
  dane: { name: string; email: string; phone: string; subject: string; message: string },
  zgody: Zgody,
) {
  return fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      formType: 'question',
      formData: { ...dane, message: dopisywanie_zgod(dane.message, zgody), preferredContact: 'email', priority: 'medium' },
    }),
  });
}
