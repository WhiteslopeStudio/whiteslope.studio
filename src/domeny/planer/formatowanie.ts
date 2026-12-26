// Zapis dat w planerze: "5 kwietnia", "1-3 maja", "27 listopada - 30 listopada". Zwykły myślnik, nazwy miesięcy z pliku tekstów.
export function zapis_terminu(od: Date, do_wlacznie: Date, miesiaceDopelniacz: readonly string[]): string {
  const dzien1 = od.getUTCDate();
  const miesiac1 = miesiaceDopelniacz[od.getUTCMonth()];
  if (od.getTime() === do_wlacznie.getTime()) return `${dzien1} ${miesiac1}`;
  const dzien2 = do_wlacznie.getUTCDate();
  const miesiac2 = miesiaceDopelniacz[do_wlacznie.getUTCMonth()];
  return od.getUTCMonth() === do_wlacznie.getUTCMonth() ? `${dzien1}-${dzien2} ${miesiac1}` : `${dzien1} ${miesiac1} - ${dzien2} ${miesiac2}`;
}

export const zapis_dnia = (data: Date, miesiaceDopelniacz: readonly string[]) => `${data.getUTCDate()} ${miesiaceDopelniacz[data.getUTCMonth()]}`;
