const TEXTS = {
  en: { title: 'Buy {game}', drmFree: 'DRM-free', buy: 'Buy on {store}' },
  ru: { title: 'Купить {game}', drmFree: 'Без DRM', buy: 'Купить на {store}' },
  de: { title: '{game} kaufen', drmFree: 'DRM-frei', buy: 'Auf {store} kaufen' },
  pl: { title: 'Kup {game}', drmFree: 'Bez DRM', buy: 'Kup na {store}' },
  fr: { title: 'Acheter {game}', drmFree: 'Sans DRM', buy: 'Acheter sur {store}' },
  es: { title: 'Comprar {game}', drmFree: 'Sin DRM', buy: 'Comprar en {store}' },
  zh: { title: '购买 {game}', drmFree: '无 DRM', buy: '在 {store} 购买' },
};

function element(tag, className, ...children) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(...children);
  return el;
}

const STORE_NAMES = { gog: 'GOG', zoom: 'ZOOM Platform' };

function createCard(store, { title, url, currency, basePrice, finalPrice }) {
  const pageLang = document.documentElement.lang.slice(0, 2);
  const lang = pageLang in TEXTS ? pageLang : 'en';
  const text = TEXTS[lang];
  const { format } = new Intl.NumberFormat(lang, { style: 'currency', currency });

  const bar = element('div', 'alt-store-card-bar');
  if (finalPrice < basePrice) {
    bar.append(
      element('span', 'alt-store-card-discount', `-${Math.round((1 - finalPrice / basePrice) * 100)}%`),
      element('s', 'alt-store-card-base-price', format(basePrice)),
    );
  }
  const link = element('a', 'alt-store-card-link', text.buy.replace('{store}', STORE_NAMES[store]));
  link.href = url.replace('/en/', `/${lang}/`);
  // Inside the Steam client, open the link in the system browser.
  if (navigator.userAgent.includes('Valve Steam')) link.href = `steam://openurl_external/${link.href}`;
  bar.append(element('span', 'alt-store-card-price', format(finalPrice)), link);

  const flag = element('div', 'alt-store-card-flag', text.drmFree);
  const card = element('div', `alt-store-card ${store}-card`, flag, text.title.replace('{game}', () => title), bar);
  card.lang = lang;
  return card;
}

async function main() {
  const purchaseArea = document.querySelector('#game_area_purchase');
  if (!purchaseArea) return;
  const appId = location.pathname.split('/')[2];
  const config = document.querySelector('#application_config');
  const countryCode = JSON.parse(config.dataset.config).COUNTRY;

  const showOffer = async (store, params, insert) => {
    const { offer, error } = await chrome.runtime.sendMessage({ store, ...params });
    if (error) throw error;
    if (offer) insert(createCard(store, offer));
  };

  const zoomSlug = ZOOM_GAMES[appId];
  const results = await Promise.allSettled([
    showOffer('gog', { appId, countryCode }, (card) => purchaseArea.prepend(card)),
    zoomSlug &&
      showOffer('zoom', { slug: zoomSlug }, (card) => {
        const gogCard = purchaseArea.querySelector('.gog-card');
        if (gogCard) gogCard.after(card);
        else purchaseArea.prepend(card);
      }),
  ]);
  for (const { reason } of results) if (reason) console.error('Alternative stores for Steam:', reason);
}

main();
