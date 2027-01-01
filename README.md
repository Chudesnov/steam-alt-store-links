# Alt Store Links for Steam

A browser extension for Chrome and Firefox. If a game is also sold on GOG, its Steam store page gets a card with the GOG price, discount and link.

![Card on a Steam store page](screenshot.png)

The card uses the store page's language (English, Russian, German, Polish, French, Spanish, Chinese; otherwise English) and country.

## Install locally

Clone or download this repository first.

- **Chrome 121+**: open `chrome://extensions`, turn on Developer mode, click "Load unpacked" and select the folder.
- **Firefox 140+**: open `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on" and select `manifest.json`. It stays until Firefox restarts.
- **Firefox for Android 142+**: connect the phone with USB debugging on, run `node store/build.mjs`, then `npx web-ext run -t firefox-android --adb-device <ID from "adb devices"> --firefox-apk org.mozilla.firefox` in `dist/firefox`.
- **Steam client**: install [Millennium](https://steambrew.app) and the [Extendium](https://github.com/BossSloth/Extendium) plugin. In Extendium's extensions manager, click "Advanced extension management", turn on Developer mode, click "Load unpacked" and select the folder.
- **iPhone, iPad and other userscript managers**: install [Userscripts](https://apps.apple.com/app/userscripts/id1463298887), turn it on in Settings → Safari → Extensions and allow it on `steampowered.com` and `gog.com`. Open [the script](https://raw.githubusercontent.com/Chudesnov/steam-alt-store-links/main/userscript/steam-alt-store-links.user.js) in Safari and install it from the Userscripts menu.

## How it works

`content.js` reads the app ID and country from the Steam page. `background.js` finds the game in GOG's public but undocumented APIs. If GOG doesn't sell the game, there is no card; errors go to the page's console.

There is also no card for games in your Steam library or Steam Family. You can change both in the extension's settings (`options.html`); the userscript has no settings.

`userscript/build.mjs` joins the same files into a userscript. Run `node userscript/build.mjs` after changing them and commit the result.

Some games are missed when GOG sells them under another name, such as BioShock (BioShock Remastered).

## Build the store packages

You need [Node.js](https://nodejs.org) 24 or later, with the npm it comes with, and internet access. Any operating system works, and there is nothing to install first. In the repository's folder, run:

```sh
node store/build.mjs
```

The results are in `dist`: the unpacked extensions in `dist/firefox` and `dist/chrome`, and the packages `dist/firefox-<version>.zip` and `dist/chrome-<version>.zip`.

The script copies the extension's files unchanged and writes a `manifest.json` with only the keys each browser knows. Then it packs them with Mozilla's [web-ext](https://github.com/mozilla/web-ext) 10, which `npx` downloads. Nothing is minified.

[store/listing.md](store/listing.md) has the texts for the store pages.

## For other extensions and scripts

If your extension or script knows the user's GOG library, it can hide the GOG card for games they or their family already have. Set the `data-gog-owned` attribute on the page's `<html>` element:

| Value | GOG card |
|---|---|
| `checking` | waits until the value changes |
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

Set `checking` as early as you can: a card that is already on the page stays there. Always replace or remove it, also after an error, because the card waits without a time limit.

## Privacy

For each game page you open, the game's ID, its title and your store country are sent to GOG, without cookies. Nothing is sent anywhere else, and only the extension's settings are stored, in your browser. See the [privacy policy](PRIVACY.md).

## About

Written with the help of AI (Claude). Not affiliated with Valve or GOG.
