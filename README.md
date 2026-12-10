# WorkCostCalculator

Prosty kalkulator kosztów pracy freelancera: podajesz liczbę godzin i dwie stawki, a aplikacja pokazuje cenę brutto. Wszystko działa w przeglądarce, bez serwera i bez wysyłania danych.

**Zobacz na żywo:** [wklej tu link z GitHub Pages po publikacji]

## Co potrafi

- Liczy cenę standardową i ekspresową brutto.
- W obliczeniach wylicza też netto i VAT 23%; sprawdzają to testy.
- Sprawdza dane i pokazuje zrozumiały komunikat po polsku, np. „Liczba godzin musi być większa od 0.” lub informację o zbyt dużej wartości (limit 1 000 000).
- Działa na telefonie (od 375 px) i z klawiatury (Tab, Enter).
- Nie potrzebuje instalacji, internetu ani żadnych bibliotek.

## Jak działa sprytna reguła

Najpierw liczymy netto: **liczba godzin × stawka za godzinę**. Potem dodajemy **VAT 23%**, czyli brutto = netto × 1,23. Wyniki zaokrąglamy do dwóch miejsc po przecinku.

Przykład: 8 godzin × 100 zł/h = **800 zł netto**. VAT to 184 zł, więc cena brutto wynosi **984 zł**. Dla stawki ekspresowej 150 zł/h wynik brutto to **1476 zł**.

Godziny i stawki muszą być większe od 0 i nie większe niż 1 000 000. Limit chroni przed absurdalnie dużymi liczbami i wynikiem `NaN` lub `∞`. Aplikacja pokazuje cenę brutto; netto i VAT są liczone w `logika.js` i sprawdzane testami.

## Jak uruchomić u siebie

1. Pobierz repozytorium: zielony przycisk **Code → Download ZIP**. Rozpakuj go.
2. Otwórz plik `index.html` w przeglądarce. Nie trzeba nic instalować.
3. Testy: zainstaluj Node.js 24, w folderze projektu wpisz `npm test`.

Projekt jest statyczny, więc działa też na GitHub Pages. Wystarczy opublikować katalog główny repozytorium.

## Testy

Testy sprawdzają ręczne przykłady z `PROJEKT.md`:

- 8 godzin × 100 zł/h = 984 zł brutto,
- 8 godzin × 150 zł/h = 1476 zł brutto,
- 5 minut = 10,25 zł standardowo i 15,38 zł ekspresowo brutto,
- podział na netto i VAT,
- czytelny błąd przy zerowej liczbie godzin,
- czytelny błąd przy zbyt dużej liczbie godzin lub stawce (limit 1 000 000),
- poprawny wynik dla 5 minut zapisanych jako ułamek dziesiętny.

Uruchomienie:

```bash
npm test
```

## Jak pracowałem/am z AI

- Narzędzie: OpenCode i model AI do programowania (wpisz dokładną nazwę).
- Jedna propozycja AI, którą poprawiłem/am albo odrzuciłem/am, i dlaczego: (wpisz).
- Czego się nauczyłem/am: (wpisz).

## Co dalej

- Dodać eksport wyceny do PDF.
- Dodać wybór waluty i własny podatek VAT.
- Dopisać testy interfejsu w przeglądarce.

---

Autor: … · Projekt końcowy kursu „Praktyczne AI w IT”, 2026
