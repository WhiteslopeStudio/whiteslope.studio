# Zasady UI Whiteslope

Wzorzec: strona główna. Przed napisaniem elementu sprawdza się, czy jest gotowy.

## Gotowce
| Potrzeba | Komponent | Plik |
|---|---|---|
| przycisk CTA | Przycisk | src/wspolne/ui/Przycisk.tsx |
| hero podstrony | HeroPodstrony (sredni, maly) | src/wspolne/ui/HeroPodstrony.tsx |
| znak bezpieczeństwa | ZnakBezpieczenstwa | src/domeny/strony |
| strona VSL | StronaVsl | src/domeny/vsl (zasady: docs/ZASADY_VSL.md) |
| duża liczba (styl tekstów: docs/ZASADY_COPY.md) | WielkaLiczba | src/wspolne/ui/WielkaLiczba.tsx |
| logotypy klientów na ciemnym tle | LOGA_KLIENTOW | src/wspolne/dane/logaKlientow.ts |
| ostatnie realizacje | SekcjaRealizacji (dane w dane.ts) | src/domeny/realizacje |
| karta | Karta | src/wspolne/ui/Karta.tsx |
| sekcja i nagłówek | Sekcja, NaglowekSekcji | src/wspolne/ui/Sekcja.tsx |
| FAQ | FAQSection, FAQSectionMobile | src/domeny/faq |
| etapy współpracy | ProcesWspolpracy | src/domeny/wspolpraca |
| pas nad grupą sekcji | NaszaOferta (tytul, opis) | src/components/sections/NaszaOferta.tsx |
| wielka cyfra w tle | NumerSekcji | src/components/ui/NumerSekcji.tsx |
| odznaka w hero | EmblematBadge | src/components/ui/EmblematBadge.tsx |
| karty w hero | KartaPrezent, KartaKontakt | src/components/ui |
| formularz kontaktowy | BriefSection, BriefSectionMobile | src/components/sections |

## Hero (trzy poziomy)
- Główny: HeroSection, z filmem. Tylko strona główna.
- Średni: HeroPodstrony rozmiar="sredni". Podstrony usług.
- Mały: HeroPodstrony rozmiar="maly". Kontakt, blog, realizacje, strony prawne.
- Filmu w tle nie dodaje się na kolejnych podstronach.

## Przyciski
Kolory: niebieski, bialy, czarny. Warianty: pelny, obrys. Razem 6 kombinacji.
- Czarne tło: bialy pelny (główny), bialy obrys (drugi).
- Białe tło: niebieski pelny lub czarny pelny (główny), obrys w tym samym kolorze (drugi).
- Czarnego nie używa się na czarnym tle, białego na białym.
- W jednej grupie jest najwyżej jeden przycisk główny.

## Wygląd
- Kolory tylko z src/wspolne/style/marka.css (klasy *-marka-*).
- Przyciski i odznaki: pigułki (rounded-full). Karty i bloki: rounded-karta (6px). Duże panele: rounded-panel (16px).
- Szerokość treści: max 1640px, marginesy px-6, od md px-12.
- Nagłówki: klasa hero-mobile-h1 (lżejsza grubość). Font: Inter.
- Bez emoji w kodzie.

## Treści
- Każdy napis w pl.json i en.json domeny, nic na sztywno w komponencie.
- Jesteśmy z Białegostoku i działamy zdalnie. Nie pisze się o biurze ani siedzibie.
- Wycena do 48 h. Płatność po realizacji dotyczy tylko stron internetowych.
- Faktura VAT przez Useme.
- Linki prowadzą tylko do istniejących tras.

## Grubosc naglowkow
- Globalny CSS wymusza na h1-h6 grubosc 700. Kazdy naglowek dostaje klase hero-mobile-h1 (grubosc 500), tak jak na stronie glownej.

## Nowe sekcje: najpierw wzor z istniejacej
- Przed budowa otwiera sie kod najblizszej sekcji strony glownej i bierze z niej uklad, kolory i wielkosci.
- Karty z tresciami: SekcjaRozdzialow i KartaRozdzialu (social media, realizacje).
- Naglowek sekcji: hero-mobile-h1, clamp(28px,2.6vw,40px). Nie robi sie wiekszych.
- Naglowki sasiednich sekcji nie zaczynaja sie tak samo.
- Bez nowych kolorow, kolorowych cieni i ogromnych liczb. Liczbe pokazuje sie tylko, gdy robi wrazenie i podal ja wlasciciel.
- Dwa przyciski sekcji: ParaPrzyciskow.

## Zdjecia w opiniach
- Logo firmy w prawym gornym rogu, bez tla, z samym cieniem (domeny/opinie/ZnaczekFirmy).

## Naglowek i loga
- Naglowek (h2) sam mowi, co jest w sekcji. Nazwa sekcji nie moze byc tylko w malym nadtytule.
- Karta realizacji: logo klienta w lewym gornym rogu, nazwa i adres w prawym.
- Nowe logo dodaje sie do LOGA_KLIENTOW oraz do PARTNERZY (jasne tlo w opiniach).
- Sekcja opinii ma biale tlo.
- Zdjecie na karcie siega do samej gory. Nie robi sie czarnego pasa pod logo. Zdjecia kart stron sa kwadratowe, z dosztukowana sciana u gory (pliki *-wysokie.webp).

## Styl wlasciciela: karta ze zdjeciem i gradientem (zatwierdzony 3.12.2026)
Gotowe: SekcjaRozdzialow + KartaRozdzialu + ParaPrzyciskow.
- Biale tlo sekcji, maly nadtytul, naglowek zwyklej wielkosci.
- Karta: zdjecie od samej gory, tlo zinc-950, rogi 6px, cienka obwodka zinc-900.
- Gradient od dolu: from-black/90 via-black/40 to-transparent. Gradient od gory: lekki, from-black/45, wysokosc h-32. Bez czarnych pasow.
- U gory: logo klienta przy lewej krawedzi (bez tla, z cieniem), nazwa i adres przy prawej krawedzi.
- Na dole: pigulki (bg-white/15), haslo 24px/28px grubosc 500, opis white/70, odnosnik ze strzalka.
- Pod kartami przycisk-pigulka z obrysem w kolorze marka-chaber.
- Wejscie: samo opacity i przesuniecie, karty po kolei co 150 ms.
- Sekcje tresci na stronie glownej sa jasne: biale albo bardzo jasnoszare (zinc-100), np. opinie, realizacje, wspolpraca.
- Naglowek realizacji wymienia uslugi (sklep internetowy, CRM, oprogramowanie, marketing wraz z tym, co daje), nie branze klientow.
- Logo HMN: zwykla wersja wszedzie, odwrocona tylko pod hero (pole podHero w logaKlientow.ts).
- Zdjecia zespolu przy formularzu: KartaOsoby (w kolorze, ten sam gradient co karty, imie, rola i telefon na zdjeciu). Gradient jest wspolny: PrzyciemnienieZdjecia.
- Uklad sekcji: nadtytul i naglowek u gory po lewej, pod nimi tresc. Kolumny obok siebie zaczynaja sie i koncza na tej samej wysokosci. Zdjec nie przerabia sie na czarno-biale bez prosby.

## Hero 2 i cennik
- Hero 2 to HeroPodstrony rozmiar="maly": sam naglowek u gory i od razu tresc. Bez filmu i panelu.
- /pricing na komputerze to tylko hero 2 i kafelki dziedzin (domeny/cennik). Ceny sa na /pricing/kategoria/<dziedzina>.
- Na razie pracuje sie nad wersja na komputer. Wersji na telefon nie zmienia sie bez prosby.
- Wybor dziedziny to karty jak w realizacjach (KartaRozdzialu + LogoNaKarcie): zdjecie lub cichy film w tle z gradientem, w lewym rogu logo dzialu Whiteslope Studio (wspolne/dane/logaDzialow), w prawym cena od. Bez log klientow i sloganow.
- /pricing: naglowek "Cennik uslug Whiteslope Studio", pod nim drobny opis dla wyszukiwarek (HeroPodstrony drobnyOpis). Bez gradientowych znakow i logo obok naglowka. Kalkulator strony: domeny/cennik/kalkulator, stawki w dane.ts, widoczny na produkcji dopiero po STAWKI_ZATWIERDZONE = true.
- Styl zatwierdzony przez wlasciciela (kalkulator): SekcjaJasna (jasne tlo), po lewej bialy panel z pozycjami w ramkach, po prawej czarny panel, rowna gora i dol. Uzywaja go ListaCen, KalkulatorStrony i OpisCennika.
- Strona glowna (komputer): pod realizacjami KrokiDzialania (domeny/wspolpraca) z zakladkami calej oferty.
- Cennik dziedziny: HeroPodstrony rozmiar maly z rozmyteTlo (zdjecie dziedziny z dane.ts).
- KrokiDzialania: biale tlo jak sekcje obok (SekcjaRozdzialow), animowana szyna (SzynaProcesu, geometria w szyna.ts), tylko krotkie hasla, bez opisow i bez prawego panelu. Zastepuje wczesniejszy uklad z dwoma panelami.
- /pricing: naglowek i karty leza na wspolnym RozmyteTlo (zdjecie rozmyte w pliku, powolny ruch).
- Rozmyte tla robi sie wspolnym komponentem wspolne/ui/RozmyteTlo.
- Karty w cenniku maja cien: shadow-karta-mocny na zdjeciowym tle, shadow-karta-miekki na jasnym (tokeny w marka.css).
- Nigdzie nie obiecuje sie wdrozenia "w kilka godzin" (ani chatbota, ani innych uslug).
- Rozliczenie opisuje sie wszedzie tak samo: faktura VAT przez Useme lub umowa zlecenie.
- Niebieski gradient sekcji to "mgielka" (marka.css), zawsze od gory w dol do bieli. Nie wymysla sie innych gradientow.
- Linia procesu (SzynaProcesu): cienka, gladka, faluje i idzie w gore od lewej do prawej; pole pod nia konczy sie
  kolorem "mgielka", a nastepna sekcja (social media) tym kolorem sie zaczyna.
- Sekcje, ktore maja sie laczyc, dobieraja odstepy w SekcjaRozdzialow (odstep), zeby nie bylo pustych pasow.
- Przejscie miedzy sekcjami: gorna konczy sie PasLaczacy, dolna zaczyna sie "mgielka" i przechodzi w biel
  (marketing -> opinie, linia procesu -> social media).
- Samotny przycisk pod kartami stoi w polowie miedzy kartami a koncem sekcji (rowny odstep nad i pod).
- Tlo "blekit z kwadratami" (pas "Nasza oferta") to wspolna MozaikaKwadratow + gradient blekit -> mgielka.
  Uzywa go tekst pod kartami cennika (SekcjaJasna tlo="blekit").
- Przejscie marketing -> opinie jest delikatne ("mgielka-jasna"): dolna sekcja nie moze zaczynac sie
  mocniejszym kolorem niz ten, na ktorym konczy sie gorna.
- Istotnej tresci nie chowa sie w malym dopisku nad naglowkiem, ale naglowek sekcji ma ten sam rozmiar co
  w pozostalych sekcjach (nie wybija sie).
- Slajd z ocena w opiniach jest jasnoblekitny, z jedna delikatna MozaikaKwadratow u gory. Kwadraty nie moga
  wchodzic pod tresc ani laczyc sie z innymi ozdobami na tej samej karcie.
- Kroki na linii procesu maja wlasne ikony SVG (domeny/wspolpraca/ikony), bez gotowych bibliotek. Ikony sa czarne,
  bez kolek pod spodem, po najechaniu niebieskie. Ikona jest
  zawsze widoczna w calosci, ruszaja sie jej czesci. Pod nia numer OBOK hasla.
- Glowny tekst na karcie z ocena jest duzy (do 42px).
- Dymek po najechaniu to wspolny komponent wspolne/ui/Dymek.tsx (odznaki w hero i kroki procesu).
  Opisy krokow sa w tresci wspolpracy (kroki.oferta.*.opisy), w tej samej kolejnosci co hasla.
