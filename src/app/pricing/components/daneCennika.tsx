// Wszystkie treści i ceny cennika w jednym miejscu. Nową usługę dodaje się tutaj.

export const USLUGI_WEB = [
  {
    id: 1,
    title: 'Strona internetowa',
    description: 'Strony proste wizytówkowe lub rozbudowane strony biznesowy z wieloma podstronami. ',
    price: '1 500',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
        <line x1="3" x2="21" y1="9" y2="9" />
        <line x1="9" x2="9" y1="21" y2="9" />
      </svg>
    ),
  },
  
  {
    id: 2,
    title: 'Oprogramowanie do zarządzania firmą (ERP)',
    description: 'Dedykowane oprogramowanie do zarządzania firmą. Zarządzanie procesami, dokumentami, klientami i sprzedażą w jednym miejscu.',
    price: '10 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        {/* Zewnętrzna, horyzontalna ramka */}
        <rect x="2" y="5" width="20" height="14" rx="2" />
        
        {/* Literka E */}
        <path d="M8.5 9H6.5v6h2" />
        <path d="M6.5 12h1.5" />
        
        {/* Literka R */}
        <path d="M11.5 15v-6h1.5a1.5 1.5 0 0 1 0 3h-1.5" />
        <path d="M12 12l1.5 3" />
        
        {/* Literka P */}
        <path d="M15.5 15v-6h1.5a1.5 1.5 0 0 1 0 3h-1.5" />
      </svg>
    ),
  },
    {
    id: 3,
    title: 'Aplikacja SaaS (Software as a Service)',
    description: 'Aplikacja SaaS to oprogramowanie dostępne w chmurze, które umożliwia użytkownikom korzystanie z aplikacji przez internet bez konieczności instalacji. Idealne dla firm, które chcą oferować swoje usługi online i pobierać opłaty abonamentowe.',
    price: '10 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Poprawki i aktualizacje istniejącej strony',
    description: 'Aktualizacja treści, poprawki błędów, optymalizacja wydajności i bezpieczeństwa. Utrzymanie strony w aktualnym stanie.',
    price: '600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),

  },
  {
    id: 5,
    title: 'SEO i optymalizacja strony',
    description: 'Optymalizacja strony pod kątem wyszukiwarek internetowych, poprawa widoczności w wynikach wyszukiwania, analiza słów kluczowych i optymalizacja treści.',
    price: '600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        {/* Ramka */}
        <rect x="2" y="6" width="20" height="12" rx="2" />
        
        {/* Literka S */}
        <path d="M7.5 10h-2a1 1 0 0 0 0 2h2a1 1 0 0 1 0 2h-2" />
        
        {/* Literka E */}
        <path d="M12.5 10h-2v4h2" />
        <path d="M10.5 12h1.5" />
        
        {/* Literka O */}
        <rect x="15.5" y="10" width="2.5" height="4" rx="1" />
      </svg>
    ),
  }
];

export const USLUGI_AI = [
  {
    id: 1,
    title: 'Pomoc Techniczna 24/7 (Chatbot AI)',
    description: 'Wirtualny asystent oparty na bazie wiedzy Twojej firmy. Udziela precyzyjnych odpowiedzi, odciąża zespół i obsługuje klientów o każdej porze.',
    price: '1 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Automatyczny doradca E-commerce (Chatbot AI)',
    description: 'Inteligentny asystent dla sklepu internetowego. Pomaga klientom w wyborze produktów, udziela informacji o statusie zamówienia i realnie wspiera sprzedaż.',
    price: '5 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Asystent ds. Rezerwacji Spotkań (Chatbot AI)',
    description: 'Automatyzacja umawiania spotkań. Chatbot sam weryfikuje dostępność w Twoim kalendarzu i zapisuje klientów na wolne terminy bez udziału człowieka.',
    price: '1 500',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
        <line x1="16" x2="16" y1="2" y2="6" />
        <line x1="8" x2="8" y1="2" y2="6" />
        <line x1="3" x2="21" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Obieg dokumentów i danych',
    description: 'Przetwarzanie faktur, formularzy i dokumentów. System automatycznie wyciąga potrzebne informacje i przesyła je do odpowiednich programów.',
    price: '5 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Zarządzanie leadami',
    description: 'Automatyczne ścieżki sprzedażowe. System natychmiast wysyła powiadomienia o nowych zapytaniach, kategoryzuje leady i usprawnia kontakt z klientem.',
    price: '5 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="19" x2="19" y1="8" y2="14" />
        <line x1="22" x2="16" y1="11" y2="11" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Integracje Systemów (API)',
    description: 'Spinamy używane w firmie narzędzia w jeden ekosystem. Gwarantujemy płynną i bezpieczną wymianę danych między CRM, systemami ERP czy księgowością.',
    price: '5 000',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <path d="M5 16v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
        <path d="M12 8v3" />
      </svg>
    ),
  }
];

export const USLUGI_MARKETINGU = [
  {
    id: 1,
    title: 'Email Marketing',
    description: 'Projektowanie i wdrożenie podstawowych kampanii oraz automatyzacji. Przygotowanie szablonów newsletterów i konfiguracja narzędzi do wysyłki.',
    price: '800',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Video Marketing',
    description: 'Kompleksowa produkcja materiałów wideo dla firm. Od planowania scenariusza, przez profesjonalne nagrania, aż po zaawansowany montaż i postprodukcję.',
    price: 'indywidualna',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="m22 8-6 4 6 4V8Z" />
        <rect width="14" height="12" x="2" y="6" rx="2" ry="2" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Grafika 2D i 3D',
    description: 'Projektowanie identyfikacji wizualnej, materiałów promocyjnych oraz zaawansowane modelowanie i rendering trójwymiarowych produktów.',
    price: 'indywidualna',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.1 11.1-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4Z" />
        <path d="m12 22 5-5M12 2l-5 5M4.5 16.5l5 5M19.5 7.5l-5-5" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Produkcja treści UGC (User Generated Content)',
    description: 'Tworzenie autentycznych materiałów wideo w formatach pionowych (Reels, TikTok, Shorts). Angażujące treści, które budują bezpośrednie zaufanie do marki.',
    price: 'indywidualna',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
        <path d="M10 6h4" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Obróbka i postprodukcja dźwięku',
    description: 'Profesjonalny montaż audio, czyszczenie szumów, wyrównywanie poziomów głośności oraz mastering materiałów dźwiękowych do filmów, podcastów i spotów.',
    price: '200',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
      </svg>
    ),
  }
];

export const PYTANIA_CENNIKA = [
  {
    question: "Czy podane ceny są kwotami brutto czy netto?",
    answer: "Wszystkie ceny podane w naszym cenniku są kwotami netto. Do każdej usługi należy doliczyć standardowy podatek VAT w wysokości 23%. Na każdą realizację wystawiamy pełną fakturę."
  },
  // {
  //   question: "Jak wygląda proces płatności za stronę internetową?",
  //   answer: "Zazwyczaj rozliczamy się w dwóch wygodnych transzach. Pierwsza (zadatek) opłacana jest przed rozpoczęciem prac projektowych i kodowania, a druga po pełnej akceptacji gotowej strony i wdrożeniu jej na Twój serwer."
  // },
  {
    question: "Czy po stworzeniu strony muszę płacić abonament?",
    answer: "Nie, nie mamy ukrytych kosztów abonamentowych za samo posiadanie strony. Po zakończeniu projektu strona jest w 100% Twoja. Jedyne stałe koszty to opłacenie domeny i hostingu (zazwyczaj raz w roku u zewnętrznego operatora). Oferujemy jednak opcjonalne pakiety opieki technicznej i aktualizacji, jeśli chcesz, byśmy czuwali nad stroną po wdrożeniu."
  },
  {
    question: "Czy pomagacie z tekstami (copywritingiem) na stronę?",
    answer: "Tak, oferujemy kompleksowe wsparcie. Możesz dostarczyć nam własne materiały, ale jeśli ich nie masz, nasi specjaliści przygotują profesjonalne, sprzedażowe i zoptymalizowane pod SEO teksty, które idealnie wpasują się w układ nowej strony."
  },
  {
    question: "Mam bardzo nietypowy projekt. Czy zrobicie go poza cennikiem?",
    answer: "Oczywiście. Cennik zawiera nasze najbardziej standardowe, zoptymalizowane pakiety. Cechuje nas elastyczność – chętnie podejmujemy się budowy niestandardowych aplikacji webowych, systemów SaaS czy skomplikowanych integracji AI. Wyceniamy je zawsze na podstawie bezpłatnej konsultacji i analizy potrzeb."
  }
];

export const NAJPOPULARNIEJSZE = [
  {
    "etykieta": "Mądra aktywacja firmy",
    "tytul": "Systemy ERP i produkty SaaS",
    "opis": "Uzyskaj spokój w zarządzaniu Twoją firmą albo stwórz swój własny produkt z subskrypcją.",
    "cena": "10 000",
    "href": "/pricing/website",
    "atut": "Gwarancja skalowalnej architektury i pełnego bezpieczeństwa danych",
    "termin": "",
    "cechy": [
      {
        "tytul": "Bezpieczeństwo i logowania",
        "opis": "Ochrona wrażliwych danych. Wdrażamy szyfrowane połączenia i solidne systemy autoryzacji, chroniąc przed nieautoryzowanym dostępem."
      },
      {
        "tytul": "Integracje subskrypcji",
        "opis": "Bezproblemowa obsługa transakcji. Podłączamy bramkę płatniczą Stripe, pozwalając na automatyczne pobieranie opłat i zarządzanie abonamentami."
      },
      {
        "tytul": "Przemyślana architektura bazy danych",
        "opis": "Fundament systemu. Projektujemy struktury danych, które zapewniają płynne działanie i szybki czas reakcji przy rosnącej liczbie użytkowników."
      },
      {
        "tytul": "Przejrzysty panel użytkownika",
        "opis": "Intuicyjny interfejs. Tworzymy dedykowane panele, dzięki którym samodzielne zarządzanie procesami i klientami jest wygodne i logiczne."
      }
    ]
  },
  {
    "etykieta": "Pokaż się w internecie!",
    "tytul": "Strony internetowe i landing page",
    "opis": "Buduj markę online! Jeśli prowadzisz biznes nawet najprostsza strona może zwiększyć zaufanie do Twojej marki. Dzięki stronie upraszasz dojścia do kontaktu i zwiększasz konwersję.",
    "cena": "1 500",
    "href": "/pricing/website",
    "atut": "Gwarancja optymalizacji SEO, RWD i spójnego wyglądu z Twoją marką",
    "termin": "Gotowa nawet w 7 dni",
    "cechy": [
      {
        "tytul": "Dedykowany kod i tanie utrzymanie",
        "opis": "Lekki, autorski kod pozwala nam korzystać z darmowych serwerów. Dzięki temu niwelujemy koszty stałe – płacisz tylko za domenę (~150 zł rocznie)."
      },
      {
        "tytul": "Unikalny design i struktura",
        "opis": "Budujemy od zera. Jasna struktura wspiera intuicyjne poruszanie się po stronie i realnie pomaga w sprzedaży."
      },
      {
        "tytul": "Optymalizacja i podstawy SEO",
        "opis": "Dbamy o szybkość, odpowiednie nagłówki i intencje użytkowników. Strona od pierwszego dnia pracuje na widoczność w Google (np. lokalnie w Białymstoku)."
      },
      {
        "tytul": "Bezpośredni kontakt",
        "opis": "Eliminujemy pośredników. Każdy detal ustalasz z zespołem technicznym, co przyspiesza zmiany i gwarantuje pełną transparentność."
      }
    ]
  },
  {
    "etykieta": "Redukuj koszty obsługi klienta",
    "tytul": "Asystent AI (chatbot na stronie)",
    "opis": "Co gdyby Twoi klienci mogli otrzymywać odpowiedzi 24/7? Jeśli wprowadzisz rozwiązanie oparte na AI, zapłacisz mniej za obsługę klienta i zajmiesz się tym, co naprawdę ważne.",
    "cena": "1 000",
    "href": "/pricing/ai-integration/chatbot",
    "atut": "24/7 i odpowiedzi bazujące wyłącznie na Twoich materiałach",
    "termin": "Implementacja w kilka godzin",
    "cechy": [
      {
        "tytul": "Własna baza wiedzy",
        "opis": "Automatyczny asystent jest szkolony na Twoich materiałach tzn. nie zmyśla informacji, ale korzysta z Twojej wiedzy, którą posiadasz."
      },
      {
        "tytul": "Automatyczne zbieranie leadów",
        "opis": "Asystent nie tylko rozmawia, ale potrafi aktywnie pozyskiwać kontakty (np. maile, telefony) i od razu przesyłać je do Ciebie."
      },
      {
        "tytul": "Szybka instalacja na stronie",
        "opis": "Bota wpinamy w Twoją aktualną stronę internetową. Całość jest gotowa do działania nawet w kilka godzin i nie spowalnia witryny."
      },
      {
        "tytul": "Wielojęzyczna obsługa",
        "opis": "Asystent potrafi automatycznie dopasować się do języka użytkownika. Dzięki temu bez problemu obsłużysz klientów z zagranicy, nie zatrudniając tłumaczy."
      }
    ]
  }
];

export const UWAGI_KATEGORII = [
  {
    "naglowekUwag": "Orientacyjny czas realizacji",
    "wstep": "Szanujemy Twój czas. Zobacz, jak długo średnio trwa wdrożenie poszczególnych rozwiązań. Opisując szczegółowo projekt w mailu lub formularzu kontaktowym, przyspieszasz proces wyceny i ustalenia harmonogramu prac.",
    "uwagi": [
      {
        "tytul": "Proste strony internetowe (ok. 7 dni)",
        "opis": "Szybkie wdrożenie projektów typu One-Page (1-2 zakładki, do 5 sekcji na stronie + formularz kontaktowy)."
      },
      {
        "tytul": "Większe strony firmowe (2 do 3 tygodni lub ocena indywidualna)",
        "opis": "Czas pracy zależy bezpośrednio od skali projektu, liczby podstron oraz stopnia zaawansowania architektury treści."
      },
      {
        "tytul": "SaaS i systemy dedykowane (Ocena indywidualna)",
        "opis": "Aplikacje webowe to złożone projekty, których budowa zajmuje zazwyczaj minimum kilka miesięcy. Harmonogram prac podajemy w ofercie po omówieniu Twoich potrzeb."
      }
    ]
  },
  {
    "naglowekUwag": "Orientacyjny czas wdrożenia",
    "wstep": "Szanujemy Twój czas. Zobacz, jak długo średnio trwa uruchomienie gotowych automatyzacji i chatbotów. Im dokładniej opiszesz swój proces w wiadomości do nas, tym szybciej przygotujemy wycenę i harmonogram działań.",
    "uwagi": [
      {
        "tytul": "Chatboty (nawet kilka godzin), proste procesy (ok. 7 dni)",
        "opis": "Szybka konfiguracja wirtualnego asystenta na podstawie dostarczonych przez Ciebie materiałów lub spięcie 2-3 prostych aplikacji."
      },
      {
        "tytul": "Rozbudowane automatyzacje (2-4 tygodnie)",
        "opis": "Budowa wieloetapowych scenariuszy (np. obieg dokumentów, skomplikowane ścieżki sprzedażowe). Czas obejmuje dokładne testowanie logiki w środowisku."
      }
    ]
  },
  {
    "naglowekUwag": "Jak wyceniamy projekty?",
    "wstep": "Materiały wideo i projekty graficzne wymagają indywidualnego podejścia. Pisząc do nas, dostarcz jak najwięcej informacji na temat swoich potrzeb i oczekiwań.",
    "uwagi": [
      {
        "tytul": "Podaj jak najwięcej szczegółów",
        "opis": "Opisz dokładnie swoje oczekiwania, planowaną długość materiału wideo, liczbę potrzebnych formatów lub format wyjściowy dźwięku. Im więcej wiemy na starcie, tym dokładniejszy harmonogram przygotujemy."
      },
      {
        "tytul": "Szybka informacja zwrotna",
        "opis": "Po otrzymaniu zgłoszenia przez formularz lub e-mail, analizujemy przesłane wytyczne i wracamy do Ciebie z gotową wyceną projektu."
      }
    ]
  }
];
