# Privacy policy

This policy covers the "Alt Store Links for Steam" browser extension and userscript.

## What is sent

When you open a game's page on store.steampowered.com, the extension asks GOG (gamesdb.gog.com, catalog.gog.com and api.gog.com) whether it sells the game and for how much. These requests contain:

- the game's Steam ID and title, which tell GOG which game page you opened;
- the country of your Steam store, to get the right price.

They are sent over HTTPS and without cookies. As with any request, GOG also sees your IP address and browser version. GOG handles this data under [its own privacy policy](https://support.gog.com/hc/en-us/articles/212632109-Privacy-Policy).

## What isn't

The extension stores only its own settings, in your browser. It has no analytics or ads and doesn't send anything to its developer or to anyone other than GOG. It doesn't run on other sites and doesn't read your Steam account. If the page says that the game is in your Steam library or Steam Family, GOG isn't asked about it, unless you change that in the settings. Another extension or script can mark the page to say that you already have the game on GOG. These signs are only used to hide the card and aren't sent anywhere.

The use of information received by the extension adheres to the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including the Limited Use requirements.

## Contact

Questions: [open an issue](https://github.com/Chudesnov/steam-alt-store-links/issues).
