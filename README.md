# Alt Store Links for Steam

A browser extension for Chrome and Firefox. If a game is also sold on GOG or [ZOOM Platform](https://www.zoom-platform.com), its Steam store page gets a card for each store with the price, discount and link.

![Card on a Steam store page](screenshot.png)

The cards use the store page's language (English, Russian, German, Polish, French, Spanish, Chinese; otherwise English). GOG prices are for the page's country; ZOOM Platform sells in US dollars everywhere.

## Install locally

Clone or download this repository first.

- **Chrome 121+**: open `chrome://extensions`, turn on Developer mode, click "Load unpacked" and select the folder.
- **Firefox 140+**: open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on" and select `manifest.json`. It stays until Firefox restarts.
- **Steam client**: install [Millennium](https://steambrew.app) and the [Extendium](https://github.com/BossSloth/Extendium) plugin. In Extendium's extensions manager, click "Advanced extension management", turn on Developer mode, click "Load unpacked" and select the folder.
- **iPhone, iPad and other userscript managers**: install [Userscripts](https://apps.apple.com/app/userscripts/id1463298887), turn it on in Settings → Safari → Extensions and allow it on `steampowered.com`, `gog.com` and `zoom-platform.com`. Open [the script](https://raw.githubusercontent.com/Chudesnov/steam-alt-store-links/main/userscript/steam-alt-store-links.user.js) in Safari and install it from the Userscripts menu.

## How it works

`content.js` reads the app ID and country from the Steam page. `background.js` finds the game in GOG's public but undocumented APIs. If neither store sells the game or Steam says that it is in your Steam Family, there is no card; errors go to the page's console.

ZOOM Platform publishes neither Steam IDs nor an open search, so `zoom-games.js` lists the Steam games it sells. Only the price is requested live. Run `node update-zoom-games.mjs` now and then to pick up new games (about 2 minutes); pairs it isn't sure about are printed instead of added.

`userscript/build.mjs` joins the same files into a userscript. Run `node userscript/build.mjs` after changing them and commit the result.

`store/build.mjs` builds the packages for the Chrome Web Store and Firefox Add-ons; [store/listing.md](store/listing.md) has the texts for their pages.

Some games are missed when GOG sells them under another name, such as BioShock (BioShock Remastered).

## For other extensions and scripts

If your extension or script knows the user's GOG library, it can hide the cards for games they or their family already have there. This hides the ZOOM Platform card too, because the user already has a DRM-free copy. Set the `data-gog-owned` attribute on the page's `<html>` element:

| Value | Cards |
|---|---|
| `checking` | wait until the value changes |
| `yes` | not shown |
| anything else, or no attribute | shown |

```js
const root = document.documentElement;
root.setAttribute('data-gog-owned', 'checking');
try {
  if (await isInGogLibrary()) root.setAttribute('data-gog-owned', 'yes');
} finally {
  if (root.getAttribute('data-gog-owned') === 'checking') root.removeAttribute('data-gog-owned');
}
```

Set `checking` as early as you can: a card that is already on the page stays there. Always replace or remove it, also after an error, because the cards wait without a time limit.

## Privacy

For each game page you open, the game's ID, its title and your store country are sent to GOG, without cookies. If the game is in the ZOOM Platform list, its page address there is requested from ZOOM Platform, also without cookies. Nothing is stored or sent anywhere else. See the [privacy policy](PRIVACY.md).

## About

Written with the help of AI (Claude). Not affiliated with Valve, GOG or ZOOM Platform.
