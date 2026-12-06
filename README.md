# joriekedejong.nl

Coaching-website van Jorieke de Jong, gebouwd met Jekyll en gehost op GitHub Pages.

## Wat staat waar

| Wat | Bestand |
|---|---|
| Homepage | `index.html` |
| Pagina's | `werkwijze.html`, `traject.html`, `tarieven.html`, `over-mij.html`, `contact.html`, `nieuwsbrief.html` |
| Pijlers, trajectstappen, voordelen, locaties, tarieven, homepageblokken | `_data/*.yml` (gewone tekstlijstjes) |
| Blogposts | `_posts/JJJJ-MM-DD-titel.md` |
| Menu, e-mail, telefoon, beehiiv, contactformulier | `_config.yml` |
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

## Nieuwsbrief (beehiiv)

Vul in `_config.yml` `beehiiv_form_id` en `beehiiv_url` in. Daarna verschijnt overal het echte inschrijfformulier.

## Contactformulier

Het formulier staat op de contactpagina. Bezoekers kiezen eerst wie ze zijn (coaching, cliënt, collega, organisatie of iets anders); de keuzes en onderwerpen staan in `_data/contactformulier.yml`.

Berichten komen in je inbox op het adres bij `email` in `_config.yml`, via FormSubmit (gratis, geen account nodig):

1. Zet de site online en verstuur zelf één testbericht via het formulier.
2. Je krijgt een mail van FormSubmit met de vraag om het formulier te activeren. Klik op de knop in die mail.
3. Vanaf dan komt elk bericht netjes als tabel in je inbox. Met "beantwoorden" mail je direct terug naar de afzender.

Liever Formspree? Vul dan `formspree_id` in; dat gaat voor. Zet je `formsubmit: false` en laat je `formspree_id` leeg, dan opent het formulier het mailprogramma van de bezoeker.

