// Nazwa zdarzenia, którym hamburger w nagłówku serwisu (na telefonie, na stronie planera) otwiera menu planera.
export const ZDARZENIE_MENU_PLANERA = "planer:menu";

export function otwieranie_menu_planera() {
  window.dispatchEvent(new Event(ZDARZENIE_MENU_PLANERA));
}
