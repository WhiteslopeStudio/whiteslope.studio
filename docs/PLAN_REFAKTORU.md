# Plan refaktoru

Czyta się na początku sesji i aktualizuje na końcu.

## Fundament
- [x] kolory marki, Przycisk, Karta, Sekcja
- [x] mechanizm treści pl/en i komponent przełącznika
- [x] FAQ (komputer i telefon), współpraca (komputer)

- [x] HeroPodstrony, szablon VSL, znak bezpieczeństwa
- [x] cennik na komputerze: hero 2 i kafelki dziedzin, ceny na osobnych stronach
- [x] teksty cennika na komputerze w domeny/cennik/tresci (pl i en), ceny w daneCennika
- [ ] trasa /en dla cennika; najpopularniejsze uslugi, FAQ i hero telefonu do JSON
- [ ] cennik na telefonie (domeny/cennik/CennikNaTelefonie), gdy wrocimy do wersji mobilnej
- [ ] decyzja: co z sekcja najpopularniejszych uslug i FAQ cennika na komputerze
- [ ] kategoria zgody marketingowej w banerze (przed kampanią VSL)

## Strona główna do JSON
- [x] nowa sekcja ostatnich realizacji pod opiniami: domeny/realizacje
- [x] zdjecia na laptopach w kartach hmnaudio.com i uroczyscie.com
- [x] opinie na bialym tle, loga klientow na kartach realizacji i w pasie pod hero (HMN, Uroczyscie; bez Duo Korki)
- [x] sekcja wspolpracy na jasnoszarym tle; styl kart z gradientem zapisany w ZASADY_UI.md
- [x] zdjecia zespolu przy formularzu w stylu kart (KartaOsoby)
- [ ] sprawdzenie kart realizacji w Safari
- [ ] polaczenie PARTNERZY z LOGA_KLIENTOW w jedna liste
- [x] HeroSection, HeroSectionMobile (w tym wybór usług, KartaPrezent, KartaKontakt, odznaki): domeny/hero
- [ ] LogoTicker, ZespolPasek
- [x] NaszaOferta, WebsitesShowcase i Mobile: domeny/oferta, domeny/strony
- [x] ServicesShowcase i Mobile: domeny/automatyzacje
- [x] VideoShowcase i Mobile: domeny/marketing
- [ ] numery telefonów i e-mail z KartaKontakt do jednego pliku danych firmy
- [ ] wspólny komponent pigułek z usługami (powtórzony w trzech sekcjach)
- [ ] Reviews i Mobile, TrustOverlay
- [ ] SpolecznoscStory, StoriesFeedMobile, AboutUsMobile
- [ ] BriefSection i Mobile, MapaKontakt
- [ ] Header, Footer, FooterMobile, baner cookies, FastContact

## Angielski
- [ ] trasa /en (po przeniesieniu całej strony głównej)
- [ ] atrybut lang, metadane i hreflang, sitemap
- [ ] podpięcie PrzelacznikJezyka w nagłówku i menu mobilnym
- [ ] sprawdzenie tłumaczeń przez człowieka

## Pozostałe podstrony
- [ ] cennik (wygląd gotowy, treści do JSON)
- [ ] contact, projects, blog, pricing/[service], ai-integration, video-marketing, brief

## Propozycje nowych podstron (do decyzji)
- o nas i zespół
- studium przypadku dla każdej realizacji
- jak pracujemy (etapy, faktura VAT przez Useme)
- UGC dla marek

## Porządki (usuwa się dopiero po zgodzie)
- stare pliki cennika, foldery video-marketing-podglad-*, puste pliki w components

- [ ] usuniecie (za zgoda) domeny/cennik/KafelekDziedziny.tsx
- [ ] zatwierdzenie stawek kalkulatora strony i ustawienie STAWKI_ZATWIERDZONE = true
- [ ] FilmOWspolpracy (domeny/wspolpraca) wstawic na podstrone o stronach internetowych; zdjety ze strony glownej
- [ ] ProcesWspolpracy (domeny/wspolpraca) razem z FilmOWspolpracy wstawic na podstrone o stronach internetowych; zdjete ze strony glownej
- [ ] do usuniecia za zgoda: wspolne/ui/ZnakMarki.tsx, public/_resources/logos/sygnetPelny.png
- [ ] opis SEO cennika jest tylko w wersji na komputer; dodac na telefon, gdy bedzie praca nad mobile
- [ ] OpisCennika (tekst pod wyszukiwarki) jest tylko w wersji na komputer
- [x] KrokiDzialania w wersji na telefon
- [ ] do usuniecia za zgoda (nieuzywane po zmianie telefonu): components/sections/StoriesFeedMobile.tsx

## Do dopisania na stronie: tresci od ludzi (human-generated content)
- [ ] napisac, ze tworzymy human-generated content, jako szpilka wbita w AI
- [ ] pokazac, ze tresci od ludzi staja sie premium w social mediach i pozwalaja wyroznic sie w sieci
- [ ] podkreslic, ze wspolpracujemy z ludzmi z talentem marketingowym i kreatywnym i stawiamy na jakosc premium
- [ ] gdzie: sekcja marketingu na stronie glownej, video-portfolio, opis zespolu i wspolpracownikow (pl i en)

## Widocznosc lokalna (4.12.2026)
- Naprawiony robots.txt (Googlebot mial zablokowane /_next/static/), uporzadkowana mapa strony.
- Sekcja na /bialystok (domeny/lokalnie), trzy nowe pytania w FAQ z danymi FAQPage, dane o firmie jako ProfessionalService.
- Zadania poza kodem: docs/WIDOCZNOSC_LOKALNA.md.
- Do decyzji: strony pozostalych miast z powielona trescia.

## Strona glowna na telefonie jak na komputerze (4.12.2026)
- Ta sama kolejnosc i wyglad sekcji: zespol, nasza oferta, uslugi, opinie, realizacje, jak dzialamy, social media, formularz, FAQ.
- Szerokie rzeczy przesuwa sie w bok (zdjecia zespolu, opinie, radar partnerow, social media, przelacznik i wykres).
- Wykres: domeny/wspolpraca/SzynaPrzewijana jedzie za rysowana linia i staje na kazdym punkcie; po dotknieciu w bok przewija sie recznie. Wspolna logika w useOfertaProcesu.
- Reviews, BriefSection, ZespolPasek i SekcjaSpolecznosci sa responsywne. Wersje *Mobile opinii, formularza, FAQ i AboutUs zostaja tylko na podstronach.
- Naglowek zespolu konczy sie na "z Bialegostoku". Godziny w starym formularzu telefonu poprawione na 9:00-20:00.

## Poprawki telefonu po obejrzeniu (4.12.2026)
- "Jak dzialamy": kroki od gory do dolu, linia dorysowuje sie przy przewijaniu (SzynaPrzewijana). Zastepuje przejazd w bok.
- Opinie na telefonie wrocily do ReviewsMobile, bez radaru partnerow. Reviews to znow tylko komputer.
- Hero na telefonie bez wyboru uslug, logotypy zostaly. Mniejsza lista wspolpracownikow.
- Formularz na telefonie bez zdjec: numery z opisem dziedziny. Stopka: "Zaobserwuj nas na" i ikony bez obwodek.
- [ ] do usuniecia za zgoda: mobilna czesc WyborUslug (nieuzywana), components/sections/HeroServiceWidget.tsx (nieuzywany)

- "Jak dzialamy" na telefonie: wszystkie cztery pozycje przelacznika widoczne naraz (2x2), bez przyciskow rozmowy i cennika.
- Strona glowna: pod hero i logotypami formularz QuickLeadForm (id darmowy-projekt, tylko po polsku), pod reklamy z darmowym projektem. Ten sam komponent co na stronach internetowych i /darmowy-projekt.
- FormularzPodHero na komputerze: dwie kolumny jak BriefSection (tekst z hero/tresci po lewej, QuickLeadForm szeroki po prawej). Na telefonie bez zmian.
- Piksel OpenAI (reklamy w ChatGPT): components/analytics/PikselOpenAi.tsx w layout.tsx. Laduje sie po zgodzie na cookies statystyczne, wysyla contents_viewed przy kazdej podstronie. Klucz API z przykladu curl nie jest potrzebny i nie trafia do kodu.
- [ ] do dopisania w polityce cookies: OpenAI (piksel reklamowy)
- FormularzPodHero: nadtytul "Specjalna oferta", naglowek nad ukladem, punkty polaczone cienka linia prowadzaca do formularza (komputer).

## Etap 125: formularz w rogu hero (strona glowna)
- Komputer: w prawym dolnym rogu hero stoi `FormularzHeroKarta` (naglowek bezposrednio nad formularzem). Karty `KartaPrezent` i `KartaKontakt` zdjete z hero (pliki zostaja, do usuniecia tylko za zgoda).
- Telefon: `FormularzPodHero` to sam formularz na cala szerokosc tuz pod hero (`md:hidden`).
- `QuickLeadForm pionowy`: pola jak u konkurencji (imie i nazwisko, e-mail, telefon z flaga i +48 tylko Polska, zgoda telekomunikacyjna), bez kodu pocztowego i bez pola wiadomosci. API `/api/quick-lead` przyjmuje `imie`.
- Usuniete z tresci hero: `formularz.punkty` (punkty z poprzedniego ukladu).
- Popup (jak agrosolar) swiadomie nie jest wdrazany: kolidowalby z banerem cookies.
- Do zrobienia: sprawdzic wyglad na zywo (zrzuty 1440 i 390).
- Telefon: kolejnosc hero, formularz, loga klientow z przyciskiem Google (`HeroServiceWidget` przeniesiony z `SekcjaHeroMobile` do `app/page.tsx`).

## Etap 126: case studies (lista i strona kazdej realizacji, PL i EN)
- Wzor: glitchandgrit.com/work, ale w naszym UI (HeroPodstrony maly, PrzelacznikPigulek ciemny, Sekcja, Przycisk, rounded-karta).
- `/projects` (PL) i `/en/projects` (EN): `ListaPrzypadkow`, czyli filtr kategorii (Wszystkie, Strony, Aplikacje, Wideo; pusta kategoria sie nie pokazuje) i siatka kart `KartaPrzypadku` (1 kolumna telefon, 2 tablet, 3 komputer). Numer karty wynika z pozycji na calej liscie, wiec po filtrowaniu sie nie zmienia.
- `/projects/[slug]` i `/en/projects/[slug]`: `StronaPrzypadku` (hero, duze media, tabela Klient/Rodzaj/Zakres, opis w sekcjach, przycisk "Odwiedz strone", kolejny projekt, zaproszenie do kontaktu). Pola bez danych sa ukrywane.
- Dane: `domeny/realizacje/przypadki.ts` (slug, kategoria, media, adres). Napisy: `przypadki` w `tresci/pl.json` i `en.json`; opisy z `lib/data.tsx` przetlumaczone na angielski. Nowy przypadek = wpis w przypadki.ts + ten sam slug w obu JSON.
- 9 realizacji: hmn-audio, uroczyscie, easylesson, damian-bogdanowicz, wieslawski-studio, patryk-kulesza, jawa-vlog, jawa-350-cl, jawa-montaz. X-Zone Ride pominiety: brak pliku PORTFOLIO_XzoneRide.mp4 w public.
- `jezyki.ts`: `/projects` w TRASY_Z_ANGIELSKIM i prefiks `/projects/` (przelacznik jezyka i LinkJezykowy). `metadane.ts`: klucz `realizacjeEn`, hreflang. `metadanePrzypadku.ts`: tytul i opis kazdego przypadku. `sitemap.ts`: /en/projects i strony przypadkow w obu jezykach.
- Filmy mp4 maja `preload="metadata"` i kadr z 0,5 s; pliki sa duze (26 i 56 MB), do rozwazenia kompresja.
- [ ] do usuniecia za zgoda: `app/projects/ProjectsClient.tsx`, `app/projects/components/*` (stara lista), `ListaRealizacji` zostaje (sekcja na stronie glownej).
