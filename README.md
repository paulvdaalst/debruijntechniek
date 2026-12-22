# MB Techniek — nieuwe website

Astro 5 + Tailwind CSS 4. Ontwerpversie: Home, Monumenten en kerken, Keuring (met aanvraagformulier),
plus lege pagina's voor de overige menu-items.

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # statische site in dist/
npm run check:svg    # controleert dat de bewaarde SVG's ongewijzigd zijn (na build)
```

- Werkregels: [CLAUDE.md](CLAUDE.md) · ontwerp: [DESIGN.md](DESIGN.md)
- Bewaarde tekeningen: `src/assets/preserved/` · animaties: `src/styles/animations.css`
- Eigen foto's: `src/assets/fotos/` (WhatsApp-versies, max. 1024 px; originelen nog nodig)
- Het formulier verstuurt nog niets (ONTBREEKT: formulierdienst).
