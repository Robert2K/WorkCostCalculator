# Karta projektu: WorkCostCalculator

## 1. Moja aplikacja w jednym zdaniu
Moja aplikacja pomaga **Ja wyliczam stawki, godzin pracy, zadania pomysłu klienta oraz prac planowanych oraz nie planowanych** **Wyliczyć koszty tworzenia aplikacji tzn gotowego projektu dla klienta**, żeby **nie musieć kalkulowac w ciemno**.

- Nazwa aplikacji: WorkCostCalculator
- Pomysł z banku pomysłów czy własny: z banku

## 2. Kto i kiedy jej używa?
Aplikacja dla użytku jako Freelancer

## 3. Co użytkownik wpisuje, a co widzi?

| Użytkownik wpisuje lub wybiera | Jednostka albo przykład |
|---|---|
| Liczba godzin pracy | Większa od 0 i nie większa niż 1 000 000, np. 8 |
| Stawka za godzinę w trybie standardowym | PLN/h, większa od 0 i nie większa niż 1 000 000, np. 100 PLN/h |
| Stawka za godzinę w trybie ekspresowym | PLN/h, większa od 0 i nie większa niż 1 000 000, np. 150 PLN/h |
| Stawka VAT / TAX | Procent od 0% do 100%, domyślnie 23% |

| Użytkownik widzi jako wynik | Przykład |
|---|---|
| Cena standardowa netto | Stawka standardowa × godziny, np. 800 zł |
| VAT standardowy | Wybrany procent ceny standardowej netto, np. 184 zł przy 23% |
| Cena standardowa brutto | Cena standardowa netto + VAT według wybranej stawki, np. 984 zł przy 23% |
| Cena ekspresowa netto | Stawka ekspresowa × godziny, np. 1200 zł |
| VAT ekspresowy | Wybrany procent ceny ekspresowej netto, np. 276 zł przy 23% |
| Cena ekspresowa brutto | Cena ekspresowa netto + VAT według wybranej stawki, np. 1476 zł przy 23% |

## 4. Sprytna reguła
Aplikacja przyspiesza obliczenie ceny dla klienta.

1. Cena standardowa netto = stawka standardowa × liczba godzin.
2. Cena ekspresowa netto = stawka ekspresowa × liczba godzin.
3. Stawka VAT / TAX jest wybierana w polu od 0% do 100%; domyślnie wynosi 23%.
4. Cena standardowa brutto = cena standardowa netto × (1 + stawka VAT / 100).
5. Cena ekspresowa brutto = cena ekspresowa netto × (1 + stawka VAT / 100).
6. Wyniki zaokrąglamy do 2 miejsc po przecinku.
7. Godziny i stawki muszą być większe od 0 i nie większe niż 1 000 000. VAT musi mieścić się w zakresie 0–100%. Puste, tekstowe i poza zakresem dane są niepoprawne.
8. Przy błędnych danych aplikacja pokazuje zrozumiały komunikat po polsku i nie pokazuje wyniku `NaN` ani `∞`.
9. Limit 1 000 000 chroni przed absurdalnie dużymi liczbami i błędami zaokrągleń.

## 5. Przykłady policzone ręcznie (przed kodem!)

| Przykład | Dane | Mój rachunek | Oczekiwany wynik |
|---|---|---|---|
| A (typowy) | 100 PLN/h, 8 godzin | 100 PLN/h × 8 h × 1,23 | 984 PLN brutto |
| B (inny niż A) | 150 PLN/h, 8 godzin | 150 PLN/h × 8 h × 1,23 | 1476 PLN brutto |
| Próg graniczny | 5 minut = 0,08333333333333333 h; stawki 100 PLN/h i 150 PLN/h | stawka × 5/60 × 1,23 | standardowo 10,25 PLN brutto; ekspresowo 15,38 PLN brutto |
| Błędne dane | Liczba godzin = 0 | — | komunikat: „Liczba godzin musi być większa od 0.” |
| Zbyt duża liczba godzin | Liczba godzin = 1 000 001 | — | komunikat: „Liczba godzin jest za duża. Wpisz wartość do 1 000 000.” |
| Zbyt duża stawka | Stawka standardowa = 1 000 001 | — | komunikat: „Stawka standardowa jest za duża. Wpisz wartość do 1 000 000.” |

## 6. Wersja 1: działa na koniec spotkania 15
- [x] Formularz z liczbą godzin i dwiema stawkami.
- [x] Obliczenia netto, edytowalny VAT / TAX 0–100% (domyślnie 23%) i brutto.
- [x] Czytelne komunikaty błędów po polsku.
- [x] Testy `npm test` dla przykładów z tabeli.
- [x] Układ wygodny na telefonie i obsługa klawiatury.

## 7. Wersja 2: jeśli starczy czasu na spotkaniu 16
- [x] 10 wymiennych skórek w stylu Winampa.
- [x] Tryb ciemny i jasny.
- [x] Efekt przechylania 3D i animacje.
- [x] Zapamiętywanie skórki, motywu i efektu w `localStorage`.
- [x] Walidacja pól na żywo; wyniki wyświetlane po kliknięciu „POLICZ”.

## 8. Czego świadomie NIE robię (na razie)
- Nie dodaję backendu, logowania ani bazy danych — aplikacja ma działać jako statyczna strona.
- Nie wystawiam faktur ani nie wysyłam danych na serwer.
- Nie używam frameworków ani bibliotek, żeby projekt pozostał prosty do nauki.

## 9. Dziennik pracy z AI
Zapisuj krótko, zwłaszcza gdy coś poprawiasz lub odrzucasz. Na pokazie opowiesz o jednej decyzji.

| Kiedy | Co zleciłem/am | Co zrobiłem/am z odpowiedzią i dlaczego |
|---|---|---|
| | | |

## 10. Następny krok
Na następnym spotkaniu zacznę od:
