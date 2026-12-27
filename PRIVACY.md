# Privacy policy

This policy covers the "Alt Store Links for Steam" browser extension and userscript.

## What is sent

When you open a game's page on store.steampowered.com, the extension asks GOG (gamesdb.gog.com, catalog.gog.com and api.gog.com) whether it sells the game and for how much. These requests contain:

- the game's Steam ID and title, which tell GOG which game page you opened;
- the country of your Steam store, to get the right price.

If the game is in the extension's built-in list of games sold on ZOOM Platform, the extension also requests that game's price from ZOOM Platform (www.zoom-platform.com). This request contains only the game's address on ZOOM Platform, which tells it which game page you opened.

All requests are sent over HTTPS and without cookies. As with any request, the stores also see your IP address and browser version. They handle this data under their own privacy policies: [GOG](https://support.gog.com/hc/en-us/articles/212632109-Privacy-Policy), [ZOOM Platform](https://www.zoom-platform.com/privacy).

## What isn't

The extension doesn't store any data, has no analytics or ads and doesn't send anything to its developer or to anyone other than GOG and ZOOM Platform. It doesn't run on other sites and doesn't read your Steam account. If the page says that the game is in your Steam Family, neither store is asked about it.

The use of information received by the extension adheres to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements.

## Contact

Questions: [open an issue](https://github.com/Chudesnov/steam-alt-store-links/issues).
