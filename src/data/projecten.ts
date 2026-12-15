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
    tekst: 'Het hoogste en rijkst versierde gebouw van de stad. Met luchtbogen, beelden en eeuwenoud metselwerk. Bij elke bevestiging wegen we af wat het minste schade doet. Het werk loopt nog.',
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
    tekst: 'Een groot monument met een onregelmatig dak. De leidingen volgen de lijnen van het gebouw, zodat u ze bijna niet ziet.',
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
    tekst: 'Een kleine kapel met een slanke toren. Door het gebruik van het gebouw is toch een hoog beschermingsniveau nodig (klasse II). De uitdaging: de leiding naar beneden zo laten lopen dat hij niet opvalt.',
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
    tekst: 'Een toren van ruim 45 meter tot de haan, ontworpen in klasse III. Met een bol van 45 meter hebben we op tekening bepaald waar de bliksem kan inslaan, en dus waar beveiliging moet komen.',
    beeld: buren,
    alt: 'Kerktoren in Buren',
    positie: 'center 35%',
    ontbreekt: 'oplevering en resultaat',
  },
];
