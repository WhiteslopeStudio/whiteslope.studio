// Odtwarzacz YouTube wstawiany dopiero po kliknieciu, w trybie bez ciasteczek przed odtworzeniem.
export function FilmYoutube({ id, tytul, className = '' }: { id: string; tytul: string; className?: string }) {
  return (
    <iframe
      className={`absolute inset-0 h-full w-full ${className}`}
      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1&playsinline=1`}
      title={tytul}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  );
}
