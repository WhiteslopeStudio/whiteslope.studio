// Własne znaki zakładek planera (kreska 1.8, pole 24 x 24).
export type IdZakladki =
  | "kalendarz"
  | "strategia"
  | "marka"
  | "pomysly"
  | "tydzien"
  | "analiza"
  | "notatki"
  | "wiedza"
  | "rozmowa";

export function ZnakZakladki({
  id,
  className = "",
}: {
  id: IdZakladki;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {id === "kalendarz" && (
        <>
          <rect x="3.5" y="5" width="17" height="15" rx="3" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </>
      )}
      {id === "strategia" && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" />
        </>
      )}
      {id === "marka" && (
        <>
          <path d="M12 3.5c-5 0-8.5 3.4-8.5 8 0 3.6 2.6 6 5.5 6 1.5 0 2-.9 2-1.8 0-1.4 1-2 2.2-2H16c2.5 0 4.5-1.5 4.5-4C20.5 6 16.8 3.5 12 3.5z" />
          <circle cx="8" cy="10" r="1" />
          <circle cx="12" cy="7.5" r="1" />
          <circle cx="16" cy="10" r="1" />
        </>
      )}
      {id === "pomysly" && (
        <>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-.6c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z" />
        </>
      )}
      {id === "tydzien" && (
        <>
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
          <path d="M8 4.5v15M13 4.5v15M17 4.5v15" />
        </>
      )}
      {id === "analiza" && (
        <>
          <path d="M4 20h16" />
          <rect x="5" y="12" width="3.5" height="8" rx="1" />
          <rect x="10.2" y="7" width="3.5" height="13" rx="1" />
          <rect x="15.5" y="3.5" width="3.5" height="16.5" rx="1" />
        </>
      )}
      {id === "notatki" && (
        <>
          <path d="M6 3.5h9l3.5 3.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5z" />
          <path d="M8.5 11h7M8.5 14.5h7M8.5 8h3" />
        </>
      )}
      {id === "wiedza" && (
        <>
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
        </>
      )}
      {id === "rozmowa" && (
        <>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z" />
          <path d="M9.5 8.5l5 2-5 2z" />
        </>
      )}
    </svg>
  );
}

// Znak "Dodaj na tablicę": tablica z plusem w środku i dwiema nóżkami.
export function ZnakTablicy({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M12 7.5v5M9.5 10h5" />
      <path d="M8 20l2-4M16 20l-2-4" />
    </svg>
  );
}
