import { permanentRedirect } from 'next/navigation';

// Stary adres planera (bez roku) prowadzi na obecny: /planer-marketingowy-2027.
export default function StaryAdresPlanera() {
  permanentRedirect('/planer-marketingowy-2027');
}
