import sintJan from '../assets/fotos/project-sint-jan.jpg';
import henkenshage from '../assets/fotos/project-henkenshage.jpg';
import biezenmortel from '../assets/fotos/project-biezenmortel.jpg';
import buren from '../assets/fotos/project-buren.jpg';

/* Teksten komen uit de huidige site en de wireframes. Wat de eigenaar nog moet aanleveren staat in `ontbreekt`. */
export const projecten = [
  {
    slug: 'sint-janskathedraal',
    titel: 'Sint-Janskathedraal',
    plaats: "'s-Hertogenbosch",
    type: 'Monument',
    tekst: 'Het hoogste en meest bewerkte gebouw van de stad: hoogte, luchtbogen, beeldhouwwerk en eeuwenoud metselwerk waarin elke bevestiging een afweging is. Het werk loopt nog.',
    beeld: sintJan,
    alt: 'De Sint-Janskathedraal in \'s-Hertogenbosch',
    positie: 'center 30%',
    ontbreekt: 'omvang, planning, resultaat en quote van de opdrachtgever',
  },
  {
    slug: 'kasteel-henkenshage',
    titel: 'Kasteel Henkenshage',
    plaats: '',
    type: 'Monument',
    tekst: 'Monumentaal complex met een onregelmatige dakvorm. De leidingen volgen de bouwkundige lijnen, zodat ze in het aanzicht wegvallen.',
    beeld: henkenshage,
    alt: 'Dronebeeld van Kasteel Henkenshage in de steigers, omringd door bomen en water',
    positie: 'center',
    ontbreekt: 'plaats, jaar en resultaat',
  },
  {
    slug: 'kapel-biezenmortel',
    titel: 'Kapel Biezenmortel',
    plaats: 'Biezenmortel',
    type: 'Monument',
    tekst: 'Een kleine kapel met een slanke toren, maar met beschermingsklasse LPL II vanwege de functie van het gebouw. De uitdaging: de afgaande leiding onopvallend laten lopen.',
    beeld: biezenmortel,
    alt: 'Dronebeeld van een leien dak in Biezenmortel',
    positie: 'center',
    ontbreekt: 'jaar en resultaat',
  },
  {
    slug: 'kerktoren-buren',
    titel: 'Kerktoren Buren',
    plaats: 'Buren',
    type: 'Monument',
    tekst: 'Ontwerp klasse III. Toren van ruim 45 m tot de haan; vanginrichting bepaald met de rollende bol van 45 m, getoetst in de doorsnede.',
    beeld: buren,
    alt: 'Kerktoren in Buren',
    positie: 'center 35%',
    ontbreekt: 'oplevering en resultaat',
  },
];
