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

test('Przykład A pokazuje też netto i VAT standardowo', () => {
  const wynik = obliczKoszty(8, 100, 150);
  assert.equal(wynik.cenaStandardowaNetto, 800);
  assert.equal(wynik.vatStandardowy, 184);
  assert.equal(wynik.cenaStandardowaNetto + wynik.vatStandardowy, wynik.cenaStandardowaBrutto);
});

test('Przykład B pokazuje też netto i VAT ekspresowo', () => {
  const wynik = obliczKoszty(8, 100, 150);
  assert.equal(wynik.cenaEkspresowaNetto, 1200);
  assert.equal(wynik.vatEkspresowy, 276);
  assert.equal(wynik.cenaEkspresowaNetto + wynik.vatEkspresowy, wynik.cenaEkspresowaBrutto);
});

test('0% VAT dla przykładu A i B daje cenę brutto równą cenie netto', () => {
  const wynik = obliczKoszty(8, 100, 150, 0);
  assert.equal(wynik.cenaStandardowaNetto, 800);
  assert.equal(wynik.cenaStandardowaBrutto, 800);
  assert.equal(wynik.vatStandardowy, 0);
  assert.equal(wynik.cenaEkspresowaNetto, 1200);
  assert.equal(wynik.cenaEkspresowaBrutto, 1200);
  assert.equal(wynik.vatEkspresowy, 0);
});

test('stawka VAT może wynosić 100%, ale nie może wyjść poza zakres 0–100%', () => {
  assert.doesNotThrow(() => obliczKoszty(8, 100, 150, 100));
  assert.throws(() => obliczKoszty(8, 100, 150, -0.01), /Stawka VAT nie może być mniejsza od 0%/);
  assert.throws(() => obliczKoszty(8, 100, 150, 100.01), /Stawka VAT nie może być większa niż 100%/);
});

test('0 godzin daje czytelny komunikat zamiast wyniku', () => {
  assert.throws(
    () => obliczKoszty(0, 100, 150),
    /Liczba godzin musi być większa od 0/
  );
});

test('zbyt duża liczba godzin daje czytelny komunikat', () => {
  assert.throws(
    () => obliczKoszty(1000001, 100, 150),
    /Liczba godzin jest za duża/
  );
});

test('zbyt duża stawka daje czytelny komunikat', () => {
  assert.throws(
    () => obliczKoszty(8, 1000001, 150),
    /Stawka standardowa jest za duża/
  );
  assert.throws(
    () => obliczKoszty(8, 100, 1000001),
    /Stawka ekspresowa jest za duża/
  );
});

test('5 minut pracy daje 10,25 PLN standardowo i 15,38 PLN ekspresowo brutto', () => {
  const wynik = obliczKoszty(5 / 60, 100, 150);
  assert.equal(wynik.cenaStandardowaBrutto, 10.25);
  assert.equal(wynik.cenaEkspresowaBrutto, 15.38);
});

test('5 minut zapisane jako ułamek dziesiętny też daje 15,38 PLN brutto', () => {
  const wynik = obliczKoszty(0.0833333333333333, 100, 150);
  assert.equal(wynik.cenaStandardowaBrutto, 10.25);
  assert.equal(wynik.cenaEkspresowaBrutto, 15.38);
  // Sumę zaokrąglamy tak samo jak aplikacja, bo w JavaScript 12,5 + 2,88 daje 15,379999...
  const sumaStandardowa = Math.round((wynik.cenaStandardowaNetto + wynik.vatStandardowy) * 100) / 100;
  const sumaEkspresowa = Math.round((wynik.cenaEkspresowaNetto + wynik.vatEkspresowy) * 100) / 100;
  assert.equal(sumaStandardowa, wynik.cenaStandardowaBrutto);
  assert.equal(sumaEkspresowa, wynik.cenaEkspresowaBrutto);
});

test('5 minut pracy: netto i VAT też są zaokrąglone do groszy', () => {
  const wynik = obliczKoszty(5 / 60, 100, 150);
  assert.equal(wynik.cenaStandardowaNetto, 8.33);
  assert.equal(wynik.vatStandardowy, 1.92);
  assert.equal(wynik.cenaEkspresowaNetto, 12.5);
  assert.equal(wynik.vatEkspresowy, 2.88);
});
