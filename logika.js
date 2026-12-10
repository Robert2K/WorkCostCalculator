// logika.js = „MÓZG” aplikacji: same obliczenia i reguły.
// Nie ma tu pól ani przycisków, więc te funkcje sprawdzisz testem (npm test) bez klikania.

// Górny limit chroni przed absurdalnie dużymi liczbami i wynikiem NaN/Infinity.
const MAX_WARTOSC = 1000000;

function obliczKoszty(godziny, stawkaStandardowa, stawkaEkspresowa, stawkaVat = 23) {
  if (!Number.isFinite(godziny) || godziny <= 0) {
    throw new Error('Liczba godzin musi być większa od 0.');
  }
  if (!Number.isFinite(stawkaStandardowa) || stawkaStandardowa <= 0) {
    throw new Error('Stawka standardowa musi być większa od 0.');
  }
  if (!Number.isFinite(stawkaEkspresowa) || stawkaEkspresowa <= 0) {
    throw new Error('Stawka ekspresowa musi być większa od 0.');
  }
  if (!Number.isFinite(stawkaVat)) {
    throw new Error('Stawka VAT musi być liczbą.');
  }
  if (stawkaVat < 0) {
    throw new Error('Stawka VAT nie może być mniejsza od 0%.');
  }
  if (stawkaVat > 100) {
    throw new Error('Stawka VAT nie może być większa niż 100%.');
  }
  if (godziny > MAX_WARTOSC) {
    throw new Error('Liczba godzin jest za duża. Wpisz wartość do 1 000 000.');
  }
  if (stawkaStandardowa > MAX_WARTOSC) {
    throw new Error('Stawka standardowa jest za duża. Wpisz wartość do 1 000 000.');
  }
  if (stawkaEkspresowa > MAX_WARTOSC) {
    throw new Error('Stawka ekspresowa jest za duża. Wpisz wartość do 1 000 000.');
  }

  function zaokraglijDoGroszy(cena) {
    // 1e-9 to mała tolerancja na błędy zaokrągleń liczb zmiennoprzecinkowych.
    // Dzięki niej 5 minut (0,083333... h) daje 15,38 zł, a nie 15,37 zł.
    return Math.round((cena + 1e-9) * 100) / 100;
  }

  // Najpierw liczymy dokładne wartości, a dopiero na końcu zaokrąglamy do groszy.
  const nettoStandardowy = zaokraglijDoGroszy(godziny * stawkaStandardowa);
  const nettoEkspresowy = zaokraglijDoGroszy(godziny * stawkaEkspresowa);
  const mnoznikBrutto = 1 + stawkaVat / 100;
  const bruttoStandardowy = zaokraglijDoGroszy(godziny * stawkaStandardowa * mnoznikBrutto);
  const bruttoEkspresowy = zaokraglijDoGroszy(godziny * stawkaEkspresowa * mnoznikBrutto);

  return {
    // Netto i VAT są teraz osobnymi polami, żeby okno „Final Price” mogło pokazać cały rachunek.
    cenaStandardowaNetto: nettoStandardowy,
    cenaEkspresowaNetto: nettoEkspresowy,
    vatStandardowy: zaokraglijDoGroszy(bruttoStandardowy - nettoStandardowy),
    vatEkspresowy: zaokraglijDoGroszy(bruttoEkspresowy - nettoEkspresowy),
    // Te dwie nazwy zostają bez zmian, bo korzysta z nich stary test i przycisk „Policz”.
    cenaStandardowaBrutto: bruttoStandardowy,
    cenaEkspresowaBrutto: bruttoEkspresowy
  };
}

// Dzięki tej linijce testy w Node.js mogą użyć funkcji. Przeglądarka ją pomija.
if (typeof module !== 'undefined') module.exports = { obliczKoszty };
