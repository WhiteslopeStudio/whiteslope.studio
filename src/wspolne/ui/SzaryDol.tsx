// Biale tlo u gory, lekko szare u dolu: karty stoja na przejsciu i przez to wystaja.
// Granica i cienie licza sie od tej samej wysokosci (31% wysokosci kart).

// Szary pas od 31% wysokosci rodzica w dol, z cieniem rzucanym na biel nad granica. Sekcja przycina go na swoim dolnym brzegu.
export function TloSzaregoDolu() {
  return (
    <div aria-hidden="true" className="absolute left-1/2 top-[31%] hidden h-[1600px] w-screen -translate-x-1/2 bg-marka-popiel shadow-[0_-5px_14px_-4px_rgb(0_0_0/0.09)] md:block" />
  );
}

// Dwa cienie karty: krotki i lekki na bieli, daleki i mocniejszy na szarym.
export function CienieNaDwochTlach() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      <span className="absolute inset-0 rounded-karta shadow-karta-na-bieli" />
      <span className="absolute inset-x-0 bottom-0 top-[31%] rounded-karta shadow-karta-na-szarym" />
    </span>
  );
}
