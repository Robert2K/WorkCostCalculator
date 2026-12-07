// logika.test.js = automatyczna kontrola obliczeń. Uruchom w terminalu: npm test
// Oczekiwane wyniki bierzemy z tabeli przykładów w PROJEKT.md, czyli z rachunku zrobionego ręcznie.

const test = require('node:test');
const assert = require('node:assert/strict');
const { obliczKoszty } = require('./logika.js');

test('Przykład A: 8 godzin po 100 PLN/h to 984 PLN standardowo brutto', () => {
  const wynik = obliczKoszty(8, 100, 150);
  assert.equal(wynik.cenaStandardowaBrutto, 984);
});

test('Przykład B: 8 godzin po 150 PLN/h to 1476 PLN ekspresowo brutto', () => {
  const wynik = obliczKoszty(8, 100, 150);
  assert.equal(wynik.cenaEkspresowaBrutto, 1476);
});

test('0 godzin daje czytelny komunikat zamiast wyniku', () => {
  assert.throws(
    () => obliczKoszty(0, 100, 150),
    /Liczba godzin musi być większa od 0/
  );
});

test('5 minut pracy daje 10,25 PLN standardowo i 15,38 PLN ekspresowo brutto', () => {
  const wynik = obliczKoszty(5 / 60, 100, 150);
  assert.equal(wynik.cenaStandardowaBrutto, 10.25);
  assert.equal(wynik.cenaEkspresowaBrutto, 15.38);
});
