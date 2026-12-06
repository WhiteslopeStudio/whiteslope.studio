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
- Nagłówki: klasa hero-mobile-h1 (lżejsza grubość). Font naglowka: Inter Display.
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

## Czcionki
- Naglowki h1-h6 i klasa .font-heading: Inter Display (src/wspolne/style/czcionki.ts), odstep liter -0.03em.
- Caly pozostaly tekst: zwykly Inter.
- Duzy tekst, ktory jest naglowkiem, zapisuje sie jako h1-h6, wtedy czcionka ustawia sie sama. Nie ustawia sie jej recznie w komponentach.
- Globalnie wczytane sa grubosci 500, 600 i 700. Inna grubosc wymaga dodania pliku w czcionki.ts.
