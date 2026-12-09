// Data ostatniej aktualizacji podstrony "Strony internetowe". Jedno miejsce dla widocznej daty i dla danych strukturalnych (dateModified).
// Zmienia sie ja przy kazdej merytorycznej zmianie tresci lub cen.
export const DATA_AKTUALIZACJI = '2026-12-09';

// Data w zapisie slownym, zawsze w UTC, zeby serwer i przegladarka pokazywaly to samo.
export function formatowanie_daty(data: string, jezyk: 'pl' | 'en') {
  return new Intl.DateTimeFormat(jezyk === 'pl' ? 'pl-PL' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(data));
}
