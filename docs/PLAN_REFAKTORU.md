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
- [x] FilmOWspolpracy wstawiony na podstrone o stronach internetowych (po cenach) i na strone glowna (sekcja social media, nad kartami)
- [x] ProcesWspolpracy wstawiony na podstrone o stronach internetowych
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
- `/projects` (PL) i `/en/projects` (EN): `ListaPrzypadkow`, czyli filtr kategorii (Wszystkie, Strony, Aplikacje, Wideo; pusta kategoria sie nie pokazuje) i siatka kart `KartaPrzypadku` (1 kolumna telefon, 2 tablet, 3 komputer). Karty nie maja numerow.
- `/projects/[slug]` i `/en/projects/[slug]`: `StronaPrzypadku` (hero, duze media, tabela Klient/Rodzaj/Zakres, opis w sekcjach, przycisk "Odwiedz strone", kolejny projekt, zaproszenie do kontaktu). Pola bez danych sa ukrywane.
- Dane: `domeny/realizacje/przypadki.ts` (slug, kategoria, media, adres). Napisy: `przypadki` w `tresci/pl.json` i `en.json`; opisy z `lib/data.tsx` przetlumaczone na angielski. Nowy przypadek = wpis w przypadki.ts + ten sam slug w obu JSON.
- 9 realizacji: hmn-audio, uroczyscie, easylesson, damian-bogdanowicz, wieslawski-studio, patryk-kulesza, jawa-vlog, jawa-350-cl, jawa-montaz. X-Zone Ride pominiety: brak pliku PORTFOLIO_XzoneRide.mp4 w public.
- `jezyki.ts`: `/projects` w TRASY_Z_ANGIELSKIM i prefiks `/projects/` (przelacznik jezyka i LinkJezykowy). `metadane.ts`: klucz `realizacjeEn`, hreflang. `metadanePrzypadku.ts`: tytul i opis kazdego przypadku. `sitemap.ts`: /en/projects i strony przypadkow w obu jezykach.
- Filmy mp4 maja `preload="metadata"` i kadr z 0,5 s; pliki sa duze (26 i 56 MB), do rozwazenia kompresja.
- [ ] do usuniecia za zgoda: `app/projects/ProjectsClient.tsx`, `app/projects/components/*` (stara lista), `ListaRealizacji` zostaje (sekcja na stronie glownej).

## Etap 127: nazwy uslug i podstrona "Strony internetowe"
- Wzor: analiza AdWise i Aeris (insight o widocznosci w LLM). Nazwy uslug ogolne, teksty wlasne.
- Menu "Oferta" (MenuOferty, MenuKapsula bez zmian ukladu): Strony i aplikacje = Strony internetowe, Sklepy internetowe, Widocznosc w Google i AI, Aplikacje i systemy, Poprawki i przebudowa stron. Automatyzacje i AI = Chatboty AI (jedna usluga zamiast trzech), Obieg dokumentow, Zarzadzanie leadami, Integracje API. Marketing = Email marketing, Content marketing (rolki, UGC, wideo, social media), Grafika 2D i 3D, Obrobka dzwieku. Znaki pozycji (ZnakiOferty) dopasowane do nowych list.
- Stopka (komputer i telefon) ma te same nazwy. Adresy: sklepy i aplikacje prowadza do /pricing/website, widocznosc do /pricing/optimization (brak osobnych podstron).
- Menu: nieaktywne pozycje jasne. Pasek statusu: "Zaczynamy jutro o 9:00" (PL/EN).
- /pricing/website: nowy komponent `domeny/strony/StronaUslugiStron.tsx` zamiast `components/websites/WebsitesServicePage`. Kolejnosc: hero z odpowiedzia (cena od, czas, platnosc po realizacji), trzy ustalenia (darmowa wizualizacja, platnosc po realizacji, wycena do 48 h), pakiety z lib/data (od 1500 / 3000 / 6000 zl), dla kogo i czego nie robimy, proces, realizacje stron, FAQ, formularz (id BriefHomePage). Tresci: tresci/usluga.pl.json i usluga.en.json. Dane strukturalne FAQPage i Service: schemaUslugiStron.ts.
- Kalkulator nie jest linkowany (KALKULATOR_WIDOCZNY jest false na produkcji); przycisk prowadzi do /pricing/kategoria/strony.
- [ ] do usuniecia za zgoda: components/websites/* (stara strona, nieuzywana po tej zmianie, o ile nic innego jej nie importuje).
- Do zrobienia: podstrony branzowe i miejskie, osobne strony sklepow i widocznosci, llms.txt, sekcja "co robimy / czego nie" na glownej, blog.
- Przebudowa wg planu: Etap 128 (docs/PLAN_STRONY_USLUGI_STRON.md).

## Etap 128: przebudowa /pricing/website wg planu
- Plan i decyzje wlasciciela: docs/PLAN_STRONY_USLUGI_STRON.md. Kolejnosc sekcji i kolorow jest w komentarzu `StronaUslugiStron.tsx`.
- Nowe komponenty (domeny/strony): `WSkrocie` (cztery fakty, dla kogo i co robimy, jak zaczynamy, spis tresci, data aktualizacji z `dane.ts`), `Sygnaly` (6 wierszy z ilustracjami `IlustracjeStron`), `PasWizualizacji` (niebieski pas z portretem), `PakietyStron` (cechy wspolne raz, na kartach same roznice, pod nimi kalkulator), `DlaczegoMy` (jedyna ciemna sekcja w srodku, biale karty).
- Reuzycie: `ProcesWspolpracy` dostal propsy (`tresci`, `id`, `przed`, `className`) i jest responsywny, bez ikony lucide; `FilmOWspolpracy` (film `_4TJyWuqkUk`, 16:9) z wlasnym znakiem odtwarzania; z strony glownej: LogoTicker, Reviews, SekcjaRealizacji, ZespolPasek, BriefSection, FAQSection.
- `SekcjaRozdzialow` dostala opcjonalny `opis`. Nowe wspolne: `wspolne/ui/ZnakiInterfejsu.tsx`, `wspolne/hooki/useTelefon.ts`.
- Kalkulator (`domeny/cennik/kalkulator`): wycena zaczyna sie od pakietu (cena z lib/data przez `budowanie_pakietow_kalkulatora`, wywolywane po stronie serwera i podawane w propsach), podstrony w zakresie pakietu (1, 2-10, 10-20), dodatki z `wliczonyW` i `tylkoW`, rozbicie wyceny na pozycje. Uzywaja go /pricing/website i /pricing/kategoria/strony. Napisy: klucz `kalkulator` w domeny/cennik/tresci.
- STAWKI PROPONOWANE (do zatwierdzenia, potem STAWKI_ZATWIERDZONE = true): 250 zl za podstrone ponad minimum pakietu, dodatki (jezyk 600, panel 1000 tylko w Landing Page, sklep 3500 od Strony firmowej, teksty 500, logo 600, rozszerzone SEO 600 w dwoch mniejszych), zapas widelek 1,2, limit 20 podstron w portalu.
- Skok ceny z 1500 do 3000 zl przy drugiej podstronie wynika z samych pakietow (lib/data), nie z kalkulatora. Jesli ma byc nizszy, zmienia sie cene "Strony firmowej" w jednym miejscu.
- Dane strukturalne: WebPage z dateModified, FAQPage (12 pytan), Service z trzema Offer.
- FAQ: 12 pytan. Proces: najpierw wycena, wizualizacja tylko przy ofercie specjalnej.
- Zasady z tego etapu: sekcja "Podstrona uslugi" w ZASADY_UI.md.
- [ ] do usuniecia za zgoda: `domeny/strony/ZnakiUslugiStron.tsx` (zastapiony przez wspolne/ui/ZnakiInterfejsu.tsx).
- [ ] do podmiany na `useTelefon` (sprawdzanie szerokosci ekranu skopiowane w kilku miejscach): app/page.tsx, domeny/cennik/StronaCennika.tsx, components/CityPageClient.tsx i inne (osobny etap).
- Do zrobienia: sprawdzic na zywo w przegladarce (zrzuty 1440 i 390), llms.txt, YouTube i film w sekcji social media na stronie glownej, podstrony branzowe i miejskie, osobne strony sklepow i widocznosci w Google i AI, pionowe wideo w case studies, uzupelnienie "co robimy / czego nie" po wklejeniu tresci AdWise.

## Etap 129: przejscia kolorow ze strony uslugi na strone glowna
- Powod: wlasciciel uznal przejscia na /pricing/website (hero w czern, pas logo, czern w jasne) za bardzo dobre i chce je na stronie glownej.
- `wspolne/ui/PasLaczacy.tsx`: nowy kolor `czern` (dol hero w czern).
- Hero strony glownej (komputer, `domeny/hero/SekcjaHero.tsx`): bez zaokraglen i marginesu, dol przez PasLaczacy plynnie w czern pasa logotypow. Hero telefonu: dol do pelnej czerni (bylo 95 procent).
- `HeroUslugiStron`: wlasny div z gradientem zamieniony na PasLaczacy (ten sam wyglad).
- Decyzja wlasciciela: na stronie glownej miedzy zespolem a pasem "Nasza oferta" zostaje twarde przejscie, bez gradientu (pas przejscia sprobowany i wycofany).
- [ ] do usuniecia za zgoda: `wspolne/ui/PasPrzejscia.tsx` (po wycofaniu nigdzie nieuzywany).
- Zasady: sekcja "Przejscia kolorow miedzy sekcjami" w ZASADY_UI.md.
- [ ] sprawdzic ten sam wzor na pozostalych podstronach (cennik, case studies, blog, kontakt): hero i granice sekcji wg listy w ZASADY_UI.md.
- [ ] podmiana wlasnych gradientow na PasLaczacy / PasPrzejscia tam, gdzie sa kopie (do przegladu przy kolejnych etapach).

## Etap 130: /pricing/website, drugie podejscie do wygladu (8.12.2026, ZASTAPIONY Etapem 131)
- Wlasciciel odrzucil ten wyglad ("tragedia": grube czcionki, mocne zaokraglenia, niebieskie karty, plywajace elementy, przekrzywione zdjecia). Pliki `OsCzasu`, `ZakladkiZakresu`, `PasFilmu`, `OpinieStron`, hook `useAutoprzelaczanie` i znak `ZnakGwiazdki` nie sa juz uzywane (patrz lista do usuniecia nizej).

## Etap 131: /pricing/website, wyglad "lekko i naturalnie" (uwagi wlasciciela z 8.12.2026)
- Zasady: ZASADY_UI.md, sekcja "Wyglad podstron uslugi: lekko i naturalnie".
- Nowe wspolne klocki: `wspolne/ui/ListaZnacznikow.tsx` (lista z ptaszkami/krzyzykami SVG), `wspolne/ui/SpisTresci.tsx` (pasek spisu tresci, sticky pod menu), `wspolne/hooki/useAktywnaSekcja.ts` (aktywna pozycja spisu). `marka.css`: `--wysokosc-menu`, `scroll-margin-top` dla kotwic w `main[data-spis]`, motyw `il-ciemny`, usuniete motywy lawendy i niebieski, `ruch-unoszenie` 4px.
- Zmienione klocki: `Karta` (tla ciemne/jasne/wyniesione/tafla/czarne, rogi 6px), `WielkaLiczba` (opiera sie na `Karta`, liczba do 64px, grubosc 500, liczby w rzedzie na jednej wysokosci), `ZnakiInterfejsu` (bez gwiazdki), `Reviews` (props `naglowek` i `dodatkowaGoraPx`), `ReviewsMobile` (props `tytul`), `ZespolPasek` (props `wlasne`), `FilmOWspolpracy` (props `bezTytulu`), `ProcesWspolpracy` (z powrotem oryginal z propsem `przed`, liczby lzejsze).
- `domeny/strony`: `WSkrocie` (4 karty z liczbami + 3 listy: pracujemy dla, robimy, nie robimy), `Sygnaly` (rowna siatka 3 kolumny, ilustracje w kontenerze 170px), `PasWizualizacji` (czarna karta bez zdjecia wlasciciela i bez dymka), `PakietyStron` (3 rowne karty, "W kazdym pakiecie" jako lista, kalkulator), `DlaczegoMy` (3x2 rowne kafle), `RealizacjeStron` (6 jednakowych kafli 16:10), `StronaUslugiStron` (spis tresci jako sticky pasek, film po cenach), `IlustracjeStron` (motyw jasny i ciemny, gwiazdki stoja w miejscu).
- Kalkulator: wynik w bialej karcie z czarnym przyciskiem, niebieski tylko jako obrys wybranych pozycji. Dodatek "panel" (platny panel do edycji) nie jest wliczony w zaden pakiet; z kart pakietow (`lib/data.tsx`) usunieto CMS i API, zostaje "Integracje z zewnetrznymi uslugami".
- Teksty (pl i en, te same klucze): `dla`, `robimy`, spis (pierwsza pozycja "Co decyduje o wyniku"), karta sygnalu "Zmiany w tresci: my albo Twoj panel", FAQ "edycja" przepisane, FAQ o sklepach usuniete, `proces.etapy[].scena`, `opinie.opis` i `pasWizualizacji.dymek` usuniete.
- Strona glowna: `SekcjaSpolecznosci` pokazuje film `FilmOWspolpracy` (prop `bezTytulu`) na calej szerokosci nad kartami Instagram, YouTube i Facebook.
- Sprawdzone: tsc na zmienionych plikach bez bledow, zrzuty 1440 i 390 sekcji, pomiar paska spisu (menu 70 px, pasek 51 px), brak bledow w konsoli na /pricing/website i na stronie glownej. Miniatura YouTube nie laduje sie tylko w srodowisku testowym bez dostepu do internetu.
- [ ] do usuniecia za zgoda (nieuzywane): `domeny/strony/OsCzasu.tsx`, `ZakladkiZakresu.tsx`, `PasFilmu.tsx`, `OpinieStron.tsx`, `ZnakiUslugiStron.tsx`, `wspolne/ui/PasPrzejscia.tsx`, `wspolne/hooki/useAutoprzelaczanie.ts`
- [ ] `components/sections/ReviewsMobile.tsx` ma wlasna kopie listy opinii: podmienic na `domeny/opinie/dane.ts` (osobny krok).
- [ ] ta sama przebudowa (wlasne teksty opinii, realizacji i zespolu) do przejrzenia na pozostalych podstronach uslugi.
- [ ] kalkulator ma dodatek "sklep" 3500 zl; na stronie nie pisze sie o sklepach, rozstrzygnac, czy zostaje.
- [ ] w `lib/data.tsx` (blog, tabela porownan) zostaly wzmianki o CMS: do przejrzenia.

## Etap 132: /pricing/website, styl plaski i rysunkowy (uwagi wlasciciela z 8.12.2026, wzor wizualny: acosta.com)
- Zasady: ZASADY_UI.md, sekcja "Styl plaski i rysunkowy". Zostaje nasza czcionka, kolory i grubosc naglowkow (500).
- Nowe wspolne klocki (`wspolne/ui`): `SzkloRyflowane` (tlo z ryflowanego szkla z niebieska poswiata, zanik do bieli na dole, w `DlaKogoStron`), `Etykieta`, `NaglowekRozdzielony`, `SiatkaZLiniami` (+ `PozycjaSiatki`), `IkonyLinii` (`IkonaLinii`, 15 ikon), `RysunekTla` (rodzaje `przegladarki` i `plan`), `PanelZRysunkiem`, `ZnakKwadratow`, `WykazZPtaszkiem`. `ZnakStrzalki` dopisany do `ZnakiInterfejsu`.
- Zmienione klocki: `Sekcja` (prop `rysunek`), `Karta` (tlo `mgielka`, prop `znak`), `WielkaLiczba` (prop `plaska`), kalkulator (panele z cienka linia zamiast cienia).
- `domeny/strony`: `WSkrocie` (cztery fakty jako duze napisy w jednej linii: od 1500 zl, do 48 h, 1 - 6 tyg., Wsparcie 1 - 3 msc; kolumny z liniami, rysunek konstrukcyjny w gornej czesci), `DlaKogoStron` (trzy listy na szkle ryflowanym, na dole zanik do bieli laczy sie z jasna sekcja), `Sygnaly` (siatka 3 x 2, ikony liniowe zamiast ilustracji, klucz `ilustracja` w JSON to teraz nazwa ikony), `PasWizualizacji` (wstep na srodku, 3 kroki, panel z rysunkiem i plakietka "48 h"), `PakietyStron` (plaskie jasnoniebieskie karty, ikony pakietow), `DlaczegoMy` (dwa przesuniete zdjecia + siatka z ikonami), `RealizacjeStron` (panel z rysunkiem, kafle linkuja do `/projects/<slug>`).
- Teksty (pl i en, te same klucze): `pasWizualizacji.nadtytul`, `pasWizualizacji.punkty[3]`, `pasWizualizacji.statystyka`, `realizacje.zobacz`; `opinie` zmienione na ogolne ("Opinie o naszej pracy" / "Co mowia klienci o wspolpracy z nami"), bo opinia Jawy dotyczy filmow, a nie strony.
- Sprawdzone: tsc bez bledow w zmienionych plikach, zrzuty 1440 i 390 sekcji, wszystkie slugi realizacji istnieja w `domeny/realizacje/przypadki.ts`.
- [ ] w `IlustracjeStron.tsx` nieuzywane po tym etapie: wszystkie ilustracje poza `szkic` (uzywa ich dalej tylko `PasWizualizacji`); do usuniecia za zgoda.
- [ ] ZASADY_UI.md: starsza zasada Etapu 131 "nie robi sie niebieskich kart i paneli" ma teraz wyjatek (jasnoniebieskie, plaskie); do potwierdzenia przez wlasciciela po obejrzeniu strony.
- [ ] ten sam styl (ikony, siatka z liniami, panele z rysunkiem) do przeniesienia na pozostale podstrony uslugi i strone glowna po akceptacji wygladu /pricing/website.
- [ ] niezatwierdzony tekst pierwszego kroku w `pasWizualizacji.punkty` ("Wystarczy formularz na gorze strony, telefon albo e-mail") do przejrzenia.

## Strony miast: wspolna strona glowna i strona uslugi (21.12.2026)
- Strona miasta (/<miasto>) to ta sama strona glowna co / (komponent domeny/glowna/StronaGlowna), z innym naglowkiem pod intencje "agencja marketingowa w <miasto>" i akapitem, ktory na te intencje odpowiada. Bez dodatkowych sekcji: tylko H1 i akapit pod nim. /bialystok zostaje przy starszej stronie (CityPageClient + SekcjaBialystok), bo strona glowna jest juz pod Bialystok.
- Lista miast i ich odmiana (dopelniacz, miejscownik) w domeny/lokalnie/miasta.ts, teksty w domeny/lokalnie/tresci/miasta.pl.json. Sitemapa i trasy biora liste stamtad.
- Nowe strony uslugi dla miast: /pricing/website/<miasto> (14 miast ze stopki, bez Bialegostoku, ktory ma /pricing/website). Intencja "strona internetowa w <miasto>: cena od 1000 zl", wlasne pytanie w FAQ i dane strukturalne.
- Hero (SekcjaHero, SekcjaHeroMobile) i HeroUslugiStron przyjmuja opcjonalny tekst, reszta bez zmian.
- [ ] 7 miast spoza stopki (Czarna Bialostocka, Choroszcz, Ciechanowiec, Suprasl, Zabludow, Tykocin, Drohiczyn) ma strone miasta, ale bez strony uslugi; do decyzji, czy dodac
- [ ] na stronach miast desktop i telefon renderuja po jednym H1 (dwa w kodzie, jeden ukryty CSS), tak samo jak na stronie glownej
- [ ] do usuniecia za zgoda (nieuzywane): domeny/lokalnie/SekcjaMiasta.tsx, klucz "miasto" w domeny/lokalnie/tresci/pl.json, funkcja wstawianie_miasta w domeny/lokalnie/miasta.ts

## Aktualnosci: posty z Instagrama na /blog (21.12.2026)
- Nowa domena src/domeny/aktualnosci: SekcjaAktualnosci (jedno pobranie danych, dwa uklady), SekcjaAktualnosciMobile (pionowy feed jak na Instagramie, jasne tlo, opis z rozwijaniem "wiecej"), SekcjaAktualnosciDesktop (siatka kafelkow) i PodgladPostu (okno z calym zdjeciem i pelnym opisem, zamykane Esc i krzyzykiem). Wspolna logika w posty.ts, naglowek wiersza posta w NaglowekPostu.tsx.
- Sekcja pokazuje tylko posty ze zdjeciem (pojedyncze i karuzele); filmy i rolki sa odfiltrowane. Do 12 najnowszych.
- Dane z istniejacego /api/instagram (cache 1 h na serwerze). Endpoint przyjmuje teraz opcjonalny ?limit=1-24, domyslnie 8 jak dotad, wiec starzy konsumenci dzialaja bez zmian.
- Zmienne srodowiskowe bez zmian: INSTAGRAM_ACCESS_TOKEN i INSTAGRAM_BUSINESS_ACCOUNT_ID (Vercel i .env.local). Nowy token to token uzytkownika systemowego z konfiguracji "API setup with Unified login", nie wygasa.
- /blog (Aktualnosci) uzywa SekcjaAktualnosci zamiast BlogVideoSection.
- [ ] do usuniecia za zgoda (nieuzywane): src/app/blog/components/BlogVideoSection.tsx (zawiera tez reczny film YouTube "Sekrety Stron Biznesowych") oraz src/app/blog/components/InstagramFeedSection.tsx
- [ ] StoriesFeed i StoriesFeedMobile (sekcja "Whiteslope Stories") nadal czytaja /api/instagram bez limitu; do decyzji, czy mamy je zastapic nowa sekcja
- [ ] tryb aplikacji Meta jest "Development": dziala dla konta z rola w aplikacji (whiteslopestudio); przy zmianie konta lub tokenu trzeba nowy token wkleic do Vercel i zrobic Redeploy

### Aktualnosci: uzupelnienie (21.12.2026)
- Zakladka "Aktualnosci" (/blog) dodana do menu na komputerze (MenuKapsula) i na telefonie (Header).
- Strona glowna: w sekcji "Sledz nas w social mediach" film z YouTube zastapiono rzedem postow z Instagrama (PostyWSpolecznosci, poziome przewijanie + strzalki, okno z opisem). Gdy posty sie nie wczytaja, wraca film (props zastepczy). Powrot do samego filmu: w SekcjaSpolecznosci.tsx zostawic sam FilmOWspolpracy.
- Posty karuzelowe: /api/instagram zwraca children, PrzewijakZdjec pokazuje kolejne slajdy.
- Oba routy instagramu uzywaja hosta graph.facebook.com (token z ujednoliconego logowania nie dziala na graph.instagram.com).
- Do usuniecia za zgoda (nieuzywane): BlogHeroSection, NewsletterSection, BlogVideoSection, InstagramFeedSection, StoriesFeed, StoriesFeedMobile.

### Aktualnosci /blog: hero, uklad, tekst (21.12.2026)
- /blog ma maly jasny hero (HeroAktualnosci, hero 2) z H1; sekcja Aktualnosci ma H2: logo W Stories - "Aktualnosci Whiteslope Studio".
- Kafelki postow na komputerze maja proporcje 4:5 (jak oryginaly z Instagrama); przyciski Instagram, Facebook, YouTube sa na srodku.
- Tlo calej strony /blog to zinc-100 (jak sekcja), tekst SEO na dole (BlogSeoSection) przepisany pod aktualnosci i zgodny z faktami z postow.
- Opis strony w metadane.ts (aktualnosci) zmieniony z "poradniki" na "aktualnosci".
- Dluzsze opisy: RozwijanyOpis (strzalka + napis "Zobacz wiecej"), filmy w karuzelach ze slajdem zastepczym z linkiem do Instagrama.

### /bialystok jak pozostale miasta (24.12.2026)
- Bialystok ma wpis "home" w domeny/lokalnie/tresci/miasta.pl.json i korzysta z tej samej StronaGlowna co Lomza i reszta; galaz ze stara strona w app/[miasto]/page.tsx usunieta, pole home w DaneMiasta nie jest juz nullable.
- Do usuniecia za zgoda (nieuzywane): src/components/CityPageClient.tsx, src/domeny/lokalnie/SekcjaBialystok.tsx (sprawdzic, czy nic innego ich nie importuje).

