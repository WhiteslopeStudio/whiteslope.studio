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
| lista i strona case study | ListaPrzypadkow, StronaPrzypadku (dane w przypadki.ts) | src/domeny/realizacje |
| karta | Karta | src/wspolne/ui/Karta.tsx |
| sekcja i nagłówek | Sekcja, NaglowekSekcji | src/wspolne/ui/Sekcja.tsx |
| FAQ | FAQSection, FAQSectionMobile | src/domeny/faq |
| etapy współpracy (opcjonalnie własne treści i blok nad listą) | ProcesWspolpracy | src/domeny/wspolpraca |
| film o współpracy (poziomy 16:9, miniatura i odtwarzanie po kliknięciu) | FilmOWspolpracy | src/domeny/wspolpraca |
| ilustracje w kolorach marki (motyw jasny na białej karcie, ciemny na czarnym pasie) | IlustracjaStron | src/domeny/strony/IlustracjeStron.tsx |
| znaki interfejsu (ptaszek, krzyżyk, zegar, plus, minus, odtwarzanie) zamiast lucide | ZnakiInterfejsu | src/wspolne/ui/ZnakiInterfejsu.tsx |
| lista z ptaszkami lub krzyżykami (zamiast plakietek i kresek) | ListaZnacznikow | src/wspolne/ui/ListaZnacznikow.tsx |
| spis treści: pasek pod hero, który przykleja się pod menu | SpisTresci, useAktywnaSekcja | src/wspolne/ui/SpisTresci.tsx, src/wspolne/hooki/useAktywnaSekcja.ts |
| czy ekran jest wąski (wersje mobilne) | useTelefon | src/wspolne/hooki/useTelefon.ts |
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
- Nagłówki: klasa hero-mobile-h1 (lżejsza grubość). Font naglowka: Inter Display.
- Żadnych grubych czcionek: najgrubszy tekst na stronie to 500. Hierarchię robi rozmiar i kolor, nie pogrubienie.
- Bez emoji w kodzie.

## Treści
- Każdy napis w pl.json i en.json domeny, nic na sztywno w komponencie.
- Jesteśmy z Białegostoku i działamy zdalnie. Nie pisze się o biurze ani siedzibie.
- Wycena do 48 h. Płatność po realizacji dotyczy tylko stron internetowych.
- Faktura VAT przez Useme.
- Linki prowadzą tylko do istniejących tras.
- Zakresy i godziny zapisuje się zwykłym łącznikiem (1-6 tygodni, pon.-pt. 9:00-20:00), nie półpauzą ani pauzą. Dotyczy całej strony (decyzja właściciela z 8.12.2026).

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
- Styl zatwierdzony przez wlasciciela: SekcjaJasna (jasne tlo), po lewej bialy panel z pozycjami w ramkach, rowna gora i dol. Uzywaja go ListaCen i OpisCennika. Kalkulator strony (KalkulatorStrony, KalkulatorStronyPanel) zmieniony na zyczenie wlasciciela (Etap 128): po prawej niebieski panel wyniku zamiast czarnego, po lewej wybor pakietu, podstron i dodatkow.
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
- Tekst pod kartami cennika ma zwykle jasnoszare tlo SekcjaJasna, bez blekitu i bez mozaiki kwadratow.
  Mocny blekit z kwadratami zostaje tylko w pasie "Nasza oferta".
- Przejscie marketing -> opinie jest delikatne ("mgielka-jasna"): dolna sekcja nie moze zaczynac sie
  mocniejszym kolorem niz ten, na ktorym konczy sie gorna.
- Istotnej tresci nie chowa sie w malym dopisku nad naglowkiem, ale naglowek sekcji ma ten sam rozmiar co
  w pozostalych sekcjach (nie wybija sie).
- Kazdy krok na linii procesu to ciemna pigulka z numerem i haslem (np. "01 Rozmowa o marce"), mniejsza i wezsza niz przyciski, z malym tekstem, bez ikon
  i emotek. Po najechaniu lekko sie unosi, a dokladny
  opis wysuwa sie od dolu pigulki. Maly trojkat pod pigulka wskazuje punkt na linii.
- Dymek po najechaniu to wspolny komponent wspolne/ui/Dymek.tsx (odznaki w hero i kroki procesu).
  Opisy krokow sa w tresci wspolpracy (kroki.oferta.*.opisy), w tej samej kolejnosci co hasla.
- Karta z ocena w opiniach jest biala i przejrzysta: ocena z gwiazdkami po lewej, linia, tekst i przycisk
  po prawej. Bez ozdob w tle.
- Duze monitory: sekcja nie rosnie bez konca. Wykres procesu ma ograniczona wysokosc, a punkty trzymaja sie
  szerokosci tresci (1640px).
- Na kartach opinii gwiazdki stoja NAD imieniem i nazwiskiem (obok awatara), pod imieniem opis osoby lub firma.
- Zdjecie w tle strony /pricing jest prawie calkiem wybielone (wspolne/ui/RozmyteTlo "jasne"), napisy ciemne.
  Male hero na podstronach cennika maja ciemne tlo (RozmyteTlo domyslnie, bg-black/70) i biale napisy.
- Laczenie sekcji w cenniku jest niewidoczne: wybielone zdjecie (RozmyteTlo) na dole przechodzi w bg-zinc-100,
  czyli dokladnie w tlo nastepnej sekcji (SekcjaJasna).
- Kafel "Strony i aplikacje" w cenniku ma odznake "Kalkulator wyceny" tylko wtedy, gdy kalkulator jest widoczny
  (KALKULATOR_WIDOCZNY w domeny/cennik/kalkulator/dane.ts).
- Tlo glownego hero (komputer, domeny/hero/TloHero): film gra 5,5 s, potem zdjecia projektow po 2,5 s z powolnym
  przyblizaniem (HMN Audio, Uroczyscie, Damian Bogdanowicz) i znow film od poczatku. Czasy sa w useSekwencjaTla.ts.
- Kontakt na stronie glownej (BriefSection, komputer): czarna sekcja, po lewej naglowek i duze "48 godzin",
  po prawej bialy panel z formularzem i zdjeciem; zdjecie zmienia sie po najechaniu na telefon osoby.
- Fala sygnetow w ZespolPasek zmienia stan tylko przy pelnym zakryciu kafla, potem go odslania (bez skoku).
- Pod sekcja marketingu (komputer) jest cienki separator na cala szerokosc.

## Okienka (styl ulubiony przez wlasciciela)
- "Okienko" to panel w wyraznie innym kolorze niz tlo sekcji: bialy na czarnym (kontakt na stronie glownej),
  niebieski albo czarny jako wyroznienie.
- Wlasciciel uznal ten motyw za bardzo ladny. Mozna i warto go powtarzac w wielu miejscach.
- Uzywa sie komponentu wspolne/ui/Okienko.tsx (zaokraglenie rounded-karta, kolory: biale, czarne, chaber),
  nowe okienka nie sa pisane od zera.
- Slajd z partnerami w opiniach to domeny/partnerzy/RadarPartnerow: delikatnie, bez ramek i prostokatow.
  Loga partnerow w rzedzie na gorze, logo Whiteslope pod nimi bez tla, polaczone liniami pod katem prostym, po ktorych biegnie ciemnoszara kreska (nie niebieska).
  W tle miekkie luki i nieruchoma siatka malych kwadratow. Bez animowanej fali i bez dlugich napisow.
- Whiteslope Stories wystepuja na stronie glownej raz (page.tsx). "O nas" na telefonie ich nie powtarza.
- Gdy potrzebna jest ikona jako ozdoba, rysuje sie wlasne SVG (wlasciciel nie chce tam ikon z lucide-react).
- Na jasnym tle logo Jawy to sam owal (logos/jawa_owal.webp). Zdjecie w opinii miesci sie w calosci w karcie.
- Header na stronie glownej (komputer) jest nad hero przezroczysty (zostaje lekki cien od gory), a po
  przewinieciu albo przy otwartym menu oferty dostaje ciemne tlo. Na podstronach bez zmian.
- Nie ma niebieskiego paska promocyjnego nad headerem (usuniety). Header zawsze zaczyna sie od samej gory.
- Header na komputerze: tlo na cala szerokosc (nie lewituje), a zawartosc do 1640px jak sekcje (domeny/naglowek): logo, menu bez obwodki i tla z przesuwanym
  delikatnym podswietleniem (white/12), lupa i Przycisk "Umow rozmowe" z pelnym bialym tlem. Znaki menu sa autorskie (ZnakiMenu.tsx).
  Linki spolecznosciowe sa w stopce i w menu na telefonie, nie w headerze na komputerze.
- Sekcje uslug 1, 2 i 3 na komputerze maja te sama wysokosc: WYSOKOSC_SEKCJI_USLUGI
  (wspolne/ui/wysokoscSekcjiUslugi.ts). Nie ustawia sie osobnych wysokosci w tych sekcjach.
- Rozwijana "Oferta" (MenuOferty) to panel o szerokosci tresci (nie na caly ekran) z trzema okienkami: biale (strony), czarne
  (automatyzacje), chabrowe (marketing). Nie ma w niej AI Buildera, bo takiego produktu nie ma.
  Kazda pozycja ma autorski znak SVG (ZnakiOferty.tsx), bez animacji.
- Przelaczanie pozycji: tlo wybranej przelatuje (SunacePodswietlenie). Rzedy pigulek robi sie
  komponentem PrzelacznikPigulek, bez wlasnych kopii.
- Hero strony glownej, header i menu Oferta trzymaja tresc w 1640px z marginesami px-12. Nie rozciaga sie jej na caly ekran.
- Wyszukiwarka (domeny/wyszukiwarka) to pas od gory na cala szerokosc: czarne pole, pod nim trzy okienka
  dziedzin i skroty, a po wpisaniu lista wynikow z przelatujacym tlem. Wyniki prowadza tylko do istniejacych
  adresow. Nie ma w niej karty chatbota, bo chatbot nie jest osadzony na stronie.
- Projekty nazywaja sie "case studies" (nie "realizacje") w naglowkach, menu, stopce i przyciskach. Adres /projects.
- Social media (domeny/spolecznosc) maja wygladac inaczej niz case studies, ale w naszym stylu: niebieski gradient
  mgielka (SekcjaRozdzialow), czarne okienka z duza nazwa serwisu i przyciskiem. Bez twarzy zespolu, logo i zdjec.
- Case studies na komputerze: biel u gory, szary (marka-popiel) od 31% wysokosci kart w dol (wspolne/ui/SzaryDol.tsx).
  Karty maja dwa cienie: krotki na bieli (shadow-karta-na-bieli) i daleki na szarym (shadow-karta-na-szarym).
- Karty social mediow maja przy gornej krawedzi szara zawieszke bez obramowania z cienkim bialym znakiem serwisu (gotowa ikona
  z biblioteki). To wyjatek od zasady o ikonach lucide: dotyczy tylko znakow serwisow.
- Sekcja z procesem (KrokiDzialania) stoi na tym samym marka-popiel, wiec szarosc plynie dalej od case studies.
- Okienka dzialow (menu Oferta, wyszukiwarka) maja u gory logo dzialu: wspolne/ui/LogoDzialu.tsx.
- Przyciski z obrysem (niebieski, czarny) maja biale wypelnienie i lekki cien, zeby nie zlewaly sie z szarym tlem.
- PrzelacznikPigulek 'obrys' to jedna podluzna biala ramka wokol wszystkich pozycji, nie osobne obwodki.
- W headerze zaznaczenie pozycji jest delikatne, a przycisk nie jest niebieski, tylko zawsze pelny bialy. Obok logo stoi StatusStudia:
  zielona kropka od poniedzialku do piatku 9:00-20:00 czasu polskiego, poza tym szara i odnosnik do e-maila (useDostepnosc).
- Wykres procesu (SzynaProcesu) rzuca miekki cien w gore na szare tlo.
- Karty social mediow: zawieszka szara (zinc-700) bez obramowania, z bialym znakiem; przycisk w karcie pelny bialy.
- Na granicy bialego i szarego tla (TloSzaregoDolu) szary pas rzuca miekki cien na biel.
- Na stronie glownej pod formularzem kontaktowym nie ma mapy.
- Okienka dzialow (menu Oferta, wyszukiwarka): uzywa sie NaglowekDzialu, czyli napisy w lewym gornym rogu i male logo w prawym.
- Haslo marki na dole stopki (HasloStopki, domeny/stopka): pl "Zdominuj swoj stok", en "Own the slope"; jezyk wynika z adresu (/en).
- Haslo w stopce jest wielkie, wielkimi literami, czcionka Barlow Condensed 900 italic, i zastepuje dawny napis WHITESLOPE.
- Filmy z YouTube wstawia sie komponentem wspolne/ui/FilmYoutube, dopiero po kliknieciu.
- Pod haslem w stopce, w prawym dolnym rogu, stoi maly dopisek: pl "Z nasza pomoca ;)", en "With our help ;)".
- Klikalne karty (KartaRozdzialu) po najechaniu powiekszaja sie razem z cieniem do 1.02.
- Zdjecia na kartach realizacji sa rozjasnione (jasneZdjecie i brightness na obrazie); ciemny zostaje dol pod napisami.
- Sekcja "kim jestesmy" pod hero: kolejnosc naglowek (zakonczony dwukropkiem), zdjecia, tekst. Tekst krotki, bialy, bez pogrubien; wyroznienie tylko __cienkim bialym podkresleniem__. Teksty w domeny/zespol/tresci.
- Duze klikalne karty (takze social media, klikalne w calosci) uzywaja POWIEKSZANIE_PRZY_NAJECHANIU.
- Niebieskie pelne przyciski maja cien shadow-karta-na-bieli, tak jak drugi przycisk w parze.
- Boczna zakladka opinii Google (TrustOverlay) jest ukryta przelacznikiem ZAKLADKA_OPINII_WIDOCZNA; nie dodaje sie innych plywajacych przyciskow opinii.
- Kontakt (desktop, domeny/kontakt/StronaKontaktu): HeroPodstrony maly, wybor eksperta, BriefSection zTelefonem, FAQ. Telefon (ponizej 1024px) ma na razie stary uklad.
- Formularze wiadomosci wysylaja sie wylacznie przez wysylanie_pytania (serwer zna typy: meeting, quote, question, project).
- Dane osob z zespolu: wspolne/dane/zespol.ts.
- Przyciski "Umow rozmowe" w headerze i hero sa bez ikon i strzalek (w hero zostaje sam napis).
- Patryk i Mateusz sa pokazywani po rowno: dwa numery obok siebie, a zdjecie przy formularzu zmienia sie samo co 4 sekundy.
- Jezyk: strona glowna ma wersje /en. Nowa strona z tlumaczeniem = trasa w app/en i wpis w TRASY_Z_ANGIELSKIM. Teksty sekcji tylko w tresci pl/en; cytaty opinii zostaja w oryginale.
- Status w naglowku poza godzinami pracy mowi, kiedy zaczynamy: dzis o 9:00, jutro rano albo w poniedzialek rano (piatek po 20:00 i sobota). Swieta nie sa uwzgledniane.
- Haslo w stopce i dopisek sa po angielsku w obu wersjach jezykowych.
- Dopisek pod haslem to "with Whiteslope" (obie wersje jezykowe), zwykla czcionka strony (Inter 500), nie Barlow. Zastepuje wczesniejszy dopisek o pomocy.
- Nie podaje sie liczb klientow ani obietnic, ktorych nie potwierdzono.

## Ukladanie podstron (wazne)
- Najpierw plan historii (co po czym i dlaczego), potem kod. Kazda sekcja odpowiada na pytanie, ktore zostawia poprzednia.
- Wzorzec to strona glowna: przejscia czern, blekit z mozaika, popiel z linia procesu, mgielka. Wlasne ozdoby bierze sie z niej (ObrysSygnetu, MozaikaKwadratow, SzynaProcesu, RadarPartnerow).
- Nie doklada sie sekcji dla samej dlugosci. Inspiracja cudza strona dotyczy tresci, nie formy.
- Kontakt (komputer): formularz na start bez hero (BriefSection naStart), wybor osoby na tym samym czarnym tle, co dalej (KrokiNumerowane), zaufali, FAQ. Duze odstepy pionowe w sekcji otwierajacej.
- Przy rozmowie online pokazuje sie narzedzie wprost (ikona i napis Google Meet, IKONA_MEET).
- Jezyki: nowa strona EN to plik w app/en, wpis w TRASY_Z_ANGIELSKIM i teksty w JSON. Odnosniki wewnetrzne przez LinkJezykowy.
- Wszystkie formularze (glowny, na telefonie, rezerwacja rozmowy) maja dwie osobne zgody (ZgodyFormularza): wymagana na kontakt i dobrowolna marketingowa, zadna nie jest zaznaczona z gory. Slad zgod dopisuje dopisywanie_zgod.

## Podstrona uslugi: kolory i laczenie sekcji (Etap 128, wzor: /pricing/website)
- Bez zebry. Kazda sekcja konczy sie kolorem, od ktorego zaczyna sie nastepna: hero konczy sie gradientem do czerni, czern przechodzi w jasne przez PasLaczacy (do mgielki), mgielka przechodzi w biel, pakiety i proces leza na tym samym szarym tle.
- Dominuje jasne tlo. Ciemne sekcje sa dwie grupy: poczatek strony (hero, logotypy, "W skrocie") i koniec (zespol, formularz, FAQ). W srodku moze byc jedna czarna karta ("Zobacz projekt swojej strony") i sekcja "Dlaczego Whiteslope".
- Hero uslugi: jedna mala etykieta nad H1 (kropka i tekst), nie trzy pigulki. Przyciski w hero maja rozmiar "maly".
- Ilustracje rysuje sie w kodzie (IlustracjaStron, zasady w sekcji "Wyglad, ruch i lamanie schematow" nizej), nie zdjecia ani ikony z biblioteki.
- Sekcje wspolne ze strony glownej (BriefSection, LogoTicker, FAQSection) wstawia sie bez przerabiania. Opinie, realizacje i zespol maja na podstronie uslugi wlasne teksty z JSON-a (Reviews z propsem "naglowek", RealizacjeStron, ZespolPasek z propsem "wlasne").
- Elementy pod kotwice w spisie tresci nie leza w LazyMount (kotwica musi istniec od razu).
- Kalkulator strony zaczyna sie od wybranego pakietu: cena bazowa pochodzi z lib/data (SERVICE_PACKAGES), wiec zgadza sie z kartami pakietow. Dodatki, ktore pakiet juz ma, sa oznaczone "w pakiecie" i nie sa doliczane.

## Przejscia kolorow miedzy sekcjami (Etap 129, wszystkie strony)
- Wzor: podstrona uslugi i strona glowna. Zadna krawedz miedzy sekcjami o roznych kolorach nie jest twarda.
- Dol hero (zdjecie lub film) konczy sie PasLaczacy kolor="czern" i wchodzi w czern pasa logotypow. Hero nie ma zaokraglen ani marginesu pod soba.
- Gdy gorna sekcja jest wlasna, konczy sie PasLaczacy (kolory: czern, mocny = mgielka, jasny = mgielka jasna).
- Wyjatek z decyzji wlasciciela (8.12.2026): na podstronie uslugi czern konczy sie twardo i zaczyna jasna sekcje, bez mgielki.
- Wyjatek z decyzji wlasciciela: na stronie glownej miedzy zespolem ("o nas") a pasem "Nasza oferta" przejscie jest twarde, bez gradientu. Nie dodaje sie tam pasa.
- Nowy kolor przejscia dopisuje sie w jednym miejscu: mapa KOLORY w PasLaczacy.
- Formularz na telefonie pod hero (FormularzPodHero) zostaje bialy od krawedzi do krawedzi: to swiadoma decyzja do reklam, tam przejscie jest twarde.

## Wyglad podstron uslugi: lekko i naturalnie (Etap 131, zasady wlasciciela z 8.12.2026, zastepuja Etap 130)
Wzor: /pricing/website. Strona ma wygladac jak strona glowna: spokojnie, elegancko, na zwyklych komponentach.
- Czcionka: najgrubsza to 500 (klasa `hero-mobile-h1`). Naglowek sekcji clamp(28px,2.6vw,40px), liczba w `WielkaLiczba` clamp(40px,4.4vw,64px). Nie robi sie wiekszych napisow ani cyfr.
- Rogi: tylko `rounded-karta` (6px), tak jak wideo, opinie i formularze na stronie glownej. Zadnych `rounded-panel`, `rounded-3xl` i wiekszych na podstronach uslugi.
- Niebieski tylko jako akcent: ptaszki, podkreslenie aktywnej pozycji, cienkie kreski ilustracji, obrys wybranych pozycji w kalkulatorze. Nie robi sie niebieskich kart, paneli, pasow ani paneli bocznych. Gradient `SekcjaRozdzialow tlo="mgielka"` jest elementem strony glownej i zostaje.
- Mniej plakietek: informacja, ktora ma byc czytelna ("W kazdym pakiecie", "Pracujemy dla / Robimy / Nie robimy"), to zwykla lista (`ListaZnacznikow`: ptaszek lub krzyzyk SVG), nie rzad pigulek. Znaczniki list: wlasne SVG, nigdy kreski ani lucide.
- Spis tresci to zwykly pasek nawigacji (`SpisTresci`): stoi pod hero jako drugi, maly naglowek i po dojechaniu do niego przykleja sie pod menu (`sticky`, `top: var(--wysokosc-menu)`, ta sama ciemna szyba co menu). Aktywna pozycja ma cienkie podkreslenie (`useAktywnaSekcja`). Musi byc bezposrednim dzieckiem `<main data-spis>`, kotwice dostaja przesuniecie z marka.css (`scroll-margin-top`). Sekcja z wlasnym `sticky` (np. `Reviews`) dostaje `dodatkowaGoraPx` rowne wysokosci paska (51), zeby nie chowac sie pod nim. Wysokosc menu (`--wysokosc-menu`: 61px telefon, 70px od md) zmienia sie w marka.css razem z menu.
- Nic nie lata nad trescia: bez plywajacych baniek i dymkow, bez zdjec wyskakujacych poza ramke, bez przekrzywionych zdjec. Ruch ma byc cienki: rysowanie kresek SVG, delikatne `ruch-unoszenie` (4px). Bez grubych, pulsujacych ksztaltow. Gwiazdki ocen stoja w miejscu.
- Siatki sa rowne i trzymaja linie: te same kafle, ta sama wysokosc i proporcje (realizacje: 6 jednakowych kafli 16:10, pakiety: 3 rowne karty, "Dlaczego": 3x2). Liczby i tytuly w sasiednich kartach zaczynaja sie na tej samej wysokosci: ilustracje w stalym kontenerze, liczba pod etykieta (bez `justify-between`).
- Proces to `ProcesWspolpracy` w oryginalnym ukladzie (bez sceny i bez autoprzelaczania). Film (`FilmOWspolpracy`) lezy po cenach i kalkulatorze, nad procesem, nie wyzej.
- Opinie: `Reviews` z propem `naglowek` (wlasne teksty podstrony), uklad stosu kart ze strony glownej. Zespol: `ZespolPasek` z propem `wlasne`, z wlasnym naglowkiem. Realizacje: `RealizacjeStron`.
- Ilustracje: `IlustracjaStron`, motyw `jasny` (biala karta) albo `ciemny` (na czarnym pasie). Nowa ilustracje dopisuje sie w jednym pliku `IlustracjeStron.tsx`. Wartosci liczone w petli (sin, cos) zaokragla sie (`toFixed(2)`), zeby serwer i przegladarka dawaly ten sam zapis.
- Tresc o ofercie: strony budujemy w kodzie, w Next.js, bez gotowego CMS i bez wzmianek o CMS i API w pakietach. Panel do samodzielnej edycji to platny dodatek budowany przez nas. Na podstronie "Strony internetowe" nie pisze sie o sklepach internetowych (maja osobna zakladke). Nie robimy: kampanii Meta Ads i Google Ads oraz stron ponizej 1500 zl.
- Teksty sekcji, ktore wystepuja na wielu stronach (opinie, realizacje, zespol), maja na kazdej podstronie wlasne naglowki i akapity (SEO). Komponent dostaje je w propsach z JSON-a podstrony.
- Zdjecia tylko z public/_resources (prawdziwe realizacje i zespol). Bez zdjecia wlasciciela w pasie CTA ("Zobacz projekt swojej strony": czarna karta ze szkicem strony).
- Wersje na telefon: te same komponenty, `useTelefon` tylko tam, gdzie trzeba podmienic wersje (`ReviewsMobile`).
- Po przebudowie podstrony: zrzuty kazdej sekcji w 1440 i 390 px (po przewinieciu calej strony, zeby zadzialaly LazyMount i animacje wejscia).

## Styl plaski i rysunkowy (Etap 132, wzor: /pricing/website, uwagi wlasciciela z 8.12.2026)
Wzor wizualny: strony agencji z plaskimi sekcjami, cienkimi liniami i rysunkami w tle (zrzuty acosta.com przyslane przez wlasciciela). Zostaje NASZA czcionka, nasze kolory i nasza grubosc naglowkow (500, `hero-mobile-h1`). Ten styl uzupelnia Etap 131 i w trzech punktach go zmienia: dopuszcza JASNONIEBIESKIE plaskie panele i karty (`marka-mgielka-jasna`, bez cienia i obramowania, nigdy nasycony niebieski), male etykiety wersalikami oraz rysunki liniowe w tle. Reszta Etapu 131 obowiazuje (rounded-karta, nic nie lata, rowne siatki, ptaszki SVG).
- Zamiast kart z cieniem: kolumny dzielone cienka linia (`SiatkaZLiniami` + `PozycjaSiatki`, linia 1 px: `border-marka-czern/15` na jasnym, `border-marka-biel/20` na czarnym). Cienia (`shadow-karta-*`) nie uzywa sie w sekcjach tego stylu; panele odcina kolor tla albo cienka linia.
- Naglowek sekcji: `NaglowekRozdzielony` (tytul po lewej, opis po prawej nizej o ok. 48 px) albo `uklad="srodek"` (wstep na srodku). Nad tytulem `Etykieta`: niska pigulka, wersaliki 11 px, grubosc 500, jasnoniebieskie tlo i niebieski napis (na ciemnej sekcji lekko rozjasnione tlo i bialy napis), bez ramki i bez kropki. Zwykly nadtytul (`NaglowekSekcji`) zostaje w sekcjach starego stylu.
- Ikony: tylko `IkonaLinii` (wlasne SVG, siatka 48 x 48, kreska 1,5 px, baza w kolorze tekstu, akcent niebieski; 15 ikon). Nowa ikona = jeden wpis w `IkonyLinii.tsx`. Nigdy lucide jako ozdoba.
- Rysunek w tle: `RysunekTla` (rodzaj `przegladarki` albo `plan`; kreska 1 px niezalezna od skalowania, kolor z koloru tekstu rodzica, np. `text-marka-chaber/20` na bialym, `text-marka-biel/10` na czarnym). Prop `zanik` (lewo, dol) rozpuszcza rysunek przy krawedzi. Rysunek ma lezec NAD TRESCIA tylko w bardzo jasnym kolorze i nigdy nie moze utrudniac czytania: w sekcji z duzym tekstem ogranicza sie go do gornej czesci (kontener `absolute` z maska). `Sekcja` przyjmuje prop `rysunek`; `PanelZRysunkiem` to panel jasnoniebieski (`jasny`) albo grafitowy (`ciemny`) z rysunkiem, opcjonalnym `znak` (pikselowy znak w rogu) i `nakladka` (np. ciemna plakietka z liczba).
- Pikselowy znak: `ZnakKwadratow` (3 kwadraty w kolorach marki) w rogu panelu i karty (`Karta znak`) oraz miedzy zdjeciami (przesuniete wzgledem siebie zdjecia laczy znak i male logo na bialym kwadracie).
- Karty: `Karta tlo="mgielka"` (plaska, jasnoniebieska) na pakiety; `Karta tlo="jasne"` (biala z linia) na listy pomocnicze; stopka kafla realizacji to pasek z cienka linia ("Zobacz realizacje") i `ZnakStrzalki`.
- Przejscie z czerni do jasnej sekcji: `SzkloRyflowane` (wspolny klocek, jako `rysunek` w `Sekcja`): niebieska poswiata na czerni przykryta pionowymi ryflami jak szyba ryflowana, tylko gradienty CSS, kolory marki. Prop `swiatlo` (lewo/prawo) i `dol` (`biel` rozjasnia dol do bieli o stalej wysokosci `--zanik`, zeby plynnie polaczyc sekcje z jasna sekcja ponizej). Uzywany w `DlaKogoStron`. Teksty na szkle maja biale ptaszki i krzyzyki, nie jasnoniebieskie. Zanik do tla jest krotki (--zanik), a nastepna sekcja ma tlo stalowe (`Sekcja tlo="stalowe"`, `marka-stal` #f0f2f1) z kartami w `marka-perla` (#ffffff). Kazda etykieta (`Etykieta`) to elegancka odznaka: delikatne szklo ryflowane, stonowane swiatlo z prawej (`kolor="perla"`), gradientowa ramka; zawsze kontrastuje z sekcja: na jasnej ciemna z bialym napisem, na czarnej (`ciemna`) jasna z czarnym. Bez pomaranczu w odznakach. Crimson (`marka-pomarancz`, #dc143c) to akcent uzywany tylko w wyjatkowych miejscach (maly blok opisu w sekcji "Co decyduje o wyniku", wybrane elementy rysunku w tle). Nie stosuje sie go jako tla calej sekcji (probowane i odrzucone: zbyt agresywne). Bez podkreslen i ptaszkow w tym kolorze. Szklo sekcji konczy sie twardym ciecciem, bez gradientu. Pozycje z ramka maja lite biale tlo, zeby rysunek nie przeswitywal przez tekst. Naglowki zostaja w wadze 500 (maksimum), wyroznia je rozmiar i czern. Male elementy (plytki pod ikony) w bardzo ciemnym granacie `marka-granat` (#070b1c, prawie czern; `PlytkaIkony`), nie w czerni. Pozycje siatki moga miec ramke z cienkiej linii bez tla (`SiatkaZLiniami rama`). Zrezygnowano z grubego paska z koncowka w skosnych paskach (wygladal staroswiecko) i z paska schodkowego (za slaby).
- Wykaz krokow: `WykazZPtaszkiem` (okragly znak z ptaszkiem, tytul, opis, pozioma linia miedzy punktami).
- Liczby: `WielkaLiczba plaska` w siatce z liniami, clamp(38px,3.8vw,56px), waga 500.
- Naglowki w sekcji z siatka 3 x 2: tytuly na `lg` maja wspolna minimalna wysokosc (`lg:min-h-[2.4em]`), a lista punktow stoi przy dole pozycji (`mt-auto`), zeby kolumny w rzedzie byly rowne.
- Zdjecia w sekcjach: prawdziwe makiety realizacji z `public/_resources` (w "Dlaczego": Uroczyscie i HMN Audio), przesuniete wzgledem siebie, dolne krawedzie mniej wiecej na jednej linii. Zdjecia wlasciciela nie dajemy w tych sekcjach; wspolnego zdjecia calego zespolu w projekcie nie ma (sa tylko pojedyncze portrety), wiec go nie uzywamy.

## Czcionki
- Naglowki h1-h6 i klasa .font-heading: Inter Display (src/wspolne/style/czcionki.ts), odstep liter -0.03em.
- Caly pozostaly tekst: zwykly Inter.
- Duzy tekst, ktory jest naglowkiem, zapisuje sie jako h1-h6, wtedy czcionka ustawia sie sama. Nie ustawia sie jej recznie w komponentach.
- Globalnie wczytane sa grubosci 500, 600 i 700, ale w interfejsie uzywa sie tylko 500. Inna grubosc wymaga dodania pliku w czcionki.ts.

## Pakiety, tabela porownania i ozywiony wzor (Etap 133, uwagi wlasciciela z 9.12.2026)
- Kolory sekcji cennika: biale i jasnoszare (zinc-100) na zmiane, bez kremowego tla (token `marka-krem` zostaje, ale nie jest uzywany). Czerwony (`marka-pomarancz`, dzis #dc143c) tylko jako akcent, np. ramka z uwaga o cenach.
- Karty pakietow (`PakietyStron`): trzy czarne karty w pasach. Czarny pas z ikona, nazwa i zakresem podstron malym drukiem, bialy pas z cena, opisem i jasnoszara pigulka "Realizacja: ... (orientacyjnie)", bialy pas z lista zakresu i czarnym przyciskiem. Wspolne wysokosci pasow (`md:min-h-[140px]`, `md:min-h-[216px]`) wyrownuja trzy karty. Hover tylko lekkie powiekszenie (`hover:scale-[1.02]`), bez dymkow.
- Pod kartami czarne pudelko "W kazdym pakiecie" i czarna tabela "Porownanie pakietow" (`TabelaPakietow`, wiersze z `porownaniePakietow.ts`): zebra, podswietlenie wiersza na hover, ptaszek na niebieskim kole (grubosc 2,6) albo kreska. Wiersz podstron i czasu realizacji bierze sie z danych pakietu, bez osobnego zrodla.
- Dane cen: jedyne zrodlo to `SERVICE_PACKAGES` w `lib/data.tsx` (Landing Page 1000, Strona firmowa 1500, Portal 3000 zl). Cena startowa stron w calym serwisie to "od 1000 zl".
- Ozywiony wzor na styku sekcji (`NachodzaceKsztalty`, kolor tla sekcji powyzej, zinc-100): kwadratowa siatka o 2 wierszach, bok pola ok. 56 px (28 px na waskim ekranie). Kafelki (trojkat, kolo, cwiartka, cwiartka pierscienia, kwadrat) przesuwaja sie tylko po siatce, o jedno pole na wolne pole, wiec nie nachodza na siebie; czasem obracaja sie o 90 stopni albo zmieniaja ksztalt. Logika: `wspolne/ui/siatkaKafelkow.ts` (czyste funkcje), rysunek: `KsztaltKafelka.tsx`, stan: `wspolne/hooki/useRuchKafelkow.ts`, animacja pojawiania: `ruch-ksztalt-wejscie` w `marka.css`. Przy "ogranicz ruch" kafelki stoja.

## Siatka modulowa (zasada wlasciciela z 9.12.2026)
Strone projektuje sie na siatce, a nie "na oko". Modul to 28 px (7 jednostek Tailwind). Odstepy, wysokosci i wielkosci elementow sa jego wielokrotnosciami: `p-7` (28), `py-14` (56), `mt-21` (84), `mt-28` (112), `min-h-98` (392). Dzieki temu w kazdej sekcji wiadomo, ile zachowac odstepu od innych komponentow i cala strona sie zgadza stylistycznie, bez zgadywania "w ktorej kratce". Elementy moga stac obok siebie bez odstepu (karty polaczone cienka linia) albo z malym odstepem, ale zawsze w ramach siatki. Zwykle odstepy 4-8 px zostaja tylko wewnatrz malych elementow (ikona i tekst). Nowa sekcja zaczyna od modulu, a nie od liczby "na oko". Wzor: sekcja Pakiety na /pricing/website.

## Tablica pikseli (Etap 133, uwagi wlasciciela z 9.12.2026)
`TablicaPikseli` (`wspolne/ui/TablicaPikseli.tsx`, sceny w `scenyPikseli.ts`) zastepuje wzor z trojkatow: 11 wierszy kwadratow po ok. 14 px (pol modulu), tyle kolumn, ile miesci sie rowno w szerokosci tresci. Na pustej tablicy (jasnoszare pola) odtwarzaja sie krotkie sceny: strzalka, ladowanie, ptaszek, fala, okno przegladarki, kursor z klikiem, deszcz. Kazda scena ma JEDEN kolor z palety marki (niebieski, czarny, karmazynowy, bialy), kolory sie nie mieszaja. Nowa scena = jeden wpis w `SCENY_TABLICY` (czysta funkcja czasu zwracajaca zapalone pola). Animacja staje poza ekranem i przy ustawieniu "ogranicz ruch". Stary wzor `NachodzaceKsztalty` zostaje w kodzie, ale nie jest uzywany w Pakietach.

## Blok pakietow na /pricing/website: pasy, kod rabatowy, tablica (Etap 134)

- Tablica pikseli (TablicaPikseli, scenyPikseli.ts): kwadraty bez odstepow i bez ramek, biale pola tla, animacje w jasnej szarosci (zinc-100, jak tlo sekcji Sygnaly wyzej). Dziala jedna scena "droga":
  na srodku gra animacja etapu wspolpracy (formularz, zegar 48, szkic strony, tresci, SEO, start), po niej od lewej do prawej grube strzalki "laduja" tablice jak pasek postepu i wymiataja ja, potem gra kolejny etap. Etapy graja po kolei, nigdy razem.
  Stare sceny (WSZYSTKIE_SCENY_TABLICY) zostaja w kodzie do pozniejszego uzycia. Wzor NachodzaceKsztalty nie jest uzywany.
- Karty pakietow: przyciski "Poproś o wycenę" sa karmazynowe (marka-pomarancz); karta "Strona firmowa" ma odznake "Polecany" (ID_POLECANEGO_PAKIETU, bo highlighted maja wszystkie pakiety w danych).
- Uklad bloku: lista pakietow to siatka 4 kolumn. Trzy karty, pas "Chcesz juz wiedziec, ile bedzie kosztowac Twoja strona?" (PasDoKalkulatora) i pas kodu rabatowego (PasKoduRabatowego) zajmuja trzy lewe kolumny,
  a czwarta kolumna "W kazdym pakiecie" biegnie obok na cala wysokosc (lg:row-span-3). Pasy sa elementami listy (li).
- Kod rabatowy NOWYROK5 (5%, dawniej WHITE5; hasło: nowy rok, nowa strona): wpisywany w wiadomosci z zapytaniem; odliczanie (useOdliczanie) do 31.12.2026 23:59 (czas polski), po tej chwili pas znika. Uwaga: gdzie indziej (DesktopUslugiSection) jest kod WHITESLOPE7 (-7%) - do ujednolicenia.
- Kalkulator zostal usuniety z /pricing/website (i ze spisu tresci). Jest w cenniku stron: /pricing/kategoria/strony#kalkulator; przycisk w pasie prowadzi tam i pokazuje sie tylko gdy KALKULATOR_WIDOCZNY.
- Tabela porownania: jasne tlo, rowne kolumny pakietow (table-fixed), domyslnie zwinieta do 476 px z bialym rozmyciem i przyciskiem "Rozwin" (ZnakPodwojnejStrzalki); przycisk nie czernieje przy najechaniu.
- Ostra strzalka w prawo do gory: ZnakStrzalkiWPrawoGore (proste konce, ostre rogi).

### Proces wspolpracy na /pricing/website (ProcesStron)
- Sekcja ciemna jak pierwsze sekcje pod hero: czern + `SzkloRyflowane` (dol="brak"), naglowek `NaglowekRozdzielony ciemny`, wlasny rysunek tla `RysunekDrogi` (kreta droga z 6 przystankami; nie uzywac go w innych sekcjach). Bez filmu (film jest o skutecznych stronach, nie o procesie) i bez przycisku/faktury w naglowku.
- Siatka 3 x 2 bialych kart bez odstepow (gap-px, linie biale 20%). Karta: u gory pole 224 px na ilustracje etapu (`IlustracjaEtapu`, pliki `IlustracjeEtapow.tsx`, jedna funkcja na etap, pole 400 x 240, bez tekstu w grafice), pod nim tytul i opis. Numer to czarny okragly badge z bialym numerem 1-6 (bez zera) w lewym gornym rogu. Etapy bez ilustracji pokazuja puste tlo pola. Karta 6 jest niebieska, z awatarami (`StosAwatarow`, dane z `wspolne/dane/zespol.ts`).
- Ilustracje akceptuje sie po jednej: gotowe etap 1 (formularz) i etap 2 (arkusz wyceny i zegar).
- Przy pracy nad ukladem sekcji najpierw sprawdza sie telefon, potem komputer.
- Dawny `ProcesWspolpracy` (domyslny uklad) nie jest juz uzywany na tej stronie.

## Sekcje pod pakietami na /pricing/website

- Kolejnosc: PakietyStron -> WatpliwosciStron -> ProcesStron -> DlaczegoTeraz -> DlaczegoMy. Dawna tabela porownawcza (TabelaPakietow) nie jest juz uzywana.
- WatpliwosciStron: uklad rozmowy (wysrodkowany naglowek, panel z trzema wymianami). Pytanie to czarny dymek po prawej, odpowiedzi to jasne dymki po lewej, jedna mysl na dymek. Tresci w JSON (watpliwosci.rozmowy). Nie kopiujemy ukladu zewnetrznych wzorcow (tytul po lewej z linia, trzy kafelki z ikona i cudzyslowem), bo grozi to zarzutem plagiatu.
- DlaczegoTeraz: wlasny interaktywny kalendarz 2027 (wybor startu: styczen/kwiecien/lipiec, miesiace zapalaja sie po kolei). Liczby wynikaja tylko z liczenia miesiecy.
- ZespolPodProcesem: trzy portrety (ZESPOL, pole portret) i tekst po prawej w siatce 4 kolumn; rola Bartka: Backend Developer.
- Zasada: wzorce z innych stron to inspiracja do tematu i tresci, nigdy kopia ukladu 1 do 1.
- Przycisk wysylania w QuickLeadForm jest zawsze karminowy (marka-pomarancz) w wersji jasnej i ciemnej.
