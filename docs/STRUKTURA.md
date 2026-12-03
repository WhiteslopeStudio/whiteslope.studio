# Struktura (podział na domeny)

    src/app/                trasy Next.js, tylko składają sekcje
    src/domeny/<domena>/    jedna dziedzina: komponenty, logika, treści
        tresci/pl.json
        tresci/en.json
        tresci.ts
        Sekcja<Nazwa>.tsx
        Sekcja<Nazwa>Mobile.tsx
    src/wspolne/ui/         gotowe komponenty bez wiedzy o domenach
    src/wspolne/i18n/       języki, treści, przełącznik
    src/wspolne/style/      kolory marki
    src/components/         stary układ, opróżniany etapami

## Przenoszenie sekcji
1. Napisy trafiają do pl.json, tłumaczenie do en.json.
2. Komponent trafia do domeny; wersja mobilna w osobnym pliku, wspólna logika w hooku.
3. W starym pliku zostaje jedna linia reeksportu.
4. Własne przyciski zastępuje Przycisk.
5. Odhaczenie w docs/PLAN_REFAKTORU.md.

## Nazwy
Po polsku, bezosobowo (np. budowanie_adresu). Wyjątek: hooki Reacta zaczynają się od "use".
