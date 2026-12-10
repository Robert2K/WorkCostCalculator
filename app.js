// app.js — łączy skórki, motyw, VAT i obliczenia z logika.js.
const SKINS = [
  { id: 'orbital', category: 'movie-game', file: 'skins/movie and game/skin-01-orbital-ring.png', name: 'Orbital Ring', style: 'SciFi', depth: '3D', index: '01', alt: 'Podgląd skórki Orbital Ring: kosmiczny motyw kalkulatora' },
<<<<<<< HEAD
  { id: 'ai-in-it', category: 'standard-skin', file: 'skins/standard skins/skin-01-ai-in-it.png', name: 'AI/in/IT', style: 'AI-in-IT', depth: 'Standard', index: '01', alt: 'Podgląd standardowej skórki AI/in/IT' },
=======
>>>>>>> e9b14671729fadf38be1f67adf4a36841dc7aa99
  { id: 'cybermind', category: 'movie-game', file: 'skins/movie and game/skin-02-cyber-mind.png', name: 'Cyber Mind', style: 'Męska głowa', depth: '3D', index: '02', alt: 'Podgląd skórki Cyber Mind: złoto-niebieski motyw' },
  { id: 'selene', category: 'movie-game', file: 'skins/movie and game/skin-03-bio-selene.png', name: 'Bio Selene', style: 'Żeńska głowa', depth: '2.5D', index: '03', alt: 'Podgląd skórki Bio Selene: zielony motyw' },
  { id: 'egypt', category: 'movie-game', file: 'skins/movie and game/skin-04-egypt-horus-cleopatra.png', name: 'Egypt', style: 'Horus i Kleopatra', depth: '2.5D', index: '04', alt: 'Podgląd skórki Egypt: motyw starożytnego Egiptu' },
  { id: 'gladiator', category: 'movie-game', file: 'skins/movie and game/skin-05-gladiator-arena.png', name: 'Gladiator Arena', style: 'Arena i smok', depth: '3D', index: '05', alt: 'Podgląd skórki Gladiator Arena: wojownik i smok' },
  { id: 'cyberpunk', category: 'movie-game', file: 'skins/movie and game/skin-06-cyberworld-arc-moto.png', name: 'Cyberworld', style: 'Futur Moto', depth: '3D', index: '06', alt: 'Podgląd skórki Cyberworld: para na tle neonowego miasta' },
  { id: 'cabriolet', category: 'movie-game', file: 'skins/movie and game/skin-07-cabriolet-summer-drive.png', name: 'Cabriolet', style: 'Summer Drive', depth: '2.5D', index: '07', alt: 'Podgląd skórki Cabriolet: letnia przejażdżka o zachodzie słońca' },
  { id: 'fellowship', category: 'movie-game', file: 'skins/movie and game/skin-08-fantasy-adventure.png', name: 'Fantasy Adventure', style: 'Drużyna fantasy', depth: '2D', index: '08', alt: 'Podgląd skórki Fantasy Adventure: drużyna fantasy w górskiej krainie' },
  { id: 'neuschwanstein', category: 'movie-game', file: 'skins/movie and game/skin-09-castle-neuschwanstein.png', name: 'Castle Neuschwanstein', style: 'Alpy', depth: '2.5D', index: '09', alt: 'Podgląd skórki Castle Neuschwanstein: zamek w Alpach' },
  { id: 'ksiaz', category: 'movie-game', file: 'skins/movie and game/skin-10-castle-ksiaz.png', name: 'Castle Książ (Fürstenstein)', style: 'Fürstenstein', depth: '3D', index: '10', alt: 'Podgląd skórki Castle Książ: zamek o zachodzie słońca' },
  { id: 'cheops', category: 'world-wonders', file: 'skins/world wonders/skin-01-pyramid-of-cheops-giza.webp', name: 'Pyramid of Cheops', style: 'Giza', depth: 'World Wonder', index: '01', alt: 'Podgląd skórki Pyramid of Cheops w Gizie' },
  { id: 'lighthouse-alexandria', category: 'world-wonders', file: 'skins/world wonders/skin-02-lighthouse-of-alexandria-pharos.webp', name: 'Lighthouse of Alexandria', style: 'Pharos', depth: 'World Wonder', index: '02', alt: 'Podgląd skórki Lighthouse of Alexandria w Faros' },
  { id: 'hanging-gardens', category: 'world-wonders', file: 'skins/world wonders/skin-03-hanging-gardens-babylon.webp', name: 'Hanging Gardens', style: 'Babylon', depth: 'World Wonder', index: '03', alt: 'Podgląd skórki Hanging Gardens w Babilonie' },
  { id: 'chichen-itza', category: 'world-wonders', file: 'skins/world wonders/skin-04-chichen-itza-mexico.webp', name: 'Chichén Itzá', style: 'Mexico', depth: 'World Wonder', index: '04', alt: 'Podgląd skórki Chichén Itzá w Meksyku' },
  { id: 'artemis', category: 'world-wonders', file: 'skins/world wonders/skin-05-temple-of-artemis-ephesus.webp', name: 'Temple of Artemis', style: 'Ephesus', depth: 'World Wonder', index: '05', alt: 'Podgląd skórki Temple of Artemis w Efezie' },
  { id: 'redeemer', category: 'world-wonders', file: 'skins/world wonders/skin-06-christ-the-redeemer-rio.webp', name: 'Christ the Redeemer', style: 'Rio de Janeiro', depth: 'World Wonder', index: '06', alt: 'Podgląd skórki Christ the Redeemer w Rio' },
  { id: 'zeus', category: 'world-wonders', file: 'skins/world wonders/skin-07-statue-of-zeus-olympia.webp', name: 'Statue of Zeus', style: 'Olympia', depth: 'World Wonder', index: '07', alt: 'Podgląd skórki Statue of Zeus w Olimpii' },
  { id: 'colosseum', category: 'world-wonders', file: 'skins/world wonders/skin-08-colosseum-rome.webp', name: 'Colosseum', style: 'Rome', depth: 'World Wonder', index: '08', alt: 'Podgląd skórki Colosseum w Rzymie' },
  { id: 'rhodes', category: 'world-wonders', file: 'skins/world wonders/skin-09-colossus-of-rhodes.webp', name: 'Colossus of Rhodes', style: 'Rhodes', depth: 'World Wonder', index: '09', alt: 'Podgląd skórki Colossus of Rhodes' },
  { id: 'petra', category: 'world-wonders', file: 'skins/world wonders/skin-10-petra-jordan.webp', name: 'Petra', style: 'Jordan', depth: 'World Wonder', index: '10', alt: 'Podgląd skórki Petra w Jordanii' }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

const body = document.body;
const skinGrid = $('#skin-grid');
const skinName = $('#skin-current-name');
const skinDepth = $('#skin-current-depth');
const mainArt = $('#main-art-img');
const artChip = $('#art-chip');
const tbSkin = $('#tb-skin');
const mainMetaText = $('#main-meta-text');
const drawer = $('#skin-drawer');
const drawerToggle = $('#drawer-toggle');
const drawerClose = $('#drawer-close');
const prevSkin = $('#prev-skin');
const nextSkin = $('#next-skin');
const randomSkin = $('#random-skin');
const categoryButtons = $$('.skin-category');
const themeToggle = $('#theme-toggle');
const themeIcon = $('#theme-icon');
const themeLabel = $('#theme-label');
const fxToggle = $('#fx-toggle');

const STORAGE = { skin: 'wcc-skin', theme: 'wcc-theme', fx: 'wcc-fx' };
let activeCategory = 'all';

function categorySkins() {
  return activeCategory === 'all' ? SKINS : SKINS.filter((skin) => skin.category === activeCategory);
}

function storageGet(key) {
  try { return localStorage.getItem(key); } catch (error) { return null; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, value); } catch (error) { /* tryb prywatny — aplikacja działa dalej */ }
}
function findSkin(id) {
  return SKINS.find((skin) => skin.id === id) || SKINS[0];
}
function setDrawer(open) {
  drawer.hidden = !open;
  drawerToggle.setAttribute('aria-expanded', String(open));
  if (open) {
    const active = skinGrid.querySelector('.skin-card.is-active') || skinGrid.querySelector('.skin-card');
    if (active) active.focus();
  } else {
    drawerToggle.focus();
  }
}
function applySkin(id, options = {}) {
  const skin = findSkin(id);
  body.dataset.skin = skin.id;
  body.dataset.category = skin.category;
  skinName.textContent = skin.name;
  skinDepth.textContent = skin.depth;
  tbSkin.textContent = skin.name.toUpperCase();
  mainMetaText.textContent = 'SKIN ' + skin.index + ' · ' + skin.style.toUpperCase() + ' · ' + skin.depth;
  const visibleCount = categorySkins().length;
  artChip.textContent = skin.index + ' / ' + visibleCount;
  mainArt.src = skin.file;
  mainArt.alt = skin.alt;
  document.title = 'WorkCostCalculator — ' + skin.name;
  $$('.skin-card').forEach((card) => {
    const active = card.dataset.skin === skin.id;
    card.classList.toggle('is-active', active);
    card.setAttribute('aria-pressed', String(active));
  });
  if (options.persist !== false) storageSet(STORAGE.skin, skin.id);
  if (options.animate !== false) {
    body.classList.remove('skin-swap');
    void body.offsetWidth;
    body.classList.add('skin-swap');
    window.setTimeout(() => body.classList.remove('skin-swap'), 520);
  }
}
function applyTheme(theme, options = {}) {
  const next = theme === 'light' ? 'light' : 'dark';
  body.dataset.theme = next;
  const light = next === 'light';
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', light ? 'LIGHT — przełącz na tryb ciemny' : 'DARK — przełącz na tryb jasny');
  themeIcon.textContent = light ? '☀' : '☾';
  themeLabel.textContent = light ? 'LIGHT' : 'DARK';
  if (options.persist !== false) storageSet(STORAGE.theme, next);
}
function applyFx(fx, options = {}) {
  const on = fx !== 'off';
  body.dataset.fx = on ? 'on' : 'off';
  fxToggle.setAttribute('aria-pressed', String(on));
  fxToggle.setAttribute('aria-label', on ? '3D FX włączone — wyłącz efekt przechylania' : '3D FX wyłączone — włącz efekt przechylania');
  if (options.persist !== false) storageSet(STORAGE.fx, on ? 'on' : 'off');
}
function createSkinCards() {
  SKINS.forEach((skin) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'skin-card';
    card.dataset.skin = skin.id;
    card.dataset.category = skin.category;
    card.setAttribute('aria-pressed', 'false');

    const thumb = document.createElement('span');
    thumb.className = 'skin-thumb';
    const img = document.createElement('img');
    img.src = skin.file;
    img.alt = '';
    img.width = 680;
    img.height = 160;
    img.loading = 'lazy';
    const index = document.createElement('span');
    index.className = 'thumb-index';
    index.textContent = skin.index;
    thumb.append(img, index);

    const copy = document.createElement('span');
    copy.className = 'skin-card-copy';
    const indexText = document.createElement('span');
    indexText.className = 'skin-card-index';
    indexText.textContent = skin.index;
    const name = document.createElement('span');
    name.className = 'skin-card-name';
    name.textContent = skin.name;
    const sub = document.createElement('span');
    sub.className = 'skin-card-sub';
    sub.textContent = skin.style + ' · ' + skin.depth;
    copy.append(indexText, name, sub);

    card.append(thumb, copy);
    card.addEventListener('click', () => {
      applySkin(skin.id);
      if (window.matchMedia('(max-width: 720px)').matches) setDrawer(false);
    });
    skinGrid.append(card);
  });
}
function stepSkin(direction) {
  const current = body.dataset.skin;
  const options = categorySkins();
  const index = options.findIndex((skin) => skin.id === current);
  const next = (index + direction + options.length) % options.length;
  applySkin(options[next].id);
}
function randomizeSkin() {
  const current = body.dataset.skin;
<<<<<<< HEAD
  const availableSkins = categorySkins();
  const options = availableSkins.filter((skin) => skin.id !== current);
  const candidates = options.length ? options : availableSkins;
  applySkin(candidates[Math.floor(Math.random() * candidates.length)].id);
}
function setSkinCategory(category) {
  activeCategory = ['movie-game', 'world-wonders', 'standard-skin'].includes(category) ? category : 'all';
=======
  const options = categorySkins().filter((skin) => skin.id !== current);
  applySkin(options[Math.floor(Math.random() * options.length)].id);
}
function setSkinCategory(category) {
  activeCategory = category === 'movie-game' || category === 'world-wonders' ? category : 'all';
>>>>>>> e9b14671729fadf38be1f67adf4a36841dc7aa99
  $$('.skin-card').forEach((card) => {
    card.hidden = activeCategory !== 'all' && card.dataset.category !== activeCategory;
  });
  categoryButtons.forEach((button) => {
    const active = button.dataset.category === activeCategory;
    button.setAttribute('aria-pressed', String(active));
  });
  const eyebrow = $('.skin-categories') ? $('#drawer-eyebrow') : null;
<<<<<<< HEAD
  if (eyebrow) {
    const categoryNames = {
      all: 'SKIN LOADER',
      'movie-game': 'MOVIE AND GAME',
      'world-wonders': 'WORLD WONDERS',
      'standard-skin': 'STANDARD SKINS'
    };
    const count = categorySkins().length;
    eyebrow.textContent = categoryNames[activeCategory] + ' · ' + count + ' / ' + count;
  }
=======
  if (eyebrow) eyebrow.textContent = activeCategory === 'world-wonders'
    ? 'WORLD WONDERS · 10 / 10'
    : activeCategory === 'movie-game'
      ? 'MOVIE AND GAME · 10 / 10'
      : 'SKIN LOADER · 20 / 20';
>>>>>>> e9b14671729fadf38be1f67adf4a36841dc7aa99
}
function initTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;
  $$('.winamp-window').forEach((windowEl) => {
    windowEl.addEventListener('pointermove', (event) => {
      if (body.dataset.fx !== 'on') return;
      const rect = windowEl.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      windowEl.style.setProperty('--tilt-x', (-y * 2.2).toFixed(2) + 'deg');
      windowEl.style.setProperty('--tilt-y', (x * 2.2).toFixed(2) + 'deg');
    });
    windowEl.addEventListener('pointerleave', () => {
      windowEl.style.setProperty('--tilt-x', '0deg');
      windowEl.style.setProperty('--tilt-y', '0deg');
    });
  });
}

const form = $('#formularz');
const hoursInput = $('#godziny');
const standardRateInput = $('#stawka-standardowa');
const expressRateInput = $('#stawka-ekspresowa');
const vatInput = $('#stawka-vat');
const calcError = $('#calc-error');
const standardLabel = $('#std-label');
const expressLabel = $('#exp-label');
const standardPrice = $('#std-price');
const expressPrice = $('#exp-price');
const priceResults = $('.price-results');
const standardVat = $('#std-vat');
const expressVat = $('#exp-vat');
const priceNote = $('#price-note');
const priceLive = $('#price-live');

function formatPrice(value) {
  return new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value) + ' PLN';
}

function clearPrices() {
  standardPrice.textContent = '';
  expressPrice.textContent = '';
  standardVat.textContent = '';
  expressVat.textContent = '';
  priceResults.hidden = true;
  priceNote.hidden = true;
}

function updateInputState() {
  const isInRange = (input, min, max) => {
    const value = Number(input.value);
    return input.value !== '' && Number.isFinite(value) && value > min && value <= max;
  };
  const vatValue = Number(vatInput.value);
  $('#row-godziny').classList.toggle('is-invalid', !isInRange(hoursInput, 0, 1000000));
  $('#row-standardowa').classList.toggle('is-invalid', !isInRange(standardRateInput, 0, 1000000));
  $('#row-ekspresowa').classList.toggle('is-invalid', !isInRange(expressRateInput, 0, 1000000));
  $('#vat-control').classList.toggle(
    'is-invalid',
    vatInput.value === '' || !Number.isFinite(vatValue) || vatValue < 0 || vatValue > 100
  );
}

function calculatePrices() {
  updateInputState();

  try {
    if (hoursInput.value === '') throw new Error('Liczba godzin musi być większa od 0.');
    if (standardRateInput.value === '') throw new Error('Stawka standardowa musi być większa od 0.');
    if (expressRateInput.value === '') throw new Error('Stawka ekspresowa musi być większa od 0.');
    if (vatInput.value === '') throw new Error('Stawka VAT musi być liczbą.');
    const result = obliczKoszty(
      Number(hoursInput.value),
      Number(standardRateInput.value),
      Number(expressRateInput.value),
      Number(vatInput.value)
    );
    const mode = $('input[name="tryb-ceny"]:checked').value;
    const gross = mode === 'brutto';
    const standardValue = gross ? result.cenaStandardowaBrutto : result.cenaStandardowaNetto;
    const expressValue = gross ? result.cenaEkspresowaBrutto : result.cenaEkspresowaNetto;

    const vatSuffix = gross ? ' +' + vatInput.value + '% VAT (TAX)' : '';
    standardLabel.textContent = 'Cena standardowa ' + mode + vatSuffix + ':';
    expressLabel.textContent = 'Cena ekspresowa ' + mode + vatSuffix + ':';
    standardPrice.textContent = formatPrice(standardValue);
    expressPrice.textContent = formatPrice(expressValue);
    standardVat.textContent = formatPrice(result.vatStandardowy);
    expressVat.textContent = formatPrice(result.vatEkspresowy);
    priceResults.hidden = false;
    priceNote.hidden = false;
    calcError.hidden = true;
    calcError.textContent = '';
    priceLive.textContent = 'Cena standardowa ' + mode + vatSuffix + ': ' + formatPrice(standardValue)
      + '.\nCena ekspresowa ' + mode + vatSuffix + ': ' + formatPrice(expressValue) + '.';
  } catch (error) {
    if (!(error instanceof Error)) throw error;
    clearPrices();
    calcError.textContent = error.message;
    calcError.hidden = false;
    priceLive.textContent = '';
  }
}

function resetCalculation() {
  clearPrices();
  calcError.textContent = '';
  calcError.hidden = true;
  priceLive.textContent = '';
  updateInputState();
}

createSkinCards();
setSkinCategory('all');
applySkin(storageGet(STORAGE.skin) || body.dataset.skin, { persist: false, animate: false });
applyTheme(storageGet(STORAGE.theme) || body.dataset.theme, { persist: false });
applyFx(storageGet(STORAGE.fx) || body.dataset.fx, { persist: false });
initTilt();

prevSkin.addEventListener('click', () => stepSkin(-1));
nextSkin.addEventListener('click', () => stepSkin(1));
randomSkin.addEventListener('click', randomizeSkin);
categoryButtons.forEach((button) => {
  button.addEventListener('click', () => setSkinCategory(button.dataset.category));
});
drawerToggle.addEventListener('click', () => setDrawer(drawer.hidden));
drawerClose.addEventListener('click', () => setDrawer(false));
themeToggle.addEventListener('click', () => applyTheme(body.dataset.theme === 'dark' ? 'light' : 'dark'));
fxToggle.addEventListener('click', () => applyFx(body.dataset.fx === 'on' ? 'off' : 'on'));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  calculatePrices();
});
form.addEventListener('input', resetCalculation);
$$('input[name="tryb-ceny"]').forEach((input) => input.addEventListener('change', resetCalculation));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !drawer.hidden) setDrawer(false);
});
resetCalculation();
