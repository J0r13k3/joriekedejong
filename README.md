# joriekedejong.nl

Coaching-website van Jorieke de Jong, gebouwd met Jekyll en gehost op GitHub Pages.

## Wat staat waar

| Wat | Bestand |
|---|---|
| Homepage | `index.html` |
| Pagina's | `werkwijze.html`, `traject.html`, `tarieven.html`, `over-mij.html`, `contact.html`, `nieuwsbrief.html` |
| Pijlers, trajectstappen, voordelen, locaties, tarieven, homepageblokken | `_data/*.yml` (gewone tekstlijstjes) |
| Blogposts | `_posts/JJJJ-MM-DD-titel.md` |
| Menu, e-mail, telefoon, nieuwsbrief, contactformulier | `_config.yml` |
| Kleuren en lettertypes | bovenaan `assets/css/style.css` |
| Foto's | `assets/img/` |

## Stijl

Zusje van artbyjorieke.nl: dezelfde lettertypes (Cormorant Garamond en Montserrat), maar in pasteltinten: poederroze, salie en crème. Alle kleuren staan bovenaan `assets/css/style.css`.

## Teksten op de homepage

| Blok | Bestand |
|---|---|
| Herken je dit? (lijstje) | `_data/herkenning.yml` |
| Waar ik je mee help (4 kaarten) | `_data/hulp.yml` |
| Zo verloopt het (4 stappen) | `_data/stappen.yml` |
| Waar we samen werken | `_data/locaties.yml` |

De drie nieuwste blogs verschijnen vanzelf op de homepage. De blogs zijn gekopieerd van artbyjorieke.nl (zelfde adressen, `/blogs/blog/...`), zonder de shopblogs en zonder de verwijzingen naar de shop. Op de blogpagina kun je zoeken en filteren op categorie en woord, net als op artbyjorieke.nl. De categorieën staan in `_data/blog-categorieen.yml`, de groepen van woorden in `_data/blog-woorden.yml`. Een nieuwe blog zet je in beide `_posts`-mappen als je hem op allebei de sites wilt.

## Foto's

De portretfoto staat in `assets/img/portret.jpg` (overgenomen van artbyjorieke.nl). Vervang dat bestand door een andere foto met dezelfde naam als je wilt. Houd foto's onder de 500 KB, bijvoorbeeld via squoosh.app.

## Een blogpost schrijven

1. Maak in `_posts/` een nieuw bestand, bijvoorbeeld `2026-11-03-mijn-titel.md`.
2. Zet bovenaan:

   ```
   ---
   title: Mijn titel
   intro: Eén of twee zinnen die in het overzicht verschijnen.
   categorie: Hoogsensitiviteit
   woorden: [emoties, grenzen, tips]
   image: /assets/img/blog/mijn-foto.jpg
   ---
   ```

3. Schrijf je tekst eronder en sla op (of klik op *Commit changes* op GitHub). Na een minuutje staat hij online.

## Nieuwsbrief (MailerLite)

Het inschrijfformulier komt uit MailerLite (dezelfde lijst als artbyjorieke.nl). De embedcode staat in `_includes/mailerlite-embed.html`; vervang die als je een ander formulier wilt tonen.

## Contactformulier

Het formulier staat op de contactpagina. Bezoekers kiezen eerst wie ze zijn (coaching, cliënt, collega, organisatie of iets anders); de keuzes en onderwerpen staan in `_data/contactformulier.yml`.

Berichten komen via Formspree (gratis tot 50 berichten per maand) in je inbox op mail@joriekedejong.nl. De formuliercode staat bij `formspree_id` in `_config.yml`.

- Op formspree.io zie je alle berichten terug en kun je de spaminstellingen beheren.
- Met "beantwoorden" in je mailprogramma mail je direct terug naar de afzender.
- Laat je `formspree_id` leeg, dan gaat het formulier via FormSubmit (`formsubmit: true`). Zet je dat ook uit, dan opent het formulier het mailprogramma van de bezoeker.


## Vindbaarheid (SEO)

- **Titel in Google:** de titel van een pagina of blog, met " | Jorieke de Jong" erachter als dat past. Is de titel te lang, zet dan bovenaan de blog `seo_titel: "Kortere titel"` (liefst onder de 60 tekens).
- **Beschrijving in Google:** `description:` bovenaan elke pagina of blog, het liefst 120 tot 155 tekens.
- **Blogs op twee sites:** de blogs staan ook op artbyjorieke.nl, maar daar verwijzen ze Google naar joriekedejong.nl (`canonical_url` in die blogs). Zet je een nieuwe blog op beide sites, geef de versie op artbyjorieke.nl dan ook `canonical_url: "https://joriekedejong.nl/..."` en `sitemap: false`.
- **Google Search Console:** plak de verificatiecode bij `webmaster_verifications` in `_config.yml` en haal de # weg.
