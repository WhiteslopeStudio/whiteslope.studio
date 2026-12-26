// Rok, który pokazujemy w planerze: od października firmy planują już kolejny rok.
const MIESIAC_PRZEJSCIA = 9;

export function liczenie_roku_planera(teraz: Date = new Date()): number {
  return teraz.getFullYear() + (teraz.getMonth() >= MIESIAC_PRZEJSCIA ? 1 : 0);
}
