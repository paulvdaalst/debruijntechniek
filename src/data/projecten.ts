import type { ImageMetadata } from 'astro';
import sintJan from '../assets/fotos/project-sint-jan.jpg';
import henkenshage from '../assets/fotos/project-henkenshage.jpg';
import buren from '../assets/fotos/project-buren.jpg';
import gemert1 from '../assets/fotos/video-kasteel-gemert-1.jpg';
import gemert2 from '../assets/fotos/video-kasteel-gemert-2.jpg';
import gemert3 from '../assets/fotos/video-kasteel-gemert-3.jpg';
import helenaveen1 from '../assets/fotos/video-kerk-helenaveen-1.jpg';
import helenaveen2 from '../assets/fotos/video-kerk-helenaveen-2.jpg';
import helenaveen3 from '../assets/fotos/video-kerk-helenaveen-3.jpg';
import biezenmortel1 from '../assets/fotos/video-kapel-biezenmortel-1.jpg';
import biezenmortel2 from '../assets/fotos/video-kapel-biezenmortel-2.jpg';
import biezenmortel3 from '../assets/fotos/video-kapel-biezenmortel-3.jpg';
import henkenshage1 from '../assets/fotos/video-kasteel-henkenshage-1.jpg';
import henkenshage2 from '../assets/fotos/video-kasteel-henkenshage-2.jpg';
import henkenshage3 from '../assets/fotos/video-kasteel-henkenshage-3.jpg';

/*
 * Projecten ("Ons werk"). Teksten komen van de huidige site, herschreven op B1-niveau (TEKST.md).
 * Video's: eigen films van de huidige site (public/video/), stills daaruit in src/assets/fotos/video-*.
 * Wat de eigenaar nog moet aanleveren staat in `ontbreekt` en wordt op de pagina als ONTBREEKT getoond.
 */
export type Beeld = { beeld: ImageMetadata; alt: string; positie?: string };
export type Project = {
  slug: string;
  titel: string;
  plaats: string;
  type: string;
  werk: string;
  klasse?: string;
  /** Korte tekst voor kaarten en carrousel. */
  tekst: string;
  /** Het verhaal van de case: wat maakte dit gebouw lastig? */
  opgave: string[];
  /** Wat we gedaan hebben, als die informatie er is. */
  aanpak?: string[];
  beeld: ImageMetadata;
  alt: string;
  positie: string;
  video?: { src: string; poster: ImageMetadata; staand: boolean; duur: string; titel: string };
  stills?: Beeld[];
  ontbreekt: string;
};

export const projecten: Project[] = [
  {
    slug: 'sint-janskathedraal',
    titel: 'Sint-Janskathedraal',
    plaats: "'s-Hertogenbosch",
    type: 'Rijksmonument',
    werk: 'Bliksembeveiliging, werk loopt nog',
    tekst: 'Het hoogste en rijkst versierde gebouw van de stad. Met luchtbogen, beelden en eeuwenoud metselwerk. Bij elke bevestiging wegen we af wat het minste schade doet. Het werk loopt nog.',
    opgave: [
      'De Sint-Janskathedraal is het hoogste en rijkst versierde gebouw van de stad. Daardoor is het ook het moeilijkste om te beveiligen.',
      'Alles wat een monument lastig maakt, komt hier samen: de hoogte, de luchtbogen, de beelden en het eeuwenoude metselwerk. Bij elke bevestiging wegen we af wat het minste schade doet.',
      'De installatie moet aan de norm voldoen, maar het monument mag er niet op achteruitgaan. Daarom stemmen we materiaal en bevestiging af op het gebouw. En we leggen alles zo aan dat het er over tientallen jaren nog net zo bij ligt.',
    ],
    beeld: sintJan,
    alt: "De Sint-Janskathedraal in 's-Hertogenbosch",
    positie: 'center 30%',
    ontbreekt: 'film of foto\'s van het werk, omvang, planning en een quote van de opdrachtgever',
  },
  {
    slug: 'kasteel-gemert',
    titel: 'Kasteel Gemert',
    plaats: 'Gemert',
    type: 'Rijksmonument',
    werk: 'Bliksembeveiliging aangelegd bij de restauratie',
    tekst: 'Bij de restauratie van dit rijksmonument hebben we de bliksembeveiliging aangelegd. Materiaal, kleur en bevestiging passen bij het kasteel.',
    opgave: [
      'Kasteel Gemert is een rijksmonument met veel daken, torens en schoorstenen. Tijdens de restauratie stond het kasteel in de steigers. Dat was het moment om de bliksembeveiliging aan te leggen.',
      'Het ontwerp voldoet aan de norm voor bliksembeveiliging. Tegelijk moest de installatie passen bij het monument: zo min mogelijk zichtbaar en zonder schade aan het metselwerk.',
    ],
    aanpak: [
      'Leidingen over de nokken, de dakranden, de torens en de schoorstenen.',
      'Materiaal, kleur en bevestiging afgestemd op het monument.',
      'Werken vanaf de steiger en de hoogwerker, in het tempo van de restauratie.',
    ],
    beeld: gemert1,
    alt: 'Dronebeeld van het leien dak van Kasteel Gemert',
    positie: 'center',
    video: { src: '/video/kasteel-gemert.mp4', poster: gemert1, staand: false, duur: '0:56', titel: 'Film: bliksembeveiliging op Kasteel Gemert' },
    stills: [
      { beeld: gemert2, alt: 'Leiding met meetklem langs oud metselwerk' },
      { beeld: gemert3, alt: 'Leiding langs de dakrand van het kasteel, met bomen en water beneden' },
      { beeld: gemert1, alt: 'Het leien dak met dakkapellen en schoorstenen' },
    ],
    ontbreekt: 'jaar, beschermingsklasse en een quote van de opdrachtgever',
  },
  {
    slug: 'kasteel-henkenshage',
    titel: 'Kasteel Henkenshage',
    plaats: '',
    type: 'Monument',
    werk: 'Uitwendige bliksembeveiliging',
    tekst: 'Een groot monument met een onregelmatig dak. De leidingen volgen de lijnen van het gebouw, zodat u ze bijna niet ziet.',
    opgave: [
      'Kasteel Henkenshage is een groot monument met een onregelmatig dak. Er zijn veel hoeken, torentjes en verschillende dakvlakken.',
      'De leidingen volgen de lijnen van het gebouw. Zo vallen ze weg in het geheel en ziet u ze bijna niet.',
    ],
    beeld: henkenshage,
    alt: 'Dronebeeld van Kasteel Henkenshage in de steigers, omringd door bomen en water',
    positie: 'center',
    video: { src: '/video/kasteel-henkenshage.mp4', poster: henkenshage1, staand: true, duur: '0:33', titel: 'Film: bliksembeveiliging op Kasteel Henkenshage' },
    stills: [
      { beeld: henkenshage1, alt: 'Monteur met helm aan het werk op de rand van een torentje' },
      { beeld: henkenshage2, alt: 'Bevestigen van de leiding aan het metselwerk' },
      { beeld: henkenshage3, alt: 'De torenspits van het kasteel van bovenaf' },
    ],
    ontbreekt: 'plaats, jaar, beschermingsklasse en resultaat',
  },
  {
    slug: 'kapel-biezenmortel',
    titel: 'Kapel Biezenmortel',
    plaats: 'Biezenmortel',
    type: 'Monument',
    werk: 'Uitwendige bliksembeveiliging',
    klasse: 'II',
    tekst: 'Een kleine kapel met een slanke toren. Door het gebruik van het gebouw is toch een hoog beschermingsniveau nodig (klasse II). De uitdaging: de leiding naar beneden zo laten lopen dat hij niet opvalt.',
    opgave: [
      'Een kleine kapel met een slanke toren. Toch is een hoog beschermingsniveau nodig: klasse II. Dat komt niet door de grootte, maar door het gebruik van het gebouw.',
      'De uitdaging zat dus niet in de omvang. De uitdaging was de leiding naar beneden zo te laten lopen dat hij niet opvalt.',
    ],
    beeld: biezenmortel1,
    alt: 'Dronebeeld van de kapel in Biezenmortel met leien dak en slanke toren',
    positie: 'center',
    video: { src: '/video/kapel-biezenmortel.mp4', poster: biezenmortel1, staand: false, duur: '1:16', titel: 'Film: bliksembeveiliging op de kapel in Biezenmortel' },
    stills: [
      { beeld: biezenmortel2, alt: 'Het leien dak van de kapel, met het gebouw ernaast' },
      { beeld: biezenmortel3, alt: 'Het leien dak van de kapel van dichtbij' },
      { beeld: biezenmortel1, alt: 'De kapel van bovenaf, tussen de bomen' },
    ],
    ontbreekt: 'jaar, opdrachtgever en resultaat',
  },
  {
    slug: 'kerktoren-buren',
    titel: 'Kerktoren Buren',
    plaats: 'Buren',
    type: 'Monument',
    werk: 'Ontwerp bliksembeveiliging',
    klasse: 'III',
    tekst: 'Een toren van ruim 45 meter tot de haan, ontworpen in klasse III. Met een bol van 45 meter hebben we op tekening bepaald waar de bliksem kan inslaan, en dus waar beveiliging moet komen.',
    opgave: [
      'De kerktoren in Buren is ruim 45 meter hoog tot de haan. Het ontwerp is gemaakt in klasse III.',
      'We laten in gedachten een bol van 45 meter over de toren rollen. Overal waar die bol de toren raakt, kan de bliksem inslaan. Dat zijn de spits en de dakrand. Precies daar komt de beveiliging.',
      'Dat hebben we stap voor stap op de tekening gecontroleerd, op elke hoek van de toren.',
    ],
    beeld: buren,
    alt: 'Kerktoren in Buren',
    positie: 'center 35%',
    ontbreekt: 'film of foto\'s, oplevering en resultaat',
  },
  {
    slug: 'kerk-helenaveen',
    titel: 'Voormalige kerk Helenaveen',
    plaats: 'Helenaveen',
    type: 'Kerk met een nieuwe bestemming',
    werk: 'Uitwendige bliksembeveiliging',
    tekst: 'Een kerk die een nieuwe bestemming krijgt. Met zonnepanelen op het dak moest de bliksembeveiliging opnieuw worden bekeken.',
    opgave: [
      'Een voormalige kerk die een nieuwe bestemming krijgt. Dan verandert er vaak ook iets aan de buitenkant: zonnepanelen, luchtbehandeling of een extra opbouw.',
      'Elke verandering aan dak, gevel of constructie kan betekenen dat de bliksembeveiliging moet worden aangepast.',
      'De zonnepanelen moeten in het beschermde gebied liggen, op voldoende afstand van de leidingen. Lukt dat niet, dan worden ze aangesloten op de installatie.',
    ],
    beeld: helenaveen1,
    alt: 'Dronebeeld van de voormalige kerk in Helenaveen met zonnepanelen op het dak',
    positie: 'center',
    video: { src: '/video/kerk-helenaveen.mp4', poster: helenaveen1, staand: false, duur: '0:45', titel: 'Film: bliksembeveiliging op de voormalige kerk in Helenaveen' },
    stills: [
      { beeld: helenaveen2, alt: 'De kerk tussen de huizen van het dorp, van bovenaf' },
      { beeld: helenaveen3, alt: 'Het pannendak met zonnepanelen' },
      { beeld: helenaveen1, alt: 'Zonnepanelen op het dak van de kerk' },
    ],
    ontbreekt: 'jaar, nieuwe functie van het gebouw en resultaat',
  },
];
