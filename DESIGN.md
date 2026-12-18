# DESIGN.md — MB Techniek

Bronnen: briefing "Briefing Claude Design: website MB Techniek" en de wireframes (Kleur*, MobielHome, MobielMenu)
van 15-12-2026. Alle keuzes zijn voorlopig tot de eigenaar ze bevestigt.

## Opdracht in vier regels
1. **Voor wie:** eigenaren en beheerders van monumenten en kerken (prioriteit 1), woningen met rieten kap, bedrijven. Ondersteunend: vakpartners.
2. **Volgende stap:** een keuring aanvragen ("Plan een keuring").
3. **Gevoel:** architectonisch precies, ambachtelijk, rustig.
4. **Vast:** logo (wit + #FAC02E), eigen foto's, de zeven bewaarde tekeningen.

## Kleur (donker, met de tinten van de huidige site)
| Token | Waarde | Gebruik | Contrast op #1B262C |
|---|---|---|---|
| bg | #1B262C | achtergrond | |
| vlak | #242C31 | kaarten, hero-vlak | |
| hover | #2B3840 | hover, donker kader | |
| lijn | #33424B | haarlijnen | |
| diep | #151E23 | bovenbalk, footer, tekeningsecties | |
| kalk | #F1EDE4 | tekst | 13,2:1 |
| zacht | #C9C3B6 | bijtekst | 8,8:1 |
| steen | #A8A397 | labels | 6,1:1 |
| geel | #FAC02E | ALLEEN hoofdknop, hoogtematen (+45,05 / 0,00) | 9,3:1 |
| zand | #C8A369 | koper: nummers, lijstaccenten, tekeningen | 6,5:1 |
| papier | #EFEAE0 | leesvlak formulier en FAQ (tekst #1B262C 12,9:1) | |

Geel op wit haalt geen contrast: geel alleen als vlak met donkere tekst, of op donker.

## Typografie
- Koppen: **Newsreader** (variabel), gewicht 400, zinsletters, nooit kapitalen.
- Tekst en interface: **Public Sans** (variabel), min. 16 px.
- Maatvoering, normen, cijfers: **Archivo** met `.num` (tabular-nums). Ook de labels in de SVG's (class `.p`).
- Lettertypen staan lokaal (fontsource + /public/fonts), er gaat niets naar Google.

## Breekpunten (mobiel eerst)
Basis 360 · `md` 768 · `lg` 1024 · `xl` 1280. Onder 1024: kopregel met logo, telefoon en menuknop;
menu als accordeons; vaste onderbalk met "Plan een keuring" en "Bel" zodra de hero uit beeld is.

## Tekeningen
- Home-hero: twee helften vanaf 768 px (tekst + knoppen links, kader met tekening rechts); op mobiel kader bovenaan over de volle breedte, tekst eronder (Paul, 18-12-2026); daaronder drie vierkante foto's (besluit Paul, 15-12-2026). Labels 4 tot 8 px; de leesbare versie staat op Keuring.
  Labels zijn daar ca. 5 tot 7 px; de tekening werkt als beeld, de maten staan in het onderschrift.
- Elders (uitlegpagina's) 260 px viewBox (index-1): ≥ 347 px breed voor 12 px labels.
- 320 px viewBox (overige): ≥ 427 px breed voor 12 px labels. Op 360 px lukt dat niet zonder de SVG te wijzigen
  (nu ca. 10 px): open punt.
- Altijd op de achtergrondkleur (`.tekening-vak`), zodat labels #9A9180 4,95:1 halen.

## Componenten
Knop (`.knop`, geel), secundaire knop (`.knop-rand`), tekstlink (`.tekstlink`), eyebrow, ONTBREEKT-vak,
carrousel (geen autoplay, vegen, pijlen + teller vanaf 768), FAQ (`<details>` op papier), aanvraagformulier.

## Vormentaal
Haarlijnen in plaats van kaarten waar het kan, genummerde lijsten (01, 02 …), een cijferstrook,
één groot moment per pagina (hero). Geen verlopen, geen gloed, geen emoji-iconen, geen icoontegels.
