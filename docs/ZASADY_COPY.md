# Styl tekstów: jak podsumowanie roku w stylu Spotify Wrapped

Przejmuje się sposób opowiadania, nie markę: bez nazw, haseł, grafik i kolorów Spotify.

## Język
- Wersja polska jest po polsku, wersja zagraniczna po angielsku. Nie miesza się języków.
- Angielskie nazwy zostają w polskiej wersji tylko wtedy, gdy przyjęły się w Polsce (np. CRM, SEO, UGC, marketing).
- Nazwy własne (marki, programy) zostają bez zmian.

## Zasady
- Mówi się prosto do czytelnika: "Twoja firma", "Ty".
- Jeden ekran, jedna myśl. Nagłówek ma do około 7 słów, pod nim jedno lub dwa zdania.
- Duża liczba gra główną rolę, a pod nią wyjaśnienie zwykłymi słowami (komponent WielkaLiczba).
- Historia po kolei: zaczepka, liczba, co to znaczy dla Ciebie, następny krok.
- Lekko i z humorem, bez żargonu. Dopuszczalne są pytania i krótkie puenty.
- Przejścia budują ciekawość: "A teraz najlepsze."
- Na końcu jedno wezwanie do działania.

## Przykłady
| Zamiast | Pisze się |
|---|---|
| Oferujemy szybką wycenę projektów | 48 godzin. Tyle czekasz na wycenę. |
| Płatność następuje po realizacji | Najpierw gotowa strona. Potem płatność. (tylko strony internetowe) |
| Wystawiamy faktury VAT | Faktura VAT? Jasne. Przez Useme. |

## Granice
- Liczby tylko prawdziwe i potwierdzone. Brak liczby oznacza brak liczby.
- Strony prawne, polityki i regulaminy pisze się zwyczajnie.
- Angielska wersja zachowuje ten sam ton, a nie tłumaczy słowo w słowo.
- Bez emoji w kodzie i w plikach z treściami.

## Uklad opowiesci
- Mala zaczepka, wielki naglowek odslaniany slowo po slowie, duza prawdziwa liczba, jedno zdanie, nastepny krok.
- W jednym bloku sa co najmniej trzy wyraznie rozne wielkosci czcionki.

## SEO
- Marka w opisach: agencja marketingowa i digital, Białystok.
- Glowne frazy: strony i sklepy internetowe, rolki na social media i UGC, automatyzacje AI, aplikacje SaaS.
- Nie obiecuje sie kampanii Meta Ads ani Google Ads, bo ich nie prowadzimy.
- Tytuly i opisy glownych podstron: src/wspolne/seo/metadane.ts. Nowa podstrona dostaje tam swoj wpis.
- Bez gwiazdek, ocen i rankingow w tytulach i opisach.
- Podglad linku kazdej podstrony to public/_resources/og/whiteslope-studio.png (logo). Nie uzywa sie przypadkowych zdjec. Wlasne openGraph buduje sie przez budowanie_udostepniania().
