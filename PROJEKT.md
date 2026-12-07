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
| Liczba godzin pracy | Większa od 0, np. 8 |
| Stawka za godzinę w trybie standardowym | PLN/h, większa od 0, np. 100 PLN/h |
| Stawka za godzinę w trybie ekspresowym | PLN/h, większa od 0, np. 150 PLN/h |

| Użytkownik widzi jako wynik | Przykład |
|---|---|
| Cena standardowa brutto | Stawka standardowa x godziny + 23% VAT |
| Cena ekspresowa brutto | Stawka ekspresowa x godziny + 23% VAT |

## 4. Sprytna reguła
Aplikacja przyspiesza obliczenie ceny dla klienta.

1. Cena standardowa netto = stawka standardowa × liczba godzin.
2. Cena ekspresowa netto = stawka ekspresowa × liczba godzin.
3. VAT wynosi 23% i jest dodawany do każdej ceny.
4. Cena standardowa brutto = cena standardowa netto × 1,23.
5. Cena ekspresowa brutto = cena ekspresowa netto × 1,23.
6. Wyniki zaokrąglamy do 2 miejsc po przecinku.
7. Wszystkie pola muszą być liczbami większymi od 0. Puste, tekstowe, zerowe i ujemne dane są niepoprawne.
8. Przy błędnych danych aplikacja pokazuje zrozumiały komunikat po polsku i nie pokazuje wyniku `NaN`.

## 5. Przykłady policzone ręcznie (przed kodem!)

| Przykład | Dane | Mój rachunek | Oczekiwany wynik |
|---|---|---|---|
| A (typowy) | 100 PLN/h, 8 godzin | 100 PLN/h × 8 h × 1,23 | 984 PLN brutto |
| B (inny niż A) | 150 PLN/h, 8 godzin | 150 PLN/h × 8 h × 1,23 | 1476 PLN brutto |
| Próg graniczny | 5 minut = 0,08333333333333333 h; stawki 100 PLN/h i 150 PLN/h | stawka × 5/60 × 1,23 | standardowo 10,25 PLN brutto; ekspresowo 15,38 PLN brutto |
| Błędne dane | Liczba godzin = 0 | — | komunikat: „Liczba godzin musi być większa od 0.” |

## 6. Wersja 1: działa na koniec spotkania 15
- [ ]

## 7. Wersja 2: jeśli starczy czasu na spotkaniu 16
- [ ]

## 8. Czego świadomie NIE robię (na razie)
-

## 9. Dziennik pracy z AI
Zapisuj krótko, zwłaszcza gdy coś poprawiasz lub odrzucasz. Na pokazie opowiesz o jednej decyzji.

| Kiedy | Co zleciłem/am | Co zrobiłem/am z odpowiedzią i dlaczego |
|---|---|---|
| | | |

## 10. Następny krok
Na następnym spotkaniu zacznę od:
