# thorunndis.is – leiðbeiningar fyrir Claude

Þetta er vefsíða myndlistarmannsins **Þórunnar Dísar Halldórsdóttur** (thorunndis.is).
Eigandinn er listamaðurinn sjálf, ekki forritari: talaðu íslensku við hana, útskýrðu á
einföldu máli hvað þú gerir, og spurðu áður en þú pushar eða eyðir einhverju.

## Hvernig síðan virkar

- Hrein statísk síða (HTML, CSS, JavaScript), engin byggingarskref, ekkert npm.
- Hýst á **GitHub Pages** úr `main` greininni á `github.com/froskastelpa/thorunndis`.
  Allt sem er pushað á `main` fer í loftið eftir 1–2 mínútur.
- Lénið er í skránni `CNAME` (`thorunndis.is`). Ekki breyta henni eða eyða.
- Útlit kemur úr Pico CSS (CDN) og `style.css`.

### Skrár

| Skrá | Hlutverk |
|---|---|
| `index.html`, `intro.js` | Forsíða (mynd, nafn, stuttur texti, hnappar) |
| `works.html`, `works.js` | Verkasíða: rist af verkum, sía, og gluggi með nánari upplýsingum |
| `works.json` | **Öll verkin** – hér er verkum bætt við |
| `exhibitions.html` | Yfirlitssíða sýninga |
| `exhibitions-solo.html`, `exhibitions-group.html`, `exhibitions.js` | Listar einka- og samsýninga |
| `exhibitions.json` | **Allar sýningar** (`solo` og `group`) og texti sýningasíðna |
| `contact.html` | Hafa samband |
| `nav.html` / `nav.js` | Valmynd (sótt inn á hverja síðu) og tungumálahnappur |
| `footer.html` / `footer.js` | Fótur |
| `i18n.js` | Tungumálakerfið (íslenska / enska) |
| `translations/is.json`, `translations/en.json` | Texti viðmótsins á hvoru tungumáli |
| `global-search.js` | Leit; byggir leitarvísitölu sjálf úr `works.json` og `exhibitions.json` |
| `images/<verk-id>/medium/` | Myndir af verkum |

## Tvö tungumál

- Tungumálið er valið með IS/EN hnappinum og geymt í `localStorage`.
- Fastur texti í HTML fær `data-i18n="lykill"`. Textinn sjálfur er í
  `translations/is.json` og `translations/en.json` undir `"ui"`.
  **Bættu alltaf við lyklinum í báðar skrárnar.**
- Í gögnum (verk, sýningar) eru textareitir hlutir með báðum tungumálum:
  `{ "en": "...", "is": "..." }`.

## Að bæta við verki

1. Settu myndir í `images/<verk-id>/medium/` (t.d. `images/blatt-fjall-2025/medium/blatt-fjall-2025-01.jpg`).
   Minnkaðu stórar myndir (helst ~1600 px á lengstu hlið, undir ~500 KB). Á Mac:
   `sips -Z 1600 skra.jpg` – eða notaðu Python/Pillow ef það er uppsett.
2. Bættu færslu efst í `"works"` listann í `works.json`:

```json
{
  "id": "blatt-fjall-2025",
  "title": { "en": "Blue Mountain", "is": "Blátt fjall" },
  "year": "2025",
  "dimensions": "120 x 90 cm",
  "description": { "en": "…", "is": "…" },
  "images": [
    {
      "url": "images/blatt-fjall-2025/medium/blatt-fjall-2025-01.jpg",
      "caption": { "en": "Installation view", "is": "Uppsetning" },
      "photographer": "Nafn ljósmyndara",
      "year": "2025"
    }
  ],
  "medium": { "en": ["painting"], "is": ["málverk"] },
  "materials": { "en": ["oil on canvas"], "is": ["olía á striga"] },
  "category": ["painting"],
  "tags": [],
  "exhibitions": ["id-syningar-ur-exhibitions-json"]
}
```

- `id`: lágstafir, bandstrik, engir íslenskir stafir (á→a, ð→d, þ→th, æ→ae, ö→o), endar á ártali.
- `category` má vera: `sculpture`, `sound`, `painting`, `print`, `book`, `performance`,
  `video`, `installation`, `stage` (listinn er í `works.js` – má breyta honum þar).
- `exhibitions`: listi af `id` úr `exhibitions.json` (má vera tómur).
- Fyrsta myndin í `images` birtist í ristinni. Myndbönd (`.mp4`) og hljóð (`.mp3`) virka líka.
- Valkvætt: `ownership` (`{ "owner_is": "...", "owner_en": "..." }`), `edition`, `collaborators`.

**Dæmaverkið** `daemi-verk-2026` (og myndin í `images/daemi-verk-2026/`) er bara til sýnis.
Þegar fyrsta alvöru verkið er komið inn: eyddu því úr `works.json`, eyddu möppunni,
og skiptu forsíðumyndinni í `index.html` út fyrir alvöru mynd.

## Að bæta við sýningu

Í `exhibitions.json`, undir `"solo"` (einkasýningar) eða `"group"` (samsýningar):

```json
{
  "id": "hafnarborg-2025",
  "year": "2025",
  "title": { "en": "Title", "is": "Titill" },
  "venue": { "en": "Hafnarborg", "is": "Hafnarborg" },
  "location": "Hafnarfjörður",
  "notes": { "en": "", "is": "" }
}
```

Sýningar raðast sjálfkrafa eftir ári (nýjast efst).

## Að bæta við nýrri síðu (t.d. „Um mig“ / ferilskrá)

1. Afritaðu `contact.html` sem grunn (hún er einfaldasta síðan) og breyttu `<title>` og efninu.
2. Settu `data-i18n` lykla á textann og bættu þeim í báðar þýðingarskrárnar.
3. Bættu tengli í `nav.html` (`<li><a href="ny-sida.html" data-i18n="lykill">…</a></li>`).

## Að prófa og birta

- Prófa í tölvunni: `python3 -m http.server 8000` í möppunni, og opna http://localhost:8000.
  (Ekki opna HTML-skrárnar beint með tvísmelli – þá virkar `fetch` ekki.)
- Athugaðu að JSON-skrár séu gildar eftir breytingar (t.d. `python3 -m json.tool works.json > /dev/null`).
- Birta: `git add` → `git commit -m "lýsing á íslensku"` → `git push`. Síðan uppfærist eftir 1–2 mín.

## Þegar síðan er tilbúin fyrir almenning

Allar síður eru núna með `<meta name="robots" content="noindex, nofollow">` (leitarvélar
skrá hana ekki) og gulan „Í VINNSLU“ borða (`<div class="wip-banner" …>`). Þegar hún vill
opna síðuna: fjarlægja þetta tvennt úr öllum `.html` skrám.

## Uppruni

Byggt á sama grunni og magnuspalsson.is. Kóðinn í `works.js`, `style.css` o.fl. kemur þaðan
og getur innihaldið eiginleika sem ekki eru notaðir enn (3D módel, eignarhald, samstarfsfólk).
