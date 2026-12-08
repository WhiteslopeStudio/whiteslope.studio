# Plan podstrony "Strony internetowe" (/pricing/website)

Stan: wdrożony (Etap 128 w PLAN_REFAKTORU.md), wygląd przebudowany po uwagach właściciela z 8.12.2026 (Etap 131, zastąpił Etap 130).
Cel strony: żeby klienci zaczynali kupować strony internetowe właśnie od nas.
Zasada z ZASADY_UI.md: najpierw plan historii (co po czym i dlaczego), potem kod. Każda sekcja odpowiada na pytanie, które zostawia poprzednia.

## 1. Decyzje właściciela

- Ilustracje rysowane w kodzie, cienką kreską w kolorach marki (motyw jasny na białej karcie, ciemny na czarnej).
- Dominuje jasne tło. Bez zebry czarne/białe. Ciemno na początku (hero, "W skrócie"), na końcu (zespół, formularz, FAQ) oraz w sekcjach "Zobacz projekt swojej strony" (czarna karta) i "Dlaczego Whiteslope".
- Film poziomy (16:9): https://www.youtube.com/watch?v=_4TJyWuqkUk ("Sekrety Stron Biznesowych - Pozyskuj klientów w 2 minuty!", kanał Whiteslope Studio).
- Proces: najpierw wycena (do 48 h), potem, tylko przy ofercie specjalnej, darmowa wizualizacja (przykładowa strona).
- Bez tabeli technologii (Next.js kontra WordPress).
- Bez statusu firmy na stronie.
- Bez liczby PageSpeed. Ogólnie: szybkie strony, szybkie ładowanie.
- Kalkulator ma zgadzać się z pakietami (wariant a: zaczyna od wybranego pakietu).
- Co robimy i czego nie robimy: lista rozbudowana na podstawie tego, co naprawdę wiemy (pakiety, współpraca). Uzupełnienie po wklejeniu tekstu AdWise.
- Teksty i grafiki AdWise nie są kopiowane, bierzemy tylko strukturę.
- 8.12.2026 (Etap 131): bez grubych czcionek i wielkich cyfr (najgrubszy tekst 500), tylko lekkie zaokrąglenie kart (rounded-karta, 6px), niebieski wyłącznie jako akcent (bez niebieskich kart i paneli), mało plakietek (informacje w zwykłych listach z ptaszkami SVG), naturalne komponenty (podkreślenie, punktowanie), cienkie animacje SVG, nic nie lata nad treścią, gwiazdki stoją w miejscu, równe siatki, bez przekrzywionych zdjęć.
- Spis treści: zwykły pasek pod hero jako drugi, mały nagłówek, po dojechaniu przykleja się pod menu i wygląda jak ono.
- Treść o ofercie: strony budujemy w kodzie, w Next.js, bez gotowego CMS i bez wzmianek o CMS/API w pakietach; panel do samodzielnej edycji to płatny dodatek budowany przez nas. Bez sklepów internetowych na tej podstronie (osobna zakładka).
- Film po cenach (nie wyżej), proces w oryginalnym układzie (ProcesWspolpracy), zespół w starym stylu z własnym nagłówkiem. Film jest też na stronie głównej, nad kartami Instagram/YouTube/Facebook.
Zasady: ZASADY_UI.md, sekcje "Wygląd podstron usługi: lekko i naturalnie" oraz "Styl płaski i rysunkowy" (Etap 132, 8.12.2026: jasnoniebieskie płaskie panele dozwolone, linie zamiast cieni, ikony liniowe, rysunki w tle).

## 2. Co bierzemy z insightu o widoczności w modelach językowych

1. Modele czytają początek strony. Odpowiedź (cena, czas, płatność, dla kogo) jest na górze, w zwykłym tekście: sekcja "W skrócie".
2. Bez faktów model zgaduje. Podajemy: dla kogo pracujemy, co robimy, czego nie robimy, ceny jawne.
3. Spis treści z kotwicami i data aktualizacji (jedno miejsce: `domeny/strony/dane.ts`, używane też w danych strukturalnych).
4. Dane strukturalne: WebPage z dateModified, FAQPage (11 pytań), Service z trzema Offer.
5. Osobno: plik `llms.txt` (poza tą podstroną).
6. Zaufanie bez statusu firmy: wizualizacja przed zakupem, płatność po realizacji, faktura VAT przez Useme lub umowa zlecenie, jawne ceny, realizacje, opinie, twarze zespołu.

## 3. Co bierzemy z AdWise (strukturę, nie teksty ani grafiki)

| Element | Nasz odpowiednik |
|---|---|
| Jedna mała etykieta nad H1 | kropka i "Strony internetowe, Białystok" zamiast trzech pigułek |
| Pas logo pod hero | LogoTicker ze strony głównej |
| Sygnały z ilustracjami | sekcja "Co decyduje o wyniku" (równa siatka 6 kart) |
| Pas CTA | czarna karta "Zobacz projekt swojej strony" z cienkim szkicem strony, przycisk do formularza w hero |
| Proces w etapach | ProcesWspolpracy (oryginalny układ), film FilmOWspolpracy nad nim, po cenach |
| Wideo | FilmOWspolpracy |
| "Dlaczego my": czarny blok z białymi kartami | DlaczegoMy (3x2 równe karty) |
| Realizacje, opinie, zespół, formularz | własne teksty z JSON: RealizacjeStron, Reviews (prop naglowek), ZespolPasek (prop wlasne); BriefSection ze strony głównej |
| FAQ | FAQSection, 11 pytań |

## 4. Układ sekcja po sekcji (wdrożony, Etap 131, styl płaski Etap 132)

| # | Sekcja | Tło i przejście | Komponent |
|---|---|---|---|
| 1 | Hero: etykieta, H1, opis, dwa małe przyciski, po prawej formularz wizualizacji | zdjęcia stron, gradient do czerni na dole | HeroUslugiStron |
| 2 | Pas logo klientów | czerń | LogoTicker |
| 3 | Spis treści: pasek pod hero, po dojechaniu przykleja się pod menu; w nim data aktualizacji | czerń, szyba jak menu | SpisTresci |
| 4 | W skrócie: 4 kolumny z dużymi napisami w jednej linii (od 1500 zł, do 48 h, 1 - 6 tyg., Wsparcie 1 - 3 msc) i krótkim opisem, rozdzielone cienką linią; w tle rysunek konstrukcyjny | czerń | WSkrocie |
| 4a | Dla kogo i co robimy: 3 listy (pracujemy dla, robimy, nie robimy) na tle z ryflowanego szkła z niebieską poświatą; na dole szkło jaśnieje do bieli i łączy się z jasną sekcją niżej | czerń, na dole płynne przejście do bieli | DlaKogoStron, SzkloRyflowane |
| 5 | Co decyduje o wyniku: odznaka ze szkłem, nagłówek z opisem z prawej, siatka 3 x 2 w ramkach z cienkiej linii, ikony na granatowych płytkach i listy ptaszków | jasnoszare tło, wyraźniejszy rysunek w tle | Sygnaly |
| 6 | "Zobacz projekt swojej strony, zanim zapłacisz": wyśrodkowany wstęp, trzy kroki z ptaszkami, przycisk, po prawej jasnoniebieski panel z rysunkiem, szkicem i plakietką "48 h" | biel, linia u góry | PasWizualizacji |
| 7 | Pakiety (3 płaskie jasnoniebieskie karty z ikoną i pikselowym znakiem), pod nimi "W każdym pakiecie" jako lista, kalkulator w panelach z cienką linią | biel | PakietyStron, KalkulatorStrony |
| 8 | Film o współpracy, tuż po cenach, potem proces w oryginalnym układzie | białe | FilmOWspolpracy, ProcesWspolpracy |
| 9 | Dlaczego Whiteslope: nagłówek z opisem z prawej, dwa przesunięte zdjęcia realizacji (Uroczyście i HMN Audio) połączone kwadratami, siatka 3 x 2 z białymi ikonami | czerń, rysunek w tle, twarde przejście do jasnych | DlaczegoMy |
| 10 | Opinie o naszej pracy (nagłówek ogólny, bo opinia Jawy dotyczy filmów, nie strony): stos kart ze strony głównej | białe | Reviews (naglowek, dodatkowaGoraPx) |
| 11 | Realizacje: jasnoniebieski panel z rysunkiem, 6 białych kafli 16:10 z paskiem "Zobacz realizację" (linki do /projects/<slug>), przycisk do /projects | biel, panel jasnoniebieski | RealizacjeStron |
| 12 | Zespół (własny nagłówek i teksty), formularz, FAQ | czerń | ZespolPasek, BriefSection, FAQSection |

Efekt: ciemno na początku, jasno przez środek, jedna ciemna wstawka z kontrastem, ciemno na końcu.

## 5. Obrazy

- Hero: rotacja zrzutów 4 prawdziwych stron klientów (TloZdjeciaStron).
- Sygnały i inne sekcje: ilustracje SVG w kodzie, cienka kreska, bez grubych animacji, gwiazdki stoją w miejscu (IlustracjeStron, motyw jasny i ciemny).
- Pas CTA: tylko szkic SVG, bez zdjęcia właściciela.
- Dlaczego i realizacje: zdjęcia makiet stron z public/_resources (realizacje, stronyInternetowe) i twarze z team/twarze.
- Film: miniatura z YouTube, odtwarzanie po kliknięciu.
- Zespół: zdjęcia z ZespolPasek.

## 6. Ceny: pakiety i kalkulator

Źródło cen: lib/data.tsx (SERVICE_PACKAGES). Kalkulator bierze cenę bazową z tych samych danych.
- Landing Page od 1500 zł (1 strona, 1-2 tyg., wsparcie 1 miesiąc).
- Strona firmowa od 3000 zł (2-10 podstron, 3-4 tyg., wsparcie 2 miesiące).
- Portal biznesowy od 6000 zł (10+ podstron, 4-6 tyg., wsparcie 3 miesiące, rozszerzone SEO, integracje z zewnętrznymi usługami).
- Żaden pakiet nie zawiera CMS: strony budujemy w kodzie (Next.js).

Kalkulator (stawki PROPONOWANE do zatwierdzenia, do tego czasu ukryty na produkcji: STAWKI_ZATWIERDZONE = false):
- Cena = podstawa pakietu + 250 zł za każdą podstronę ponad minimum pakietu + dodatki, których pakiet jeszcze nie zawiera.
- Zakres podstron: 1, 2-10, 10-20 (20 to limit kalkulatora).
- Dodatki: druga wersja językowa 600, panel do samodzielnej edycji i blog 1000 (płatny dodatek do każdego pakietu), sklep 3500 (od Strony firmowej), teksty 500, logo 600, rozszerzone SEO 600 (w portalu jest w pakiecie).
- Wynik kalkulatora w białej karcie z czarnym przyciskiem, niebieski tylko jako obrys wybranych pozycji.
- Widełki: do 1,2 razy kwota "od".
- Skok z 1500 do 3000 zł przy drugiej podstronie wynika z samych pakietów. Jeśli ma być niższy, zmienia się cenę pakietu "Strona firmowa" w jednym miejscu.

## 7. Zakres treści

JSON pl i en z tymi samymi kluczami (`usluga.pl.json`, `usluga.en.json`). Żadnych liczb ani obietnic bez potwierdzenia.
- FAQ (11): koszt, czas, wizualizacja, płatność, co w każdym pakiecie, wsparcie, edycja treści (my albo płatny panel), widoczność w Google, reklamy (nie robimy), domena, hosting i treści, skąd jesteśmy. Bez pytania o sklepy internetowe.

## 8. Otwarte

1. Zatwierdzenie stawek kalkulatora (punkt 6) i ustawienie STAWKI_ZATWIERDZONE = true.
2. Uzupełnienie list "co robimy / czego nie" po wklejeniu tekstu AdWise.
3. Co dokładnie obejmuje "oferta specjalna" (dziś: darmowa wizualizacja z formularza w hero).
4. Poza podstroną: llms.txt, podstrony branżowe i miejskie (Białystok, Podlasie, nieruchomości, motoryzacja), blog, osobne strony sklepów i widoczności w Google i AI, pionowe wideo (9:16) w case studies.
5. Do przeglądu: dodatek "sklep" 3500 zł w kalkulatorze (na stronie nie piszemy o sklepach), wzmianki o CMS w lib/data.tsx poza pakietami (blog, tabela porównań), ReviewsMobile z własną kopią listy opinii.
