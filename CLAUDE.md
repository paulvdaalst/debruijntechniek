# MB Techniek website — werkregels

Nieuwe website voor MB Techniek (bliksembeveiliging, 's-Hertogenbosch), opvolger van debruijntechniek.nl.
Astro 5 + Tailwind CSS 4, statisch. Taal van de site: Nederlands, u-vorm.

## Altijd
- Gebruik de skill `anti-ai-slop-design` (.claude/skills/) bij elke pagina die je bouwt of wijzigt,
  en doe de audit uit die skill vóór elke pull request. Zet de uitkomst per pagina in de PR.
- Volg DESIGN.md voor kleuren, typografie, breekpunten en componenten.
- Mobiel eerst. Controleer elke pagina op 360, 768, 1024 en 1280 px: geen horizontale scroll,
  tikdoelen ≥ 44 × 44 px, labels in de tekeningen ≥ 12 px waar het kan.
- Ontbrekende content verzin je niet: gebruik `<Ontbreekt>` (zichtbaar vak "ONTBREEKT: …").
  Geen verzonnen getallen, quotes, klantlogo's of certificaten.
  Zo'n vak is alleen voor previews: `npm run build:live` stopt zolang er nog één zichtbaar is.
- Eén hoofdactie per pagina, overal hetzelfde label: "Plan een keuring".
- Alle teksten op B1-niveau volgens TEKST.md: korte zinnen, gewone woorden, geen normnummers
  in koppen of intro's, vaktermen alleen met uitleg erbij (besluit Paul, 15-12-2026).

## Redesign-constraints (Paul, 15-12-2026) — niet onderhandelbaar
- NOOIT de SVG's in `src/assets/preserved/` opnieuw genereren, vereenvoudigen, optimaliseren of vervangen.
  Ze komen byte-voor-byte uit de live HTML van debruijntechniek.nl. Embed ze inline via
  `src/components/PreservedSvg.astro` (?raw + set:html), nooit als `<img>` of via een SVG-optimizer.
- De keyframes en classes in `src/styles/animations.css` blijven behouden (bron: stijl.css van de huidige site).
  Nieuwe hooks alleen toevoegen onder het kopje "TOEGEVOEGD", bestaande regels niet aanpassen.
- Controle: `npm run build && npm run check:svg` (vergelijkt met `src/assets/preserved/CHECKSUMS.json`).

## Niet doen
- Geen Netlify-specifieke functies (Netlify Forms, redirects in netlify.toml, functions). De live site komt bij Strato
  als gewone statische bestanden uit `dist/`; Netlify is alleen voor previews van pull requests.
- Niets uitrollen naar de live site debruijntechniek.nl, behalve als de eigenaar (Martijn) dat zelf vraagt.
  Volg dan strato/LEESMIJ.md en bouw met `npm run build:live` (niet `npm run build`).
- Geen stockfoto's of gegenereerde beelden; alleen eigen foto's uit `src/assets/fotos/`.
- `noindex` staat in alle gewone builds (previews). Alleen `npm run build:live` / `zip:live` (LIVE=1) laat hem weg; zie strato/LEESMIJ.md.
