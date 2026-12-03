import { collections, catalogues } from './products.js';

const images = (name) => `assets/images/${name}`;
const catalogueUrl = (file) => `assets/catalogues/${file}`;
const page = document.body.dataset.page;

const navigation = [
  ['Collections', 'collections.html', 'collections'],
  ['Inspiration', 'inspiration.html', 'inspiration'],
  ['About', 'about.html', 'about'],
  ['Catalogues', 'catalogues.html', 'catalogues']
];

document.querySelector('[data-header]').innerHTML = `
  <header class="site-header"><div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="VIVERE Surface home"><img src="${images('vivere-logo.webp')}" alt="VIVERE Surface"></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span></button>
    <nav class="nav-links" id="primary-navigation" aria-label="Main navigation">
      ${navigation.map(([label, href, id]) => `<a href="${href}"${page === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      <a class="nav-enquire" href="contact.html">Make an enquiry <span aria-hidden="true">↗</span></a>
    </nav>
  </div></header>`;

document.querySelector('[data-footer]').innerHTML = `
  <footer class="site-footer"><div class="wrap footer-main">
    <a class="footer-brand" href="index.html"><img src="${images('vivere-logo.webp')}" alt="VIVERE Surface"></a>
    <p>Crafted for<br>beautiful spaces.</p>
    <div class="footer-nav"><span class="eyebrow light">EXPLORE</span><a href="collections.html">Collections</a><a href="inspiration.html">Inspiration</a><a href="about.html">About</a></div>
    <div class="footer-nav"><span class="eyebrow light">RESOURCES</span><a href="catalogues.html">2026 catalogues</a><a href="contact.html">Product enquiries</a></div>
  </div><div class="wrap footer-bottom"><span>© <span data-year></span> VIVERE Surface</span><span>Colours shown are indicative. Refer to the printed catalogue or physical sample.</span></div></footer>`;
document.querySelector('[data-year]').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  document.querySelector('.nav-links').classList.toggle('is-open', !open);
});

function collectionCard(item, className = '') {
  return `<article class="collection-card ${className}">
    <a class="card-image" href="${catalogueUrl(item.catalogue)}" aria-label="Open the ${item.name} ${item.size} catalogue">
      <img src="${images(item.image)}" alt="${item.alt}" loading="lazy"><span class="image-arrow" aria-hidden="true">↗</span>
    </a>
    <div class="card-info"><div><p class="eyebrow">${item.size}</p><h3>${item.name}</h3></div><p class="card-finish">${item.finish}</p></div>
    <p class="card-description">${item.description}</p>
    <ul class="colour-list" aria-label="${item.name} colour names">${item.colours.map(color => `<li>${item.name} ${color}</li>`).join('')}</ul>
    <a class="underlined-link card-link" href="${catalogueUrl(item.catalogue)}" download>View ${item.name} catalogue <span aria-hidden="true">↓</span></a>
  </article>`;
}

const homeTarget = document.querySelector('[data-home-collections]');
if (homeTarget) homeTarget.innerHTML = collections.slice(0, 4).map((item, index) => collectionCard(item, `home-card home-card-${index + 1}`)).join('');

const grid = document.querySelector('[data-collection-grid]');
if (grid) {
  let activeSize = 'all';
  let query = '';
  const update = () => {
    const shown = collections.filter(item => (activeSize === 'all' || item.size === activeSize)
      && `${item.name} ${item.size} ${item.finish} ${item.colours.join(' ')}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
    grid.innerHTML = shown.map(item => collectionCard(item)).join('');
    document.querySelector('[data-result-count]').textContent = `${shown.length} ${shown.length === 1 ? 'series' : 'series'} shown`;
    document.querySelector('[data-empty-state]').hidden = shown.length !== 0;
  };
  document.querySelectorAll('[data-size-filter]').forEach(button => button.addEventListener('click', () => {
    activeSize = button.dataset.sizeFilter;
    document.querySelectorAll('[data-size-filter]').forEach(chip => {
      const selected = chip === button;
      chip.classList.toggle('is-active', selected);
      chip.setAttribute('aria-pressed', String(selected));
    });
    update();
  }));
  document.querySelector('[data-product-search]').addEventListener('input', event => { query = event.target.value.trim(); update(); });
  update();
}

const catalogueTarget = document.querySelector('[data-catalogue-list]');
if (catalogueTarget) catalogueTarget.innerHTML = catalogues.map((item, i) => `
  <article class="catalogue-row"><span class="catalogue-index">${String(i + 1).padStart(2, '0')}</span>
    <div><span class="eyebrow">${item.label}</span><h2>${item.title}</h2><p>${item.description}</p></div>
    <a class="download-link" href="${catalogueUrl(item.file)}" download aria-label="Download ${item.title}">Download PDF <span aria-hidden="true">↓</span></a>
  </article>`).join('');

const inspirationTarget = document.querySelector('[data-inspiration-grid]');
if (inspirationTarget) {
  const scenes = [
    ['green-bath.webp', 'Color Couture 08 · Green tile, layered texture and warm light', 'A green tiled bathroom setting from Color Couture 08.'],
    ['athangudi-clovers.webp', 'Athangudi · Clovers', 'An Athangudi Clovers tile motif and coordinated room scene from the size catalogue.'],
    ['blue-room.webp', 'Color Couture 09 · Blue on blue', 'Blue wall and patterned tiles in a bright bathroom setting.'],
    ['nervia-series-room.webp', 'Nervia · Almond', 'Nervia tiles across an architectural exterior wall.'],
    ['opt-antigua.webp', 'Optym · Antigua', 'Decorative Optym Antigua tiles shown across an interior floor.'],
    ['lumina-room.webp', 'Color Couture 07', 'A room with textured blue and green tile surfaces from Color Couture 07.'],
    ['athangudi-tulip.webp', 'Athangudi · Tulip and Verbana', 'Warm patterned Athangudi tiles in a relaxed living room.'],
    ['opt-garden.webp', 'Optym · Garden', 'Optym Garden tiles in a softly lit dining space.']
  ];
  inspirationTarget.innerHTML = scenes.map(([file, title, alt], i) => `<figure class="inspiration-tile inspiration-tile-${i+1}"><img src="${images(file)}" alt="${alt}" loading="lazy"><figcaption>${title}</figcaption></figure>`).join('');
}

const form = document.querySelector('[data-enquiry-form]');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const result = document.querySelector('[data-form-result]');
  result.textContent = 'Your enquiry has been prepared for this preview. Add a verified VIVERE Surface contact and connect form delivery before going live.';
  result.classList.add('is-visible');
});
