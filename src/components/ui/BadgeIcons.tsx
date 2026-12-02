/**
 * Pełne, kolorowe ikony do odznak (EmblematBadge). Każda ma stały rozmiar
 * i zachowuje proporcje (viewBox 24x24, brak rozciągania).
 */

// Zielone koło z czarnym ptaszkiem w środku
export function IkonaPotwierdzenia() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <circle cx="12" cy="12" r="11" fill="#34d399" />
      <path
        d="M7 12.5l3.2 3.2L17 8.8"
        fill="none"
        stroke="#04210f"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Niebieskie koło z białą literą "i" (ikona informacji)
export function IkonaInfo() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <circle cx="12" cy="12" r="11" fill="#3b82f6" />
      <circle cx="12" cy="7.4" r="1.4" fill="#ffffff" />
      <rect x="10.8" y="10.4" width="2.4" height="7.4" rx="1.2" fill="#ffffff" />
    </svg>
  );
}

// Wypełniona, niebieska karta płatnicza z ciemnym paskiem
export function IkonaPlatnosci() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <rect x="1.5" y="4.5" width="21" height="15" rx="3.2" fill="#60a5fa" />
      <rect x="1.5" y="8.5" width="21" height="3.4" fill="#1e3a8a" />
      <rect x="4.5" y="14.6" width="6" height="2" rx="1" fill="#ffffff" />
    </svg>
  );
}

// Wypełniona, kolorowa pinezka lokalizacji z jasnym środkiem
export function IkonaLokalizacji() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <path
        d="M12 1.5c-4.4 0-8 3.5-8 7.9 0 5.6 6.6 12.2 7.3 12.9.4.4 1 .4 1.4 0C13.4 21.6 20 15 20 9.4 20 5 16.4 1.5 12 1.5z"
        fill="#ff5a5f"
      />
      <circle cx="12" cy="9.4" r="3.1" fill="#ffffff" />
    </svg>
  );
}

// Wypełniony, kolorowy prezent z kokardą (bezpłatna wizualizacja)
export function IkonaPrezent({ className }: { className?: string }) {
  return (
    <svg
      {...(className ? {} : { width: 16, height: 16 })}
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flex: 'none' }}
    >
      <rect x="3" y="10" width="18" height="11" rx="2" fill="#f43f5e" />
      <rect x="2" y="7" width="20" height="4" rx="1.5" fill="#fb7185" />
      <rect x="10.8" y="7" width="2.4" height="14" fill="#fde68a" />
      <path d="M12 7c-1-3.2-5-4-5-1.6C7 7 9.5 7 12 7z" fill="#fde68a" />
      <path d="M12 7c1-3.2 5-4 5-1.6C17 7 14.5 7 12 7z" fill="#fde68a" />
    </svg>
  );
}

// Sezonowa dekoracja: czapka Mikołaja (zdejmujemy po świętach, usuwając jedno użycie w hero)
export function CzapkaMikolaja({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      className={className}
      aria-hidden="true"
      style={{ flex: 'none', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.35))' }}
    >
      <defs>
        <linearGradient id="czapka-czerwien" x1="12" y1="8" x2="50" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff5a5a" />
          <stop offset="1" stopColor="#b91c1c" />
        </linearGradient>
      </defs>
      <path
        d="M10 40C11 22 26 8 44 7c8-.4 13 5 12 13-4-3-9-2-13 3-3 4-3 10 2 17z"
        fill="url(#czapka-czerwien)"
      />
      <circle cx="55" cy="22" r="6.5" fill="#ffffff" />
      <rect x="4" y="36" width="46" height="13" rx="6.5" fill="#ffffff" />
      <rect x="4" y="36" width="46" height="13" rx="6.5" fill="none" stroke="#e5e7eb" strokeWidth="1" />
    </svg>
  );
}
