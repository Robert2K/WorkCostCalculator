// logika.js = „MÓZG” aplikacji: same obliczenia i reguły.
// Nie ma tu pól ani przycisków, więc te funkcje sprawdzisz testem (npm test) bez klikania.

function obliczKoszty(godziny, stawkaStandardowa, stawkaEkspresowa) {
  if (!Number.isFinite(godziny) || godziny <= 0) {
    throw new Error('Liczba godzin musi być większa od 0.');
  }
  if (!Number.isFinite(stawkaStandardowa) || stawkaStandardowa <= 0) {
    throw new Error('Stawka standardowa musi być większa od 0.');
  }
  if (!Number.isFinite(stawkaEkspresowa) || stawkaEkspresowa <= 0) {
    throw new Error('Stawka ekspresowa musi być większa od 0.');
  }

  function zaokraglijDoGroszy(cena) {
    return Math.round((cena + Number.EPSILON) * 100) / 100;
  }

  return {
    cenaStandardowaBrutto: zaokraglijDoGroszy(godziny * stawkaStandardowa * 1.23),
    cenaEkspresowaBrutto: zaokraglijDoGroszy(godziny * stawkaEkspresowa * 1.23)
  };
}

// Dzięki tej linijce testy w Node.js mogą użyć funkcji. Przeglądarka ją pomija.
if (typeof module !== 'undefined') module.exports = { obliczKoszty };
