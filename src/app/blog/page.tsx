import { permanentRedirect } from 'next/navigation';
import { ADRES_BLOGU } from '@/domeny/aktualnosci/adresBloga';

// Stary adres listy wpisów: trwałe przekierowanie na /blog-o-rozwoju-firmy-w-sieci.
export default function StaraStronaBloga() {
  permanentRedirect(ADRES_BLOGU);
}
