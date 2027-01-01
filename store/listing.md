# Store listings

Texts and answers for the Chrome Web Store and Firefox Add-ons (AMO) forms. The name and the short description come from the manifest and `_locales`.

## Publishing a version

1. Raise `version` in `manifest.json`, run `node userscript/build.mjs` and commit.
2. Run `node store/build.mjs`.
3. Make the source archive for AMO from the same commit: `git archive --format=zip -o dist/source-<version>.zip HEAD`.
4. Upload `dist/chrome-<version>.zip` to the [Chrome Web Store](https://chrome.google.com/webstore/devconsole) and `dist/firefox-<version>.zip` to [AMO](https://addons.mozilla.org/developers/).

## Both stores

- Homepage: https://github.com/Chudesnov/steam-alt-store-links
- Support: https://github.com/Chudesnov/steam-alt-store-links/issues
- Privacy policy: https://github.com/Chudesnov/steam-alt-store-links/blob/main/PRIVACY.md
- Screenshots: `screenshot-1-en.png`, `screenshot-2-en.png`; `screenshot-ru.png` for Russian

## Chrome Web Store

- Category: Shopping
- Small promo tile: `promo-440x280.png`
- Single purpose: Show on a game's Steam store page whether the game is also sold on GOG, with the price and a link.
- Host permission justification: The extension runs on store.steampowered.com/app/* to read the game's ID, the store country and whether the user already has the game, and to show the card. It requests gamesdb.gog.com to find the same game on GOG, catalog.gog.com to check that it is on sale, and api.gog.com to get its price in the user's country. GOG's APIs don't allow cross-origin requests from Steam pages, so host permissions are needed.
- `storage` justification: Saves the user's two settings: whether to show the card for games in their Steam library and in their Steam Family.
- Remote code: No
- Data usage: Web history (the ID and title of the opened game are sent to GOG), Location (the store country is sent to GOG). Tick all three certifications.

## AMO

- Distribution: on this site
- Category: Shopping
- License: MIT
- Source code: Yes, a script builds the package. Upload `dist/source-<version>.zip`; the build instructions for the reviewer are in `README.md`, under "Build the store packages".
- Notes to reviewer: No account is needed. Open https://store.steampowered.com/app/413150/ and look for the purple card above Steam's "Buy Stardew Valley". Games GOG doesn't sell, such as https://store.steampowered.com/app/730/, get no card. There is also no card when Steam says that the game is in the user's Steam library or Steam Family (both can be changed in the settings), or when another extension or script marks the page with `data-gog-owned="yes"` (see README.md). To build the package from the attached source, run `node store/build.mjs` with Node.js 24 or later and internet access; the result is in `dist/firefox`. The script copies the extension's files unchanged and writes a `manifest.json` with only the keys Firefox knows. Nothing is minified.

## Description

### English

If a game is also sold on GOG, its Steam store page gets a card with the GOG price, discount and a link. Games on GOG are DRM-free: you can download the installer and play without a launcher.

• The price is for your Steam store's country, in local currency where GOG supports it.
• The card uses the page's language: English, Russian, German, Polish, French, Spanish or Chinese.
• There is no card for games in your Steam library or Steam Family. You can change this in the settings.
• No ads, analytics or affiliate links. The code is open.

To find the game, the extension sends its Steam ID and title and your store country to GOG each time you open a game page. Nothing is sent anywhere else, and only the extension's settings are stored, in your browser.

Some games are missed when GOG sells them under another name.

Not affiliated with Valve or GOG.

### Русский

Если игра продаётся и на GOG, на её странице в Steam появляется карточка с ценой, скидкой и ссылкой на GOG. Игры на GOG продаются без DRM: можно скачать установщик и играть без лаунчера.

• Цена показана для страны вашего магазина Steam, в местной валюте, если GOG её поддерживает.
• Язык карточки совпадает с языком страницы: русский, английский, немецкий, польский, французский, испанский или китайский.
• Для игр из вашей библиотеки и семьи Steam карточка не показывается. Это можно изменить в настройках.
• Без рекламы, аналитики и партнёрских ссылок. Код открыт.

Чтобы найти игру, расширение при каждом открытии её страницы отправляет в GOG её номер и название в Steam и страну магазина. Больше ничего никуда не отправляется, а сохраняются только настройки расширения в вашем браузере.

Некоторые игры не находятся, если на GOG они продаются под другим названием.

Расширение не связано с Valve и GOG.

### Deutsch

Wenn ein Spiel auch auf GOG verkauft wird, erscheint auf seiner Steam-Shopseite eine Karte mit GOG-Preis, Rabatt und Link. Spiele auf GOG sind DRM-frei: Du kannst das Installationsprogramm herunterladen und ohne Launcher spielen.

• Der Preis gilt für das Land deines Steam-Shops, in Landeswährung, sofern GOG sie unterstützt.
• Die Karte erscheint in der Sprache der Seite: Deutsch, Englisch, Russisch, Polnisch, Französisch, Spanisch oder Chinesisch.
• Für Spiele aus deiner Steam-Bibliothek oder Steam-Familie erscheint keine Karte. Das lässt sich in den Einstellungen ändern.
• Keine Werbung, Analyse oder Affiliate-Links. Der Code ist offen.

Um das Spiel zu finden, sendet die Erweiterung bei jedem Öffnen einer Spieleseite dessen Steam-ID und Titel sowie das Land deines Shops an GOG. Sonst wird nichts gesendet; gespeichert werden nur die Einstellungen der Erweiterung in deinem Browser.

Manche Spiele werden nicht gefunden, wenn GOG sie unter einem anderen Namen verkauft.

Keine Verbindung zu Valve oder GOG.

### Polski

Jeśli gra jest też sprzedawana na GOG, na jej stronie w Steam pojawia się karta z ceną, zniżką i linkiem do GOG. Gry na GOG nie mają DRM: można pobrać instalator i grać bez launchera.

• Cena dotyczy kraju Twojego sklepu Steam, w lokalnej walucie, jeśli GOG ją obsługuje.
• Karta jest w języku strony: polskim, angielskim, rosyjskim, niemieckim, francuskim, hiszpańskim lub chińskim.
• Karta nie pojawia się przy grach z Twojej biblioteki i Rodziny Steam. Można to zmienić w ustawieniach.
• Bez reklam, analityki i linków afiliacyjnych. Kod jest otwarty.

Aby znaleźć grę, rozszerzenie przy każdym otwarciu jej strony wysyła do GOG jej identyfikator i tytuł ze Steam oraz kraj sklepu. Nic więcej nie jest wysyłane, a zapisywane są tylko ustawienia rozszerzenia w Twojej przeglądarce.

Niektórych gier nie uda się znaleźć, jeśli GOG sprzedaje je pod inną nazwą.

Rozszerzenie nie jest powiązane z Valve ani GOG.

### Français

Si un jeu est aussi vendu sur GOG, sa page Steam affiche une carte avec le prix GOG, la réduction et un lien. Les jeux GOG sont sans DRM : vous pouvez télécharger l'installateur et jouer sans launcher.

• Le prix correspond au pays de votre magasin Steam, en devise locale si GOG la prend en charge.
• La carte s'affiche dans la langue de la page : français, anglais, russe, allemand, polonais, espagnol ou chinois.
• Aucune carte ne s'affiche pour les jeux de votre bibliothèque ou de votre famille Steam. Vous pouvez changer cela dans les paramètres.
• Sans publicité, outil d'analyse ni lien d'affiliation. Le code est ouvert.

Pour trouver le jeu, l'extension envoie à GOG son identifiant Steam, son titre et le pays de votre magasin à chaque ouverture d'une page de jeu. Rien d'autre n'est envoyé, et seuls les paramètres de l'extension sont enregistrés, dans votre navigateur.

Certains jeux ne sont pas trouvés lorsque GOG les vend sous un autre nom.

Sans lien avec Valve ni GOG.

### Español

Si un juego también se vende en GOG, su página de Steam muestra una tarjeta con el precio de GOG, el descuento y un enlace. Los juegos de GOG no tienen DRM: puedes descargar el instalador y jugar sin launcher.

• El precio corresponde al país de tu tienda de Steam, en moneda local si GOG la admite.
• La tarjeta usa el idioma de la página: español, inglés, ruso, alemán, polaco, francés o chino.
• No se muestra ninguna tarjeta para los juegos de tu biblioteca ni de tu familia de Steam. Puedes cambiarlo en los ajustes.
• Sin anuncios, analíticas ni enlaces de afiliado. El código es abierto.

Para encontrar el juego, la extensión envía a GOG su ID de Steam, su título y el país de tu tienda cada vez que abres la página de un juego. No se envía nada más y solo se guardan los ajustes de la extensión, en tu navegador.

Algunos juegos no se encuentran cuando GOG los vende con otro nombre.

Sin relación con Valve ni GOG.

### 简体中文

如果游戏也在 GOG 上出售，其 Steam 商店页面会显示一张卡片，包含 GOG 的价格、折扣和链接。GOG 上的游戏没有 DRM：您可以下载安装程序，无需启动器即可游玩。

• 价格对应您的 Steam 商店所在国家/地区；如果 GOG 支持，则以当地货币显示。
• 卡片使用页面的语言：中文、英语、俄语、德语、波兰语、法语或西班牙语。
• 您的 Steam 库或 Steam 家庭中已有的游戏不会显示卡片。您可以在设置中更改。
• 没有广告、统计分析或推广链接。代码开源。

为了查找游戏，每次打开游戏页面时，扩展会将该游戏的 Steam ID、名称和您的商店所在国家/地区发送给 GOG。除此之外不会发送任何数据，仅在您的浏览器中保存扩展的设置。

如果 GOG 以其他名称出售某款游戏，则可能无法找到。

与 Valve 和 GOG 无关。
