# MB Techniek — website

Nieuwe website van MB Techniek (bliksembeveiliging, 's-Hertogenbosch), opvolger van debruijntechniek.nl.
Astro 5 + Tailwind CSS 4, statische bestanden. Alle pagina's zijn af; er staan geen ONTBREEKT-vakken meer in.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # preview-build in dist/ (met noindex, voor Netlify-previews)
npm run check:svg    # controleert dat de bewaarde SVG's ongewijzigd zijn (na build)
npm run build:live   # build voor de live site bij Strato: zonder noindex, met controles
npm run zip:live     # build:live + zip voor upload
```

- Live zetten bij Strato: [strato/LEESMIJ.md](strato/LEESMIJ.md). Gebruik altijd `build:live`, nooit de gewone `build`.
- `build:live` stopt als er nog een SVG is gewijzigd, `noindex` in staat, of een zichtbaar ONTBREEKT- of TE CONTROLEREN-vak.
- Formulier: `public/keuring-aanvraag.php` verstuurt via Strato-mail naar aanvraag@debruijntechniek.nl.
  Het wachtwoord staat in `aanvraag-config.php` op de server, nooit in Git.
- Werkregels: [CLAUDE.md](CLAUDE.md) · ontwerp: [DESIGN.md](DESIGN.md) · teksten: [TEKST.md](TEKST.md)
- Bewaarde tekeningen: `src/assets/preserved/` · animaties: `src/styles/animations.css`
- Eigen foto's: `src/assets/fotos/`
