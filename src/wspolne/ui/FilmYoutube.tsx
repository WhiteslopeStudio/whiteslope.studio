// Odtwarzacz YouTube w trybie bez ciasteczek przed odtworzeniem. Domyslnie wstawia sie go po kliknieciu.
// "wTle": podglad na karcie, bez dzwieku, w petli i bez przyciskow; klikniecia przechodza do karty.
export function FilmYoutube({ id, tytul, className = '', wTle = false }: { id: string; tytul: string; className?: string; wTle?: boolean }) {
  const dodatki = wTle ? `&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1` : '';

  return (
    <iframe
      className={`absolute inset-0 h-full w-full ${wTle ? 'pointer-events-none' : ''} ${className}`}
      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1${dodatki}`}
      title={tytul}
      tabIndex={wTle ? -1 : undefined}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}
