// Mapa Google na pelna szerokosc z oznaczeniem Bialegostoku.
// Mapa jest przyciemniona filtrem, zeby pasowala do czarnych sekcji Brief, FAQ i stopki.

const ADRES_MAPY = 'https://maps.google.com/maps?q=Bia%C5%82ystok%2C%20Polska&z=12&hl=pl&output=embed';

export default function MapaKontakt() {
  return (
    <section aria-label="Mapa: Białystok" className="relative w-full border-t border-white/10 bg-black">
      <iframe
        title="Mapa Google z oznaczeniem Białegostoku"
        src={ADRES_MAPY}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-[360px] w-full border-0 md:h-[460px]"
        style={{ filter: 'grayscale(1) invert(0.92) contrast(0.9)' }}
      />
    </section>
  );
}
