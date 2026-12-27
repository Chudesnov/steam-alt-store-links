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

/**
 * Whether another extension or script says that the user already has the game on GOG.
 * The contract is described in README.md.
 */
async function isOwnedOnGog() {
  const root = document.documentElement;
  const mark = () => root.getAttribute('data-gog-owned');
  if (mark() === 'checking') {
    await new Promise((resolve) => {
      new MutationObserver((_, observer) => {
        if (mark() === 'checking') return;
        observer.disconnect();
        resolve();
      }).observe(root, { attributeFilter: ['data-gog-owned'] });
    });
  }
  return mark() === 'yes';
}

async function main() {
  const purchaseArea = document.querySelector('#game_area_purchase');
  if (!purchaseArea) return;
  // Steam's "A member of your Steam Family already owns this game".
  if (document.querySelector('.game_purchase_area_owned_by_family')) return;
  const appId = location.pathname.split('/')[2];
  const config = document.querySelector('#application_config');
  const countryCode = JSON.parse(config.dataset.config).COUNTRY;

  const showOffer = async (store, params, insert) => {
    const { offer, error } = await chrome.runtime.sendMessage({ store, ...params });
    if (error) throw error;
    // Wait before the card is shown, so that it doesn't appear just to go away.
    // A DRM-free copy from GOG makes the ZOOM Platform offer pointless too.
    if (offer && !(await isOwnedOnGog())) insert(createCard(store, offer));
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
  for (const { reason } of results) if (reason) console.error('Alt Store Links for Steam:', reason);
}

main().catch((error) => console.error('Alt Store Links for Steam:', error));
