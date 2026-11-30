import { ROUTES } from '../lib/routes.js'

/**
 * Full article bodies, written for this project. `sections` is a small
 * block model — h2/h3/p/ul/callout — so BlogPost.jsx can render real
 * headings, contextual internal links and callouts without embedding
 * markup or JSX in this data file. A paragraph/list item can be a plain
 * string, or an array of parts where a part is either a string or
 * `{ text, to }` for an inline link with natural anchor text.
 */
export const BLOG_POSTS = [
  {
    slug: 'mjop-en-verduurzamingsadvies-verschil',
    category: 'Aanpak',
    title: 'MJOP en verduurzamingsadvies voor uw bedrijfspand: wat is het verschil?',
    seoTitle: 'MJOP en verduurzamingsadvies: het verschil',
    seoDescription:
      'Een MJOP en een verduurzamingsadvies beantwoorden een andere vraag. Wat een MJOP wel en niet doet, en hoe het zich verhoudt tot verduurzaming van uw pand.',
    excerpt:
      'Een meerjarenonderhoudsplan en een verduurzamingsadvies worden vaak met elkaar verward, maar beantwoorden een andere vraag. Wat een MJOP wel en niet doet, en hoe dit zich verhoudt tot verduurzaming van uw bedrijfspand.',
    date: '12 november 2026',
    isoDate: '2026-11-12',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Heeft u al een meerjarenonderhoudsplan (MJOP) voor uw bedrijfspand, dan is een logische vraag: heeft een apart verduurzamingsadvies dan nog zin? Of omgekeerd: moet u eerst een MJOP laten opstellen voordat u aan verduurzaming kunt beginnen? Beide vragen komen voort uit hetzelfde misverstand, namelijk dat een MJOP en een verduurzamingsadvies hetzelfde zouden zijn. Dat zijn ze niet.',
        ],
      },
      { type: 'h2', text: 'Wat is een MJOP?' },
      {
        type: 'p',
        parts: [
          'Een meerjarenonderhoudsplan brengt in kaart welk onderhoud en welke vervanging van bouwdelen en installaties de komende jaren nodig zijn, en wanneer. Denk aan het schilderwerk van de gevel, de levensduur van de dakbedekking, of het moment waarop een verwarmingsinstallatie technisch aan vervanging toe is. De planperiode verschilt per opdrachtgever en pand, maar een MJOP kijkt doorgaans meerdere jaren vooruit en wordt na een aantal jaren geactualiseerd, omdat de werkelijke staat van een pand kan afwijken van de eerdere inschatting.',
        ],
      },
      {
        type: 'p',
        parts: [
          'De technische basis van een MJOP is meestal een conditiemeting: een manier om de staat van bouw- en installatiedelen objectief vast te leggen, vaak volgens de NEN 2767-methodiek. Daarbij wordt per bouwdeel een conditiescore bepaald, die vervolgens de basis vormt voor de onderhoudsplanning. Dit is sectorbrede achtergrondinformatie over hoe een MJOP doorgaans wordt opgebouwd, geen beschrijving van hoe SMV Advies zelf werkt. SMV Advies stelt namelijk geen MJOP op (zie hieronder).',
        ],
      },
      { type: 'h2', text: 'Waarin een verduurzamingsadvies verschilt' },
      {
        type: 'p',
        parts: [
          'Een MJOP gaat over onderhoud en vervanging: wat moet er gebeuren om het pand in stand te houden? Een verduurzamingsadvies stelt een andere vraag: welke maatregelen verlagen het energiegebruik, verbeteren het comfort of verlagen de energiekosten, en in welke volgorde is dat voor úw pand het meest logisch? Dat kan gaan om isolatie, installaties, opwek of gedrag: onderwerpen die in een MJOP meestal niet of maar zijdelings aan de orde komen, omdat een MJOP primair kijkt naar de staat van wat er al is, niet naar wat er anders of beter zou kunnen.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Dat onderscheid is ook precies waarom de twee documenten elkaar aanvullen in plaats van vervangen. Een MJOP zegt bijvoorbeeld dat het dak van uw bedrijfshal binnen enkele jaren aan vervanging toe is. Een verduurzamingsadvies voegt daar de vraag aan toe of dat vervangingsmoment ook het logische moment is om de dakisolatie te verbeteren. Zie ook ons artikel over ',
          { text: 'dakisolatie voor uw bedrijfspand', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '. Zonder die koppeling loopt u het risico dat onderhoud en verduurzaming los van elkaar worden gepland, terwijl ze vaak juist in elkaars verlengde liggen.',
        ],
      },
      { type: 'h2', text: 'Heeft u al een MJOP? Dan sluit een advies erop aan' },
      {
        type: 'p',
        parts: [
          'Heeft u voor uw bedrijfspand al een MJOP, dan is dat waardevolle input: het geeft al zicht op geplande onderhouds- en vervangingsmomenten. Een verduurzamingsadvies kijkt dan vooral naar de vraag welke verduurzamingsmaatregelen daar logisch op aansluiten, en welke zelfstandig interessant genoeg zijn om niet op een onderhoudsmoment te wachten. Dat is ook de reden dat wij, net als toegelicht in onze ',
          { text: 'werkwijze', to: ROUTES.werkwijze },
          ', zelf geen MJOP opstellen: dat is een ander vakgebied, met een andere insteek.',
        ],
      },
      { type: 'h2', text: 'Heeft u nog geen MJOP? Dan heeft een advies alsnog zin' },
      {
        type: 'p',
        parts: [
          'Andersom geldt ook: het ontbreken van een MJOP is geen reden om verduurzaming uit te stellen. Een verduurzamingsadvies begint bij het pand en het energiegebruik zoals dat nu is, en geeft op basis daarvan een prioritering van maatregelen. Zie ook ons artikel over ',
          { text: 'waar u als ondernemer het beste kunt beginnen', to: ROUTES.blogPost('verduurzamen-bedrijfspand-waar-begin-je') },
          '. Een MJOP is dus geen voorwaarde voor een zinvol verduurzamingsadvies, al kan het de onderhoudskant van het verhaal wel completer maken op het moment dat u die alsnog laat opstellen.',
        ],
      },
      { type: 'h2', text: 'Hoe dit samenkomt in een SMV-traject' },
      {
        type: 'callout',
        text: [
          'Onze ',
          { text: 'pakketten', to: ROUTES.pakketten },
          ' richten zich altijd op verduurzaming, niet op het opstellen van een MJOP. Heeft u al een MJOP, geef dat gerust aan: dan nemen we de geplande onderhoudsmomenten mee in de afweging welke verduurzamingsmaatregelen op welk moment het meest logisch zijn.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Een MJOP en een verduurzamingsadvies beantwoorden een andere vraag: het ene gaat over in stand houden, het andere over verbeteren. Heeft u beide, dan versterken ze elkaar. Heeft u er maar één, dan is dat geen belemmering om met de andere te beginnen. Twijfelt u wat voor uw bedrijfspand in de Hoeksche Waard de logische volgende stap is? Bekijk ook de veelgemaakte ',
          { text: 'valkuilen bij het verduurzamen van een bedrijfspand', to: ROUTES.blogPost('veelgemaakte-fouten-verduurzamen-bedrijfspand') },
          '.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Benieuwd hoe verduurzaming voor uw bedrijfspand eruitziet, met of zonder bestaand MJOP? Onze gratis energie-indicatie geeft een eerste, vrijblijvend beeld.',
    },
  },
  {
    slug: 'veelgemaakte-fouten-verduurzamen-bedrijfspand',
    category: 'Inzicht',
    title: '7 veelgemaakte fouten bij het verduurzamen van een bedrijfspand',
    seoTitle: '7 fouten bij het verduurzamen van uw pand',
    seoDescription:
      'Verduurzamen van een bedrijfspand gaat vaak mis door de volgorde, niet door de techniek. Zeven veelgemaakte fouten en hoe u ze voorkomt.',
    excerpt:
      'Verduurzamen van een bedrijfspand gaat vaak mis door de volgorde, niet door de techniek. Zeven fouten die ondernemers in de praktijk het vaakst maken, en hoe u ze voorkomt.',
    date: '29 oktober 2026',
    isoDate: '2026-10-29',
    readTime: '7 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'De meeste ondernemers die hun bedrijfspand willen verduurzamen, maken geen technische fout. De installatie die ze kiezen werkt, de isolatie die ze aanbrengen isoleert. Waar het vaker misgaat, is in de volgorde en de voorbereiding: een maatregel die op zichzelf goed is, maar op het verkeerde moment of zonder het juiste inzicht wordt uitgevoerd. Dit zijn zeven fouten die we in de praktijk het vaakst tegenkomen.',
        ],
      },
      { type: 'h2', text: '1. Beginnen bij een maatregel in plaats van bij inzicht' },
      {
        type: 'p',
        parts: [
          'Een leverancier belt over zonnepanelen, een installateur wijst op een warmtepomp: het is verleidelijk om met die maatregel te beginnen. Maar zonder eerst te weten waar de energie in uw pand naartoe gaat, is niet te zeggen of dat ook de maatregel is die het meeste oplevert. Zie voor een praktische aanpak ons artikel over ',
          { text: 'waar u als ondernemer het beste kunt beginnen', to: ROUTES.blogPost('verduurzamen-bedrijfspand-waar-begin-je') },
          '.',
        ],
      },
      { type: 'h2', text: '2. De verkeerde volgorde aanhouden' },
      {
        type: 'p',
        parts: [
          'Eerst een nieuwe installatie kiezen en pas daarna naar de isolatie kijken (of andersom), zonder te kijken of dat voor uw pand wel de logische volgorde is, kan ervoor zorgen dat een investering niet optimaal aansluit op de rest van het pand. Een warmtepomp die wordt gedimensioneerd vóór een isolatieverbetering, kan achteraf te groot of te klein blijken. Welke volgorde voor uw situatie logisch is, leest u in ons artikel over ',
          { text: 'isoleren of eerst de installatie aanpakken', to: ROUTES.blogPost('bedrijfspand-isoleren-of-installatie-eerst') },
          '.',
        ],
      },
      { type: 'h2', text: '3. Subsidie en fiscaal voordeel pas achteraf checken' },
      {
        type: 'p',
        parts: [
          'Bij veel regelingen moet u een subsidie of fiscaal voordeel aanvragen vóórdat u een verplichting aangaat bij een leverancier of installateur. Achteraf is dat bij meerdere regelingen simpelweg niet meer mogelijk. Wie eerst tekent en pas daarna gaat uitzoeken welke regelingen van toepassing zijn, loopt dat voordeel dan ook mis. Meer hierover leest u in ons overzicht van ',
          { text: 'EIA, ISDE en SDE++', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: '4. Geen rekening houden met de beschikbare netcapaciteit' },
      {
        type: 'p',
        parts: [
          'Een warmtepomp, laadpalen of een groter zonnepanelenveld vragen meer capaciteit van uw elektriciteitsaansluiting. Pas bij de uitvoering ontdekken dat een zwaardere aansluiting nodig is, en dat die aanvraag in een congestiegebied op een wachtlijst kan belanden, kost onnodig tijd. Voor de situatie in onze eigen regio leest u meer in ons artikel over ',
          { text: 'netcongestie in de Hoeksche Waard', to: ROUTES.blogPost('netcongestie-hoeksche-waard') },
          '.',
        ],
      },
      { type: 'h2', text: '5. Ventilatie over het hoofd zien' },
      {
        type: 'p',
        parts: [
          'Ventilatie krijgt in verduurzamingsplannen vaak weinig aandacht, terwijl het zowel een wettelijke eis is als een plek waar energie kan worden bespaard. Een ventilatiesysteem dat niet is afgestemd op het werkelijke gebruik van het pand, kan onnodig energie verbruiken zonder dat dit opvalt. Zie ons artikel over ',
          { text: 'ventilatie in uw bedrijfspand', to: ROUTES.blogPost('ventilatie-in-uw-bedrijfspand') },
          ' voor de eisen en de besparingsmogelijkheden.',
        ],
      },
      { type: 'h2', text: '6. Aannemen dat nieuw altijd beter is dan bestaand' },
      {
        type: 'p',
        parts: [
          'Een bestaande installatie vervangen voelt als vooruitgang, maar is niet altijd de beste investering. Functioneert de huidige installatie nog goed en sluit die aan op het gebruik van het pand, dan kan vervangen juist een onnodige kostenpost zijn. Of een alternatief zoals een warmtepomp voor uw situatie verstandig is, hangt af van het gebouw, de warmtevraag en de bestaande installatie. Zie ',
          { text: 'wanneer een warmtepomp een verstandige keuze is', to: ROUTES.blogPost('warmtepomp-bedrijfspand-verstandige-keuze') },
          '.',
        ],
      },
      { type: 'h2', text: '7. De bouwkundige staat van het pand niet laten meewegen' },
      {
        type: 'p',
        parts: [
          'Een installatiekeuze maken zonder te weten hoe het pand er bouwkundig voor staat, is als een nieuwe motor inbouwen zonder naar de carrosserie te kijken. Warmteverlies via gevel, dak, vloer of beglazing beïnvloedt direct welke installatie wel of niet logisch is. Waarom dit vooraf beoordelen zoveel uitmaakt, leest u in ons artikel over ',
          { text: 'bouwkundige beoordeling vóór verduurzaming', to: ROUTES.blogPost('bouwkundige-beoordeling-voor-verduurzaming') },
          '.',
        ],
      },
      {
        type: 'callout',
        title: 'Eén gemene deler',
        text: 'Alle zeven fouten hierboven ontstaan niet door een slechte maatregel, maar door een maatregel zonder voldoende inzicht vooraf. Dat inzicht is precies waar een QuickScan of Premium-analyse mee begint.',
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'De meeste van deze fouten zijn eenvoudig te voorkomen, zodra u weet dat ze bestaan. Begin daarom niet bij de maatregel die het hardst wordt aangeboden, maar bij inzicht in uw eigen pand: energiegebruik, bouwkundige staat, installaties en de volgorde waarin dat voor uw situatie het meest logisch is.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u voorkomen dat u een van deze fouten maakt? Onze gratis energie-indicatie geeft een eerste, vrijblijvend beeld van waar u voor uw pand het beste kunt beginnen.',
    },
  },
  {
    slug: 'bouwkundige-beoordeling-voor-verduurzaming',
    category: 'Aanpak',
    title: 'Waarom een bouwkundige beoordeling vóór verduurzaming het verschil maakt',
    seoTitle: 'Bouwkundige beoordeling vóór verduurzaming',
    seoDescription:
      'Een installatie kiezen zonder de bouwkundige staat van uw pand te kennen, is gokken. Wat een bouwkundige beoordeling inhoudt en waarom die eerst komt.',
    excerpt:
      'Een installatie kiezen zonder de bouwkundige staat van uw pand te kennen, is gokken met een investering. Wat een bouwkundige beoordeling inhoudt, en waarom dit vóór verduurzaming een logische stap is.',
    date: '15 oktober 2026',
    isoDate: '2026-10-15',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Bij verduurzaming gaat de aandacht al snel naar installaties: een warmtepomp, zonnepanelen, nieuwe verlichting. Minder vaak krijgt de vraag aandacht die daar eigenlijk aan voorafgaat: in welke bouwkundige staat verkeert het pand zelf? Die vraag bepaalt mede of een installatiekeuze logisch is, en wat daarvan het effect zal zijn.',
        ],
      },
      { type: 'h2', text: 'Wat een bouwkundige beoordeling inhoudt' },
      {
        type: 'p',
        parts: [
          'Een bouwkundige beoordeling brengt de staat van de belangrijkste onderdelen van het pand in kaart: gevel, dak, vloer en beglazing, en de manier waarop deze onderdelen samen bijdragen aan warmteverlies of -behoud. Daarbij wordt gekeken naar wat er daadwerkelijk aanwezig is en in welke staat dat verkeert. Aannames op basis van alleen het bouwjaar zijn niet genoeg, want twee panden uit dezelfde periode kunnen door eerdere verbouwingen of onderhoud bouwkundig behoorlijk verschillen.',
        ],
      },
      { type: 'h2', text: 'Waarom dit vóór een installatiekeuze relevant is' },
      {
        type: 'p',
        parts: [
          'Een installatie wordt gedimensioneerd op de warmtevraag van het pand. Is die warmtevraag hoog door een slecht geïsoleerde gebouwschil, dan vraagt dat een andere, vaak grotere en duurdere installatie dan bij een goed geïsoleerd pand. Daarom is de volgorde waarin u isolatie en installatie beoordeelt niet willekeurig: zie ook ons artikel over ',
          { text: 'isoleren of eerst de installatie aanpakken', to: ROUTES.blogPost('bedrijfspand-isoleren-of-installatie-eerst') },
          '. Een bouwkundige beoordeling geeft u het inzicht om die afweging te maken vóórdat u een installatie vastlegt, niet pas daarna.',
        ],
      },
      { type: 'h2', text: 'Welke onderdelen komen aan bod' },
      {
        type: 'p',
        parts: ['In de praktijk gaat het meestal om dezelfde vier bouwdelen, aangevuld met de aanwezige installaties:'],
      },
      {
        type: 'ul',
        items: [
          'Gevel (spouwmuur): vaak een van de grootste warmteverliezers bij een onvoldoende geïsoleerde spouw.',
          'Dak: zie ook ons artikel over dakisolatie voor de details hierover.',
          'Vloer of bodem: vooral relevant bij onverwarmde kruipruimtes of een pand zonder vloerisolatie.',
          'Beglazing: enkel glas of verouderd dubbel glas laat aanzienlijk meer warmte door dan moderne beglazing.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Voor de gevel en het dak geldt bovendien dat de maatregel vaak het meest logisch is op een moment dat er toch al onderhoud of vervanging gepland staat. Zie ons artikel over ',
          { text: 'dakisolatie voor uw bedrijfspand', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: 'Wat een bouwkundige beoordeling niet is' },
      {
        type: 'p',
        parts: [
          'Een bouwkundige beoordeling in het kader van verduurzaming is geen formele bouwkundige keuring en geen constructieve veiligheidsinspectie. Het doel is niet om de constructieve staat van het pand te certificeren, maar om te begrijpen hoe de gebouwschil bijdraagt aan het energiegebruik, zodat verduurzamingsmaatregelen daarop kunnen worden afgestemd. Voor een formele keuring of certificering is een andere, gespecialiseerde partij nodig.',
        ],
      },
      { type: 'h2', text: 'Hoe dit in een SMV-traject past' },
      {
        type: 'callout',
        text: [
          'Een gedetailleerde bouwkundige en installatietechnische analyse, op basis van een fysieke opname van uw pand, maakt onderdeel uit van het ',
          { text: 'Premium Pakket', to: ROUTES.pakketten },
          '. Zo weet u, vóórdat u in een installatie investeert, waar uw pand bouwkundig staat en wat dat betekent voor de maatregelen die daarna volgen.',
        ],
      },
      { type: 'h2', text: 'Verschillende panden, verschillende uitgangssituatie' },
      {
        type: 'p',
        parts: [
          'In de Hoeksche Waard lopen de bouwperiodes van bedrijfspanden flink uiteen: van oudere winkelpanden in de dorpskernen tot recentere bedrijfshallen op de lokale bedrijventerreinen. Dat verschil in bouwperiode en eerdere verbouwingen is precies de reden dat een bouwkundige beoordeling per pand wordt gedaan, niet op basis van een algemene inschatting voor "panden uit die tijd".',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Een installatie kiezen zonder de bouwkundige staat van uw pand te kennen, betekent dat u een deel van de onderbouwing mist. Begin daarom bij het pand zelf, en bepaal van daaruit welke installatie en welke volgorde van maatregelen logisch zijn.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u eerst een globaal beeld voordat u een bouwkundige beoordeling overweegt? Onze gratis energie-indicatie geeft een eerste, vrijblijvend startpunt.',
    },
  },
  {
    slug: 'verduurzamingsmaatregelen-bedrijfspand',
    category: 'Inzicht',
    title: 'Welke verduurzamingsmaatregelen leveren bij een bedrijfspand echt iets op?',
    seoTitle: 'Welke verduurzamingsmaatregelen lonen?',
    seoDescription:
      'Isolatie, zonnepanelen, een warmtepomp: de lijst is lang. Zo bepaalt u welke verduurzamingsmaatregelen voor uw bedrijfspand echt iets opleveren.',
    excerpt:
      'Isolatie, zonnepanelen, een warmtepomp: de lijst met mogelijke verduurzamingsmaatregelen is lang. Hoe u bepaalt welke maatregelen voor uw eigen bedrijfspand daadwerkelijk iets opleveren.',
    date: '21 september 2026',
    isoDate: '2026-09-21',
    readTime: '7 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Als ondernemer krijgt u al snel een lange lijst met mogelijke verduurzamingsmaatregelen: isoleren, zonnepanelen, ledverlichting, een warmtepomp, ventilatie aanpassen, verwarming vervangen, energie anders regelen. Maar welke maatregelen leveren voor uw bedrijfspand daadwerkelijk iets op? Er is geen algemene lijst met maatregelen die voor ieder pand hetzelfde werkt: de waarde van een maatregel hangt af van het gebouw, het energiegebruik, de investering en de manier waarop het pand wordt gebruikt.',
        ],
      },
      { type: 'h2', text: 'Kijk eerst waar de energie naartoe gaat' },
      {
        type: 'p',
        parts: [
          'Een maatregel heeft pas zin als die aansluit op het werkelijke energiegebruik. Daarom is het belangrijk om eerst te begrijpen waar energie wordt gebruikt. Bij het ene bedrijf ligt de nadruk op verwarming, bij een ander bedrijf kunnen verlichting, ventilatie, koeling of een productieproces een grotere rol spelen. Een maatregel kiezen zonder dat inzicht kan ervoor zorgen dat u investeert op een plek waar relatief weinig te winnen valt.',
        ],
      },
      { type: 'h2', text: 'Kijk niet alleen naar energiebesparing' },
      {
        type: 'p',
        parts: [
          'Energiebesparing is belangrijk, maar het is niet het enige criterium. Een ondernemer moet ook kijken naar de investering en de praktische gevolgen: een maatregel kan technisch interessant zijn, maar bijvoorbeeld lastig uitvoerbaar tijdens de bedrijfsvoering. Daarom is het nuttig om maatregelen op meerdere punten te beoordelen.',
        ],
      },
      { type: 'h3', text: '1. Energie-effect' },
      {
        type: 'p',
        parts: [
          'Hoeveel invloed heeft de maatregel op het energiegebruik? Dat hoeft niet altijd exact vooraf te worden vastgesteld om een eerste prioriteit te bepalen, maar er moet wel een onderbouwde inschatting worden gemaakt. Een maatregel die nauwelijks invloed heeft op het energiegebruik, krijgt mogelijk minder prioriteit dan een maatregel die een belangrijk onderdeel van het energiegebruik aanpakt.',
        ],
      },
      { type: 'h3', text: '2. Investering' },
      {
        type: 'p',
        parts: [
          'Daarna kijkt u naar de benodigde investering. Een relatief kleine maatregel kan interessant zijn als deze eenvoudig uitvoerbaar is en duidelijk aansluit bij het gebruik van het pand. Een grotere investering vraagt om een andere afweging: dan wilt u vooraf beter begrijpen wat de maatregel oplevert en welke andere maatregelen ermee samenhangen.',
        ],
      },
      { type: 'h3', text: '3. Technische haalbaarheid' },
      {
        type: 'p',
        parts: [
          'Niet iedere maatregel past technisch in ieder pand. Bij isolatie moet bijvoorbeeld worden gekeken naar de bestaande constructie, zie ook ons artikel over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '. Bij een warmtepomp gaat het om de warmtebehoefte en het afgiftesysteem, zoals beschreven in ons artikel over ',
          { text: 'de warmtepomp in het mkb', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          '. Bij zonnepanelen spelen dak, constructie, ligging en beschikbare ruimte een rol. Technische haalbaarheid moet daarom onderdeel zijn van de beoordeling.',
        ],
      },
      { type: 'h3', text: '4. Gebruik van het pand' },
      {
        type: 'p',
        parts: [
          'Een maatregel kan financieel interessant lijken, maar toch minder geschikt zijn als het gebruik van het gebouw verandert. Verwacht u bijvoorbeeld binnen enkele jaren te verbouwen, uit te breiden of te verhuizen, dan kan dat invloed hebben op de prioriteit. Daarom moet verduurzaming aansluiten bij de plannen van het bedrijf.',
        ],
      },
      { type: 'h3', text: '5. Het juiste moment' },
      {
        type: 'p',
        parts: [
          'Sommige maatregelen zijn vooral logisch wanneer er toch al onderhoud of vervanging gepland staat. Wordt een dak bijvoorbeeld binnenkort vervangen, dan kan dat een logisch moment zijn om ook naar de isolatie te kijken. Hetzelfde geldt voor installaties die het einde van hun technische levensduur bereiken. Het beste moment om een maatregel uit te voeren is daarom niet altijd vandaag.',
        ],
      },
      { type: 'h2', text: 'Kijk naar combinaties' },
      {
        type: 'p',
        parts: [
          'Maatregelen kunnen elkaar beïnvloeden. Een verbetering van de gebouwschil kan bijvoorbeeld gevolgen hebben voor de benodigde verwarmingscapaciteit, en een andere regeling kan invloed hebben op het energiegebruik van een installatie. Daarom is het belangrijk om maatregelen niet uitsluitend afzonderlijk te beoordelen, maar ook naar de onderlinge volgorde te kijken.',
        ],
      },
      { type: 'h2', text: 'Wat levert echt iets op?' },
      {
        type: 'p',
        parts: [
          'De vraag "wat levert echt iets op?" betekent dus niet alleen: "welke maatregel bespaart de meeste energie?" De betere vraag is: "welke maatregel levert in mijn bedrijfspand een goede combinatie op van energie-effect, investering, haalbaarheid en het juiste moment?" Dat antwoord kan per pand behoorlijk verschillen.',
        ],
      },
      { type: 'h2', text: 'Een prioriteitenlijst werkt beter dan een boodschappenlijst' },
      {
        type: 'p',
        parts: [
          'Een goed verduurzamingsplan hoeft niet uit tien maatregelen te bestaan die allemaal tegelijk moeten worden uitgevoerd. Het kan juist overzichtelijker zijn om onderscheid te maken tussen:',
        ],
      },
      {
        type: 'ul',
        items: [
          'Nu doen: maatregelen die logisch, haalbaar en passend zijn.',
          'Later meenemen: maatregelen die beter aansluiten bij gepland onderhoud, vervanging of een toekomstige verbouwing.',
          'Eerst onderzoeken: maatregelen waarvan de haalbaarheid of het effect nog niet voldoende duidelijk is.',
          'Voorlopig niet doen: maatregelen die op dit moment onvoldoende aansluiten bij het pand, het gebruik of de investering.',
        ],
      },
      {
        type: 'p',
        parts: ['Zo ontstaat een plan waar u als ondernemer daadwerkelijk iets aan heeft.'],
      },
      { type: 'h2', text: 'Eerst bepalen wat verstandig is' },
      {
        type: 'p',
        parts: [
          'Verduurzamen gaat uiteindelijk niet om zo veel mogelijk maatregelen uitvoeren. Het gaat erom dat u de juiste maatregelen op het juiste moment kiest. Daarom is inzicht in het pand en het energiegebruik een belangrijke eerste stap. Pas daarna kunt u bepalen waar investeren zinvol is en welke maatregelen nog even kunnen wachten. Op ',
          { text: 'onze werkwijze-pagina', to: ROUTES.werkwijze },
          ' ziet u hoe we die afweging stap voor stap doorlopen.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Benieuwd welke maatregelen voor uw bedrijfspand het meest opleveren? Met onze gratis energie-indicatie krijgt u snel een eerste beeld van de kansen in uw pand.',
    },
  },
  {
    slug: 'warmtepomp-bedrijfspand-verstandige-keuze',
    category: 'Installaties',
    title: 'Een warmtepomp in een bedrijfspand: wanneer is het een verstandige keuze?',
    seoTitle: 'Warmtepomp in een bedrijfspand: wel verstandig?',
    seoDescription:
      'Een warmtepomp is niet voor elk bedrijfspand de juiste keuze. De warmtevraag, het gebouw en het gebruik bepalen of het verstandig is.',
    excerpt:
      'Een warmtepomp is niet voor elk bedrijfspand automatisch de juiste keuze. Waarom de warmtevraag, het gebouw, de bestaande installatie en het gebruik van het pand bepalen of een warmtepomp verstandig is.',
    date: '17 september 2026',
    isoDate: '2026-09-17',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Een warmtepomp kan een interessante manier zijn om een bedrijfspand anders te verwarmen, maar een warmtepomp is geen automatische oplossing voor ieder gebouw. Of het verstandig is, hangt af van de warmtevraag, het gebouw, de bestaande installatie en de manier waarop het pand wordt gebruikt. Daarom is de vraag niet alleen of een warmtepomp technisch mogelijk is: de belangrijkere vraag is of de combinatie van gebouw, installatie en gebruik ervoor zorgt dat een warmtepomp in uw situatie logisch is.',
        ],
      },
      { type: 'h2', text: 'Hoe wordt het pand gebruikt?' },
      {
        type: 'p',
        parts: [
          'Begin bij het gebruik van het gebouw. Welke ruimtes worden verwarmd, hoeveel uur per dag, en welke temperaturen zijn nodig? Zijn er ruimtes die alleen tijdens bepaalde werktijden worden gebruikt? Een bedrijfspand met kantoren vraagt iets anders dan een werkplaats, bedrijfshal, magazijn of productieomgeving. Ook kan het zijn dat niet het hele pand dezelfde verwarmingsbehoefte heeft, daarom is het belangrijk om niet alleen naar het totale vloeroppervlak te kijken.',
        ],
      },
      { type: 'h2', text: 'Is het gebouw geschikt?' },
      {
        type: 'p',
        parts: [
          'Een warmtepomp werkt anders dan veel traditionele verwarmingsinstallaties. Daarom moet worden gekeken naar de warmtebehoefte van het gebouw en de manier waarop warmte wordt afgegeven. De isolatie speelt daarbij een rol: een gebouw met veel warmteverlies kan een hogere warmtevraag hebben, wat gevolgen kan hebben voor de benodigde capaciteit en de manier waarop het verwarmingssysteem wordt ingericht. Dit betekent niet dat een warmtepomp in een minder goed geïsoleerd pand per definitie onmogelijk is, wel kan de situatie anders uitpakken dan bij een goed geïsoleerd gebouw. Meer over de rol van de bouwkundige schil leest u in ons artikel over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: 'Kijk naar het afgiftesysteem' },
      {
        type: 'p',
        parts: [
          'Ook de bestaande verwarming is belangrijk: denk aan radiatoren, vloerverwarming of andere vormen van warmteafgifte. Een warmtepomp levert warmte op een andere manier dan een traditionele cv-installatie, dus de bestaande installatie moet worden beoordeeld op geschiktheid voor de gewenste situatie. Soms kan een bestaande installatie worden gebruikt, soms zijn aanpassingen nodig. Dat moet vooraf worden onderzocht.',
        ],
      },
      { type: 'h2', text: 'Wat is de bestaande installatie?' },
      {
        type: 'p',
        parts: [
          'Een warmtepomp staat bovendien niet op zichzelf. Kijk ook naar de leeftijd en staat van de huidige installatie: moet een verwarmingsinstallatie toch vervangen worden, dan kan dat een logisch moment zijn om alternatieven te onderzoeken. Functioneert een bestaande installatie echter nog goed, dan moet de investering in een nieuw systeem wel in verhouding staan tot het verwachte voordeel.',
        ],
      },
      { type: 'h2', text: 'Hoeveel ruimte is beschikbaar?' },
      {
        type: 'p',
        parts: [
          'Bij een bedrijfspand moet u ook praktisch kijken. Waar komen de benodigde onderdelen, is er voldoende technische ruimte, en waar kan een buitenunit worden geplaatst als die nodig is? Zijn er beperkingen door het gebouw of de omgeving? Techniek kan op papier passen, maar in de praktijk moet het ook uitvoerbaar zijn.',
        ],
      },
      { type: 'h2', text: 'Wat betekent het voor de bedrijfsvoering?' },
      {
        type: 'p',
        parts: [
          'Een verduurzamingsmaatregel mag de bedrijfsvoering niet onnodig verstoren. Bij een kantoor kan de situatie anders zijn dan bij een werkplaats of productiebedrijf waar installaties continu moeten blijven functioneren. Daarom moet ook worden gekeken naar het moment van uitvoering en eventuele tijdelijke gevolgen.',
        ],
      },
      { type: 'h2', text: 'Maak eerst de technische en financiële afweging' },
      {
        type: 'p',
        parts: [
          'Een warmtepomp kan interessant zijn, maar de investering moet passen bij het gebouw en het gebruik. Daarbij kunt u onder meer kijken naar:',
        ],
      },
      {
        type: 'ul',
        items: [
          'het huidige energiegebruik',
          'de warmtevraag',
          'het isolatieniveau',
          'de bestaande warmteafgifte',
          'de staat van de huidige installatie',
          'de beschikbare ruimte',
          'de verwachte investering',
          'het onderhoud',
          'de gebruiksduur van het pand',
          'geplande verbouwingen of vervangingen',
        ],
      },
      {
        type: 'p',
        parts: ['Op basis daarvan kunt u bepalen of verder onderzoek naar een warmtepomp zinvol is.'],
      },
      { type: 'h2', text: 'Een warmtepomp is geen doel op zichzelf' },
      {
        type: 'p',
        parts: [
          'Het doel van verduurzaming is niet om een specifieke techniek in een gebouw te krijgen, maar om het energiegebruik en de installatie van het pand op een verstandige manier te verbeteren. Soms past daar een warmtepomp bij, soms is eerst een andere maatregel logischer, en soms is het verstandiger om nog even te wachten. Daarom is het verstandig om eerst de situatie van het bedrijfspand in kaart te brengen en daarna pas een keuze voor een installatie te maken, zoals ook beschreven in ons artikel over ',
          { text: 'welke verduurzamingsmaatregelen echt iets opleveren', to: ROUTES.blogPost('verduurzamingsmaatregelen-bedrijfspand') },
          '.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten of een warmtepomp voor uw bedrijfspand interessant is? Onze gratis energie-indicatie geeft een eerste beeld van de mogelijkheden.',
    },
  },
  {
    slug: 'verduurzamen-bedrijfspand-waar-begin-je',
    category: 'Aanpak',
    title: 'Verduurzamen van een bedrijfspand: waar begin je als ondernemer?',
    seoTitle: 'Bedrijfspand verduurzamen: waar begin je?',
    seoDescription:
      'Verduurzamen van een bedrijfspand: waar begin je, en is het verplicht? Een praktische aanpak in zeven stappen, van energiegebruik tot planning.',
    excerpt:
      'Verduurzamen van een bedrijfspand roept al snel de vraag op waar u moet beginnen. Een praktische aanpak in zeven stappen, van inzicht in het energiegebruik tot een realistische planning voor de komende jaren.',
    date: '13 september 2026',
    isoDate: '2026-09-13',
    readTime: '7 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'U weet dat u iets met verduurzaming van uw bedrijfspand wilt doen, maar waar begint u? Voor veel ondernemers is dat juist het lastige deel: er zijn veel mogelijke maatregelen, en iedere leverancier vertelt vanuit zijn eigen vakgebied wat interessant is. Zonnepanelen, isolatie, een warmtepomp, verlichting, ventilatie of een nieuwe installatie: het kan allemaal relevant zijn, maar dat betekent niet dat alles tegelijk moet gebeuren. Een goede aanpak begint daarom niet met een maatregel. Die begint met inzicht.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Is verduurzamen van uw bedrijfspand verplicht? Dat hangt af van het energieverbruik van het pand. Meer daarover leest u in ons artikel over ',
          { text: 'de energiebesparingsplicht', to: ROUTES.blogPost('energiebesparingsplicht-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: '1. Kijk eerst naar hoe u het pand gebruikt' },
      {
        type: 'p',
        parts: [
          'Een bedrijfspand wordt niet op dezelfde manier gebruikt als een woning. Misschien staat een deel van het pand regelmatig leeg, zijn er grote productie- of opslagruimtes, wordt alleen een kantoor verwarmd, of juist het hele gebouw. Ook openingstijden en werktijden zijn belangrijk: een maatregel die interessant is voor een pand dat vijf dagen per week intensief wordt gebruikt, kan een andere uitkomst hebben bij een gebouw dat maar beperkt wordt gebruikt. Begin daarom met de vraag hoe het pand daadwerkelijk wordt gebruikt.',
        ],
      },
      { type: 'h2', text: '2. Breng het huidige energiegebruik in beeld' },
      {
        type: 'p',
        parts: [
          'Daarna is het belangrijk om te weten waar energie wordt gebruikt. Kijk naar gas en elektriciteit, maar ook naar de installaties en processen die daarvoor verantwoordelijk zijn. Een hoog energiegebruik zegt op zichzelf nog niet waar de oplossing ligt: het kan bijvoorbeeld komen door verwarming, ventilatie, verlichting, productieprocessen of een combinatie daarvan. Het doel is om eerst te begrijpen waar de belangrijkste energievraag vandaan komt.',
        ],
      },
      { type: 'h2', text: '3. Bekijk het gebouw' },
      {
        type: 'p',
        parts: [
          'Vervolgens kijkt u naar de bouwkundige kant van het pand. Hoe is het dak geïsoleerd, hoe zit het met gevels, ramen en deuren, en zijn er duidelijke plekken waar warmte verloren gaat? Meer hierover leest u in ons artikel over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '. Ook de staat van het pand is relevant: staat er toch al een renovatie of verbouwing gepland, dan kan dat een logisch moment zijn om verduurzaming mee te nemen. Dat kan invloed hebben op de volgorde van maatregelen.',
        ],
      },
      { type: 'h2', text: '4. Beoordeel de installaties' },
      {
        type: 'p',
        parts: [
          'Kijk daarna naar verwarming, koeling, ventilatie, verlichting en andere relevante installaties. Hoe oud zijn ze, hoe worden ze geregeld, en zijn ze aangepast aan het huidige gebruik van het gebouw? Een installatie die technisch nog werkt, hoeft niet automatisch de beste keuze te zijn voor de komende jaren. Andersom is vervangen ook niet automatisch verstandig als de bestaande installatie nog goed aansluit op het gebouw en gebruik.',
        ],
      },
      { type: 'h2', text: '5. Maak onderscheid tussen mogelijk en verstandig' },
      {
        type: 'p',
        parts: [
          'Dit is een belangrijk verschil: een maatregel kan technisch uitvoerbaar zijn zonder dat het voor uw bedrijfspand direct een logische investering is. Daarom is het nuttig om maatregelen naast elkaar te zetten. Zie ook ons artikel over ',
          { text: 'welke verduurzamingsmaatregelen echt iets opleveren', to: ROUTES.blogPost('verduurzamingsmaatregelen-bedrijfspand') },
          ', bijvoorbeeld op:',
        ],
      },
      {
        type: 'ul',
        items: [
          'verwacht energie-effect',
          'benodigde investering',
          'technische haalbaarheid',
          'invloed op de bedrijfsvoering',
          'onderhoud',
          'het moment waarop de maatregel logisch kan worden uitgevoerd',
          'samenhang met andere maatregelen',
        ],
      },
      {
        type: 'p',
        parts: ['Zo ontstaat een prioriteitenlijst in plaats van een willekeurige verzameling maatregelen.'],
      },
      { type: 'h2', text: '6. Kijk ook naar wat nog even kan wachten' },
      {
        type: 'p',
        parts: [
          'Verduurzamen betekent niet dat u alles zo snel mogelijk moet uitvoeren. Soms is het verstandiger om een maatregel mee te nemen tijdens een gepland onderhoudsmoment, soms is eerst een andere maatregel nodig, en soms blijkt een investering op dit moment simpelweg niet logisch. Een goed advies moet daarom ook kunnen aangeven wat u voorlopig niet hoeft te doen. Dat voorkomt onnodige investeringen.',
        ],
      },
      { type: 'h2', text: '7. Maak een plan voor de komende jaren' },
      {
        type: 'p',
        parts: [
          'Niet ieder bedrijfspand hoeft in één keer volledig verduurzaamd te worden. Een praktische aanpak kan bestaan uit een aantal stappen:',
        ],
      },
      {
        type: 'ul',
        items: [
          'Nu: maatregelen die logisch en haalbaar zijn.',
          'Daarna: maatregelen die samenhangen met onderhoud, vervanging of verbouwing.',
          'Later: maatregelen waarvoor eerst meer onderzoek, een andere installatie of een ander investeringsmoment nodig is.',
        ],
      },
      {
        type: 'p',
        parts: ['Zo ontstaat een plan waar u als ondernemer daadwerkelijk mee kunt werken.'],
      },
      {
        type: 'callout',
        title: 'Een eerste beeld zonder verplichtingen',
        text: [
          'Wilt u eerst een globaal beeld voordat u verder in detail treedt? Een ',
          { text: 'QuickScan', to: ROUTES.pakketten },
          ' geeft op basis van beschikbare gegevens een eerste inschatting van de belangrijkste kansen in uw pand.',
        ],
      },
      { type: 'h2', text: 'Eerst weten wat verstandig is' },
      {
        type: 'p',
        parts: [
          'De eerste stap bij het verduurzamen van een bedrijfspand is daarom niet automatisch isoleren, zonnepanelen plaatsen of een warmtepomp aanschaffen. De eerste stap is begrijpen hoe uw pand functioneert en waar de belangrijkste kansen liggen. Van daaruit kunt u bepalen welke maatregelen prioriteit hebben en welke investeringen kunnen wachten. Dat maakt verduurzamen overzichtelijker en helpt voorkomen dat u geld uitgeeft aan maatregelen die niet goed aansluiten bij uw pand. Twijfelt u specifiek over de volgorde van isoleren en installeren? Lees ook ons artikel over ',
          { text: 'isoleren of eerst de installatie aanpakken', to: ROUTES.blogPost('bedrijfspand-isoleren-of-installatie-eerst') },
          '.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten waar de grootste kansen in uw bedrijfspand liggen? Onze gratis energie-indicatie geeft een eerste, vrijblijvend beeld.',
    },
  },
  {
    slug: 'bedrijfspand-isoleren-of-installatie-eerst',
    category: 'Aanpak',
    title: 'Moet ik mijn bedrijfspand eerst isoleren of eerst de installatie aanpakken?',
    excerpt:
      'Isoleren of eerst de verwarmingsinstallatie aanpakken: voor een bedrijfspand bestaat daar geen vast antwoord op. Waarom de juiste volgorde per pand verschilt, en hoe u die voor uw eigen situatie bepaalt.',
    date: '8 september 2026',
    isoDate: '2026-09-08',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Als ondernemer met een bedrijfspand komt verduurzamen vaak neer op dezelfde vraag: waar begint u? Moet u eerst isoleren, of is het slimmer om de verwarmingsinstallatie aan te pakken? Misschien zijn zonnepanelen interessant, of juist verlichting. Het antwoord is niet voor ieder bedrijfspand hetzelfde: de juiste volgorde hangt af van het gebouw, het gebruik ervan en de installaties die al aanwezig zijn. Daarom is het meestal verstandiger om eerst naar het geheel te kijken voordat u een losse maatregel kiest.',
        ],
      },
      { type: 'h2', text: 'Begin bij het pand zelf' },
      {
        type: 'p',
        parts: [
          'Een bedrijfspand kan op papier veel mogelijkheden hebben, terwijl een deel daarvan in de praktijk weinig oplevert. Kijk daarom eerst naar de basis: hoe wordt het pand gebruikt, welke ruimtes worden verwarmd, op welke momenten is er activiteit, hoe oud zijn de installaties, en waar gaat op dit moment de meeste energie naartoe? Ook de bouwkundige staat van het pand speelt een rol. Denk bijvoorbeeld aan dak, gevel, vloer, ramen en deuren. Zie ook ons artikel over een ',
          { text: 'bouwkundige beoordeling vóór verduurzaming', to: ROUTES.blogPost('bouwkundige-beoordeling-voor-verduurzaming') },
          ' en over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '. Een pand met veel warmteverlies vraagt om een andere aanpak dan een goed geïsoleerd gebouw met een relatief nieuwe installatie.',
        ],
      },
      { type: 'h2', text: 'Waarom isolatie soms logisch is' },
      {
        type: 'p',
        parts: [
          'Verliest een gebouw veel warmte, dan kan het interessant zijn om eerst naar de bouwkundige schil te kijken. Betere isolatie kan ervoor zorgen dat er minder warmte nodig is om het gebouw op temperatuur te houden. Dat kan vervolgens invloed hebben op de benodigde capaciteit van een verwarmingsinstallatie. Maar dat betekent niet dat isoleren altijd stap één moet zijn: een grote isolatiemaatregel kan bijvoorbeeld technisch ingewikkeld zijn, terwijl een andere maatregel op korte termijn eenvoudiger uitvoerbaar is. Ook de geplande levensduur van het pand en eventuele verbouwingen spelen mee.',
        ],
      },
      { type: 'h2', text: 'En wanneer kijkt u eerst naar de installatie?' },
      {
        type: 'p',
        parts: [
          'Soms ligt de grootste kans juist bij de installatie. Een verouderde verwarmingsinstallatie, slechte regeling of onnodig draaiende apparatuur kan een belangrijk aandachtspunt zijn. In die situatie kan het logisch zijn om eerst te onderzoeken wat er met de installatie te verbeteren valt, en of een alternatief zoals ',
          { text: 'een warmtepomp', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          ' voor uw pand passend is. Daarbij moet u wel voorkomen dat u een nieuwe installatie kiest zonder rekening te houden met het gebouw: een installatie moet passen bij de warmtevraag van het pand, dus is het belangrijk om niet alleen naar het apparaat zelf te kijken, maar naar het hele systeem.',
        ],
      },
      { type: 'h2', text: 'Kijk naar de volgorde, niet naar één losse maatregel' },
      {
        type: 'p',
        parts: [
          'De belangrijkste vraag is daarom niet: "welke maatregel moet ik nemen?" Een betere vraag is: "welke aanpak past bij mijn pand en in welke volgorde kan ik maatregelen het beste uitvoeren?" Soms begint dat bij isolatie, soms bij regeling of installatie, soms blijkt eerst meer inzicht in het energiegebruik nodig. Ook kan het verstandig zijn om een maatregel voorlopig niet uit te voeren.',
        ],
      },
      { type: 'h2', text: 'Een praktische volgorde' },
      {
        type: 'p',
        parts: ['Voor veel ondernemers is een logische aanpak:'],
      },
      {
        type: 'ul',
        items: [
          'Breng het huidige energiegebruik en het gebruik van het pand in beeld.',
          'Kijk naar de bouwkundige staat.',
          'Beoordeel de bestaande installaties.',
          'Breng mogelijke maatregelen in kaart.',
          'Bekijk welke maatregelen elkaar beïnvloeden.',
          'Bepaal een logische volgorde.',
          'Kijk pas daarna naar de investering en uitvoering.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Zo voorkomt u dat u een relatief grote investering doet die later minder goed blijkt te passen bij de rest van het pand.',
        ],
      },
      { type: 'h2', text: 'Eerst inzicht, daarna investeren' },
      {
        type: 'p',
        parts: [
          'Verduurzamen hoeft niet te beginnen met het kopen van een installatie of het uitvoeren van een grote verbouwing. Voor een ondernemer begint het vaak met weten waar het probleem zit, welke maatregelen mogelijk zijn en welke volgorde logisch is. Pas daarna kunt u beoordelen welke investering verstandig is. Dat is ook waarom een verduurzamingsadvies niet alleen moet kijken naar wat er technisch mogelijk is, maar ook naar wat voor uw bedrijfspand praktisch en financieel logisch is.',
        ],
      },
      {
        type: 'callout',
        title: 'Hoe die afweging eruitziet',
        text: [
          'Onze ',
          { text: 'werkwijze', to: ROUTES.werkwijze },
          ' laat zien hoe we deze afweging voor uw pand stap voor stap doorlopen.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Benieuwd welke volgorde voor uw bedrijfspand het meest logisch is? Met onze gratis energie-indicatie krijgt u snel een eerste beeld van de kansen in uw pand.',
    },
  },
  {
    slug: 'ventilatie-in-uw-bedrijfspand',
    category: 'Installaties',
    title: 'Ventilatie in uw bedrijfspand: wettelijke eisen en besparingsmogelijkheden',
    seoTitle: 'Ventilatie bedrijfspand: eisen en besparing',
    seoDescription:
      'Ventilatie is in vrijwel elk bedrijfspand wettelijk verplicht. Wat de eisen inhouden, en waar de belangrijkste besparingsmogelijkheden zitten.',
    excerpt:
      'Ventilatie is wettelijk verplicht in vrijwel elk bedrijfspand, maar wordt zelden als verduurzamingsmaatregel gezien. Wat de eisen aan ventilatie inhouden, en waar de belangrijkste besparingsmogelijkheden zitten.',
    date: '4 september 2026',
    isoDate: '2026-09-04',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Ventilatie krijgt in verduurzamingsplannen vaak weinig aandacht, terwijl het zowel een wettelijke verplichting is als een plek waar veel energie verloren gaat. Dit artikel legt uit wat de ventilatie-eisen voor een bedrijfspand inhouden, waar de grootste besparingsmogelijkheden zitten, en hoe dit zich verhoudt tot andere verplichtingen.',
        ],
      },
      { type: 'h2', text: 'Ventilatie is een wettelijke eis, geen keuze' },
      {
        type: 'p',
        parts: [
          'Vrijwel elk bestaand bedrijfspand moet voldoen aan een minimale ventilatie-eis uit het Besluit bouwwerken leefomgeving (Bbl). Voor kantoor- en industriefuncties geldt een minimale ventilatiecapaciteit van 2,12 dm³/s per persoon (artikel 3.67, lid 2 Bbl). Deze voorziening moet voorkomen dat de binnenlucht een kwaliteit krijgt die nadelig is voor de gezondheid. Een ventilatiesysteem hoort dan ook niet incidenteel te worden uitgezet, en vraagt structureel onderhoud om goed te blijven functioneren.',
        ],
      },
      { type: 'h2', text: 'Waar ventilatie energie verspilt' },
      {
        type: 'p',
        parts: [
          'Verouderde of slecht afgestelde ventilatie is een van de minder zichtbare energieverspillers in een bedrijfspand: systemen die onnodig doordraaien buiten werktijd, ventilatoren die niet zijn afgestemd op de werkelijke bezetting, of luchtbehandeling die geen rekening houdt met de opgewekte warmte in het pand. Dit raakt ook aan de bouwkundige schil. Zie ons artikel over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          ' voor de grotere, structurele kant daarvan.',
        ],
      },
      { type: 'h2', text: 'Warmteterugwinning en CO2-sturing: waar dit relevant wordt' },
      {
        type: 'p',
        parts: [
          'Twee ontwikkelingen maken ventilatie inmiddels ook fiscaal interessant. Luchtbehandelingskasten met warmteterugwinning halen warmte uit de afgevoerde lucht terug, en CO2-gestuurde ventilatie past het ventilatiedebiet aan op de daadwerkelijke bezetting in plaats van continu op een vast niveau te draaien. Beide type maatregelen kunnen, mits ze aan de specifieke technische eisen op de jaarlijkse Energielijst voldoen, in aanmerking komen voor de energie-investeringsaftrek (EIA). Voor de volledige uitleg van de EIA en andere fiscale en subsidieregelingen verwijzen we naar ons overzicht van ',
          { text: 'EIA, ISDE, SDE++ en KIA', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Ventilatie en de energiebesparingsplicht' },
      {
        type: 'p',
        parts: [
          'Ventilatiemaatregelen met een terugverdientijd van vijf jaar of minder kunnen ook onderdeel zijn van de energiebesparingsplicht die voor veel bedrijfspanden geldt. Voor wie deze bredere verplichting geldt en wat er van u wordt verwacht, leest u in ons artikel over ',
          { text: 'de energiebesparingsplicht', to: ROUTES.blogPost('energiebesparingsplicht-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies voor u kan betekenen' },
      {
        type: 'callout',
        text: [
          'SMV Advies verkoopt geen ventilatiesystemen of installaties. Dat betekent dat we onafhankelijk kunnen meedenken over de vraag of uw ventilatie voldoet aan de geldende eisen en waar energiebesparing mogelijk is, als onderdeel van het bredere verduurzamingsplan voor uw pand. Twijfelt u waar u het beste kunt beginnen? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Ventilatie is geen bijzaak: het is een wettelijke eis en tegelijk een veelvoorkomende bron van onnodig energieverbruik. Controleer of uw systeem nog aansluit op het daadwerkelijke gebruik van uw pand, en breng in kaart of warmteterugwinning, CO2-sturing of andere maatregelen voor uw situatie relevant zijn.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Benieuwd welke maatregelen voor uw bedrijfspand het meest relevant zijn? Met onze gratis energie-indicatie krijgt u snel een eerste beeld van waar de grootste kansen liggen.',
    },
  },
  {
    slug: 'energiebesparingsplicht-voor-uw-bedrijfspand',
    category: 'Wetgeving',
    title: 'Energiebesparingsplicht voor uw bedrijfspand: wat moet u weten?',
    seoTitle: 'Energiebesparingsplicht: wat moet u weten?',
    seoDescription:
      'Vanaf een bepaald energieverbruik moet uw bedrijfspand energiebesparende maatregelen nemen, niet alleen kantoren. Wat de plicht voor uw pand inhoudt.',
    excerpt:
      'Vanaf een bepaald energieverbruik moet uw bedrijfspand energiebesparende maatregelen nemen. Die verplichting geldt voor veel meer bedrijfspanden dan alleen kantoren. Wat de energiebesparingsplicht inhoudt en wat dit voor uw pand kan betekenen.',
    date: '3 september 2026',
    isoDate: '2026-09-03',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Niet alleen kantoorpanden hebben te maken met een wettelijke verduurzamingsverplichting. Veel meer bedrijfspanden, van winkels tot bedrijfshallen, vallen onder de energiebesparingsplicht: een verplichting om energiebesparende maatregelen te nemen zodra het energieverbruik boven een bepaalde grens komt. Dit artikel legt uit wat deze plicht inhoudt, voor wie die geldt en wat er van u wordt verwacht.',
        ],
      },
      { type: 'h2', text: 'Wat is de energiebesparingsplicht?' },
      {
        type: 'p',
        parts: [
          'De energiebesparingsplicht verplicht bedrijven en instellingen om alle energiebesparende maatregelen te treffen met een terugverdientijd van ten hoogste 5 jaar. De grondslag hiervoor ligt in artikel 5.15 van het Besluit activiteiten leefomgeving (Bal) en, voor gebouweigenaren, artikel 3.84 van het Besluit bouwwerken leefomgeving (Bbl). Om te bepalen welke maatregelen concreet worden verwacht, zijn er per sector Erkende Maatregelenlijsten (EML) opgesteld: overzichten van energiebesparende maatregelen die binnen die terugverdientijd rendabel worden geacht.',
        ],
      },
      { type: 'h2', text: 'Vanaf welk energieverbruik geldt dit voor uw pand?' },
      {
        type: 'p',
        parts: [
          'De energiebesparingsplicht geldt zodra een locatie jaarlijks meer dan 50.000 kWh elektriciteit of 25.000 m³ aardgas(-equivalent) verbruikt. Gebruikt uw bedrijfspand minder, dan valt u buiten deze verplichting. Voor de grootste verbruikers (vanaf 10 miljoen kWh elektriciteit of 170.000 m³ aardgas(-equivalent) per jaar) geldt in een aantal sectoren bovendien een onderzoeksplicht: een verplicht, uitgebreider onderzoek naar energiebesparingsmogelijkheden in het eigen proces.',
        ],
      },
      { type: 'h2', text: 'Welke maatregelen worden verwacht?' },
      {
        type: 'p',
        parts: [
          'Welke maatregelen precies worden verwacht, hangt af van de Erkende Maatregelenlijst van uw sector. In de praktijk bestaan deze lijsten uit maatregelen die zich doorgaans binnen enkele jaren terugverdienen, zoals verlichting, isolatie of verwarmingsinstallaties. Voorbeelden hiervan vindt u ook in onze artikelen over ',
          { text: 'LED-verlichting', to: ROUTES.blogPost('led-verlichting-snelste-stap') },
          ', ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          ' en ',
          { text: 'de warmtepomp', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          '. Welke maatregelen voor uw sector en pand concreet gelden, verschilt per situatie en vraagt om de sectorspecifieke lijst te raadplegen. Neemt u een maatregel, dan is het ook de moeite waard te checken of deze in aanmerking komt voor een fiscaal voordeel. Zie daarvoor ons overzicht van ',
          { text: 'EIA, ISDE, SDE++ en KIA', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Rapporteren via de informatieplicht' },
      {
        type: 'p',
        parts: [
          'Valt uw bedrijfspand onder de energiebesparingsplicht, dan moet u dit eens in de 4 jaar rapporteren via het eLoket van Mijn RVO: welke erkende maatregelen u al heeft genomen, en eventueel welke nog niet. Toezicht op de energiebesparingsplicht en de informatieplicht ligt doorgaans bij de gemeente of een omgevingsdienst.',
        ],
      },
      { type: 'h2', text: 'Hoe verhoudt dit zich tot de energielabel C-verplichting?' },
      {
        type: 'p',
        parts: [
          'De energiebesparingsplicht is een andere verplichting dan de ',
          { text: 'energielabel C-verplichting', to: ROUTES.blogPost('energielabel-c-verplicht-bedrijfspand') },
          ' voor kantoorpanden, al kunnen beide voor hetzelfde pand relevant zijn. De energielabel C-verplichting geldt specifiek voor kantoorfunctie vanaf een bepaalde omvang; de energiebesparingsplicht geldt breder, voor vrijwel elk bedrijfspand boven de genoemde verbruiksgrens, ongeacht het type gebruik.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies voor u kan betekenen' },
      {
        type: 'callout',
        text: [
          'SMV Advies is geen omgevingsdienst en beoordeelt niet namens de overheid of uw pand aan de energiebesparingsplicht voldoet. Wel kunnen we onafhankelijk in kaart brengen welke verduurzamingsmaatregelen voor uw pand relevant zijn en hoe die zich verhouden tot dit soort verplichtingen. Twijfelt u of dit voor uw pand speelt? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'De energiebesparingsplicht geldt voor veel meer bedrijfspanden dan alleen kantoren, en wordt in de praktijk niet altijd nageleefd, vaak simpelweg omdat ondernemers niet weten dat de plicht voor hun pand geldt. Controleer of uw jaarlijkse verbruik boven de drempel van 50.000 kWh elektriciteit of 25.000 m³ aardgas ligt, en breng in kaart welke maatregelen voor uw sector gelden.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Overweegt u te onderzoeken welke energiebesparende maatregelen voor uw bedrijfspand relevant zijn? Onze gratis energie-indicatie geeft in een paar minuten een eerste beeld van waar de meeste winst te behalen valt.',
    },
  },
  {
    slug: 'batterijopslag-voor-uw-bedrijfspand',
    category: 'Installaties',
    title: 'Batterijopslag voor uw bedrijfspand: wanneer is dit relevant?',
    seoTitle: 'Batterijopslag bedrijfspand: wanneer relevant?',
    seoDescription:
      'Een batterij maakt zelf opgewekte stroom later bruikbaar, maar past niet bij elk bedrijfspand. Wanneer het relevant is en welke EIA- of subsidieroute er is.',
    excerpt:
      'Een batterij kan zelf opgewekte stroom bruikbaar maken op het moment dat u die nodig heeft, maar is niet voor elk bedrijfspand een logische stap. Wanneer het relevant wordt, en via welke route dit fiscaal of met subsidie kan worden ondersteund.',
    date: '2 september 2026',
    isoDate: '2026-09-02',
    readTime: '5 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Batterijopslag kan voor sommige bedrijfspanden interessant zijn, vooral in combinatie met eigen opwek van zonnestroom en/of laadinfrastructuur voor elektrische voertuigen. Of dit voor uw pand relevant is, verschilt sterk per situatie. Ook de fiscale en subsidiemogelijkheden hangen af van de precieze toepassing.',
        ],
      },
      { type: 'h2', text: 'Wanneer wordt een batterij relevant?' },
      {
        type: 'p',
        parts: [
          'Een batterij wordt vooral interessant wanneer u zelf elektriciteit opwekt, bijvoorbeeld met zonnepanelen, en die stroom niet altijd op het moment van opwekken kunt gebruiken. Met het vervallen van de salderingsregeling per 1 januari 2027 kan het aantrekkelijker worden om meer van uw eigen opgewekte stroom zelf te benutten in plaats van terug te leveren. Meer hierover leest u in ons artikel over ',
          { text: 'zonnepanelen op uw bedrijfspand', to: ROUTES.blogPost('zonnepanelen-op-uw-bedrijfspand') },
          '. Ook in combinatie met laadinfrastructuur kan een batterij een rol spelen, bijvoorbeeld om pieken in het laadvermogen op te vangen. De algemene werking van een batterij en de rol daarvan bij netcapaciteit hebben we al toegelicht in ons artikel over ',
          { text: 'netcongestie in de Hoeksche Waard', to: ROUTES.blogPost('netcongestie-hoeksche-waard') },
          '.',
        ],
      },
      { type: 'h2', text: 'Fiscaal voordeel via de EIA' },
      {
        type: 'p',
        parts: [
          'Onder bepaalde voorwaarden kan een batterij in aanmerking komen voor de energie-investeringsaftrek (EIA). De Energielijst stelt daarbij eisen aan onder meer het vermogen (ten minste 5 kW) en de opslagcapaciteit (ten minste 15 kWh) van de accu. De accu moet gekoppeld zijn aan een installatie voor zelfopwekking van duurzame energie met een opgesteld piekvermogen van meer dan 15 kW, en beide moeten dezelfde aansluiting op het elektriciteitsnet hebben. Een accu met vloeibaar lood-zuur of een accu van een (intern) transportmiddel komt niet in aanmerking. De exacte code en voorwaarden op de actuele Energielijst wijzigen jaarlijks. Check deze bij RVO voordat u een aanvraag voorbereidt. Voor de volledige uitleg van de EIA en de andere fiscale en subsidieregelingen verwijzen we naar ',
          { text: 'ons overzicht van EIA, ISDE, SDE++ en KIA', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'SPRILA: subsidie, maar met een belangrijke voorwaarde' },
      {
        type: 'p',
        parts: [
          'Naast de EIA bestaat er met de Subsidieregeling Private Laadinfrastructuur bij bedrijven (SPRILA) ook een route die een batterij kan ondersteunen, maar niet zomaar. SPRILA subsidieert een stationaire batterij alleen wanneer die wordt aangelegd in combinatie met nieuwe laadinfrastructuur. Een losstaande batterij, bijvoorbeeld uitsluitend voor de opslag van zonnestroom, komt niet in aanmerking. Daarnaast moet een aanzienlijk deel van de door de batterij ontladen energie aantoonbaar naar de laadstations gaan. Raadpleeg de actuele RVO-voorwaarden voor het exacte minimumpercentage. De subsidie voor de combinatie van een batterij met nieuwe laadinfrastructuur bedraagt minimaal € 25.000. Meer over SPRILA en de voorwaarden voor laadinfrastructuur zelf leest u in ons artikel over ',
          { text: 'laadpalen op uw bedrijfsterrein', to: ROUTES.blogPost('laadpalen-op-uw-bedrijfsterrein') },
          '.',
        ],
      },
      { type: 'h2', text: 'Vergunning en brandveiligheid: laat dit vooraf beoordelen' },
      {
        type: 'p',
        parts: [
          'Batterijopslag is niet alleen een financiële en technische afweging. Ook de locatie, de veiligheid en de concrete uitvoering moeten worden beoordeeld. Denk aan de richtlijn PGS 37-1, die relevant is voor de brandveiligheid van batterijopslagsystemen. Omdat dit sterk afhangt van de omvang en opstelling van de installatie, is het verstandig dit vooraf te bespreken met uw gemeente en, waar nodig, de brandweer of een bevoegde adviseur.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies voor u kan betekenen' },
      {
        type: 'callout',
        text: [
          'SMV Advies verkoopt geen zonnepanelen, batterijen of installaties. Dat betekent dat we onafhankelijk kunnen meedenken over de vraag of batterijopslag voor uw bedrijfspand logisch is, en hoe dit past binnen uw bredere verduurzamingsplan. Twijfelt u waar u het beste kunt beginnen? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Batterijopslag is niet automatisch voor ieder bedrijfspand interessant. Eigen opwek en de aankomende verandering rond saldering kunnen aanleiding zijn om de optie te onderzoeken. De EIA kan onder specifieke voorwaarden een fiscaal voordeel bieden, terwijl SPRILA nadrukkelijk is gekoppeld aan nieuwe laadinfrastructuur en dus geen algemene subsidie is voor een losse batterij. Laat vergunning en veiligheid vooraf beoordelen, vóórdat u een investering vastlegt.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Overweegt u batterijopslag voor uw bedrijfspand? Onze gratis energie-indicatie geeft in een paar minuten een eerste beeld van waar de meeste winst te behalen valt.',
    },
  },
  {
    slug: 'laadpalen-op-uw-bedrijfsterrein',
    category: 'Installaties',
    title: 'Laadpalen op uw bedrijfsterrein: waar u rekening mee moet houden',
    seoTitle: 'Laadpalen op het bedrijfsterrein: let hierop',
    seoDescription:
      'Laadpalen voor bedrijfsauto’s zijn een logische stap, maar de subsidies zijn veranderd en de netcapaciteit telt zwaar mee. De belangrijkste aandachtspunten.',
    excerpt:
      'Laadpalen voor elektrische bedrijfsauto’s zijn een logische verduurzamingsstap, maar de subsidiemogelijkheden zijn recent veranderd en de netcapaciteit speelt een grotere rol dan u misschien verwacht. Een overzicht van de belangrijkste aandachtspunten.',
    date: '1 september 2026',
    isoDate: '2026-09-01',
    readTime: '5 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Laadpalen voor elektrische bedrijfsauto’s zijn voor veel bedrijfspanden een logische verduurzamingsstap. Toch is de voorbereiding meer dan alleen een leverancier bellen: vergunning, de actuele subsidiemogelijkheden en de beschikbare netcapaciteit spelen allemaal een rol vóórdat u een laadpaal laat plaatsen. Dit artikel zet de belangrijkste aandachtspunten op een rij.',
        ],
      },
      { type: 'h2', text: 'Vergunning: meestal geen probleem, maar niet altijd' },
      {
        type: 'p',
        parts: [
          'Een laadpaal op eigen terrein is in de meeste gevallen vergunningsvrij te plaatsen. Er gelden wel uitzonderingen: bij een monument of een beschermd stads- of dorpsgezicht kan dit anders liggen. Ook een groter laadplein met meerdere laadpunten, of een bijzondere situatie op uw terrein, kan een andere beoordeling vereisen. Omdat dit sterk van uw specifieke situatie afhangt, is het verstandig om bij twijfel vooraf te checken bij uw gemeente of via het Omgevingsloket.',
        ],
      },
      { type: 'h2', text: 'Subsidie en fiscaal voordeel: wat is er nog, wat niet meer' },
      {
        type: 'p',
        parts: [
          'Het subsidielandschap voor laadinfrastructuur is de afgelopen jaren veranderd. De Subsidieregeling Emissieloze Bedrijfsauto’s (SEBA) is definitief gesloten sinds 31 december 2024, 12.00 uur. Die regeling ging bovendien over de aanschaf van de bedrijfsauto zelf, niet over de laadinfrastructuur. Ook via de Milieu-investeringsaftrek en Willekeurige afschrijving milieu-investeringen (MIA/Vamil) is een laadpunt in 2026 niet meer aftrekbaar; laadpunten staan niet meer op de Milieulijst. Wat resteert, is de Subsidieregeling Private Laadinfrastructuur bij bedrijven (SPRILA): een directe subsidie voor ondernemers met een KVK-inschrijving die laadinfrastructuur plaatsen op eigen of gehuurd, niet-openbaar toegankelijk terrein. SPRILA kan zowel de aanschaf als de installatie van AC- of DC-laadstations en stationaire batterijsystemen ondersteunen, en geldt voor zowel lichte als zware voertuigen. Het bevestigde minimumbedrag is € 2.500 subsidie per locatie; de aanvraagperiode voor 2026 loopt van 20 januari 09.00 uur tot 18 december 12.00 uur. Daarnaast blijft de kleinschaligheidsinvesteringsaftrek (KIA) een generieke fiscale route die voor bedrijfsinvesteringen kan gelden. Dat is wel een fiscale aftrek, geen directe subsidie-uitkering. Voor de volledige uitleg van KIA en de andere fiscale en subsidieregelingen verwijzen we naar ',
          { text: 'ons overzicht van EIA, ISDE, SDE++ en KIA', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Netcongestie en meerdere laadpunten tegelijk' },
      {
        type: 'p',
        parts: [
          'Eén laadpaal vraagt doorgaans weinig extra capaciteit, maar meerdere laadpunten tegelijk kunnen gezamenlijk een aanzienlijk deel van uw aansluiting vragen. Daardoor kan laadinfrastructuur relevant zijn voor de beschikbare capaciteit op het elektriciteitsnet. Netbewust laden kan hierbij helpen: het verdelen van laadvermogen binnen de grenzen van de beschikbare netcapaciteit. Dit speelt des te meer als u laadinfrastructuur combineert met andere capaciteit-vragende maatregelen, zoals ',
          { text: 'zonnepanelen', to: ROUTES.blogPost('zonnepanelen-op-uw-bedrijfspand') },
          '. Voor de volledige achtergrond bij netcongestie leest u ',
          { text: 'ons artikel over netcongestie in de Hoeksche Waard', to: ROUTES.blogPost('netcongestie-hoeksche-waard') },
          '.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies voor u kan betekenen' },
      {
        type: 'callout',
        text: [
          'SMV Advies verkoopt geen laadpalen of installaties. Dat betekent dat we onafhankelijk kunnen meedenken over de vraag óf, wanneer en hoe laadinfrastructuur past binnen het totale verduurzamingsplan van uw bedrijfspand. Twijfelt u waar u het beste kunt beginnen? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Laadpalen op een bedrijfsterrein vragen om meer voorbereiding dan alleen de keuze voor een leverancier. Vergunning, de actuele subsidie- en fiscale mogelijkheden, en de beschikbare netcapaciteit (inclusief de manier waarop meerdere laadpunten worden aangestuurd) zijn drie zaken die u vroeg in het traject in kaart moet brengen.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Overweegt u laadpalen op uw bedrijfsterrein? Onze gratis energie-indicatie geeft in een paar minuten een eerste beeld van waar de meeste winst te behalen valt.',
    },
  },
  {
    slug: 'zonnepanelen-op-uw-bedrijfspand',
    category: 'Installaties',
    title: 'Zonnepanelen op uw bedrijfspand: waar u rekening mee moet houden',
    seoTitle: 'Zonnepanelen op uw bedrijfspand: let hierop',
    seoDescription:
      'Vergunning, het einde van de salderingsregeling, netcongestie en de fiscale kant: waar u op let voordat u zonnepanelen op uw bedrijfspand laat plaatsen.',
    excerpt:
      'Voordat u zonnepanelen laat plaatsen op uw bedrijfspand, spelen vergunning, de aflopende salderingsregeling, netcongestie en de fiscale kant allemaal een rol. Een overzicht van de belangrijkste aandachtspunten.',
    date: '31 augustus 2026',
    isoDate: '2026-08-31',
    readTime: '6 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Zonnepanelen zijn voor veel bedrijfspanden een voor de hand liggende stap, maar de praktische voorbereiding wordt vaak onderschat. Vergunningsvoorwaarden, de aankomende wijziging in de salderingsregeling, de mogelijke rol van netcongestie en de vraag of uw dak de investering aankan, spelen allemaal mee vóórdat u een offerte aanvraagt. Dit artikel zet de belangrijkste aandachtspunten op een rij.',
        ],
      },
      { type: 'h2', text: 'Vergunningsvrij plaatsen: wanneer wel, wanneer niet' },
      {
        type: 'p',
        parts: [
          'In de meeste gevallen mag u zonnepanelen op het dak van uw bedrijfspand vergunningsvrij plaatsen, ongeacht wat het omgevingsplan voor de rest van het gebouw voorschrijft. Er gelden wel voorwaarden. Op een monument (gemeentelijk, provinciaal of rijksmonument) is vergunningsvrij plaatsen niet mogelijk. Ligt uw pand in een rijksbeschermd stads- of dorpsgezicht, dan mag u panelen alleen vergunningsvrij plaatsen op een achterdakvlak dat niet naar een openbaar toegankelijk gebied is gekeerd. Bij een plat dak geldt bovendien dat het paneel minimaal even ver van de dakrand moet blijven als het paneel hoog is. Kan uw situatie niet aan deze voorwaarden voldoen, dan is alsnog een omgevingsvergunning nodig. Omdat de precieze situatie van uw pand bepalend is, is dit iets om vooraf te laten beoordelen, bijvoorbeeld via het Omgevingsloket of uw gemeente.',
        ],
      },
      { type: 'h2', text: 'Saldering stopt per 2027: wat betekent dit voor teruglevering?' },
      {
        type: 'p',
        parts: [
          'De salderingsregeling, het wegstrepen van teruggeleverde stroom tegen uw eigen verbruik, geldt voor huishoudens en kleine bedrijven en stopt per 1 januari 2027. Tot en met 31 december 2026 kunt u nog gebruikmaken van de huidige regeling. Daarna krijgt u voor alle teruggeleverde stroom een vergoeding van uw energieleverancier; deze vergoeding moet tot 2030 minimaal 50% van het kale leveringstarief bedragen. Deze wijziging is door de Rijksoverheid bevestigd voor kleinverbruikers. Heeft u een bedrijfspand met een grootverbruikersaansluiting, dan is de situatie mogelijk anders geregeld. Vraag dit na bij uw energieleverancier.',
        ],
      },
      { type: 'h2', text: 'Netcongestie en teruglevering: wanneer speelt dit voor u?' },
      {
        type: 'p',
        parts: [
          'Teruglevering van stroom, bijvoorbeeld via zonnepanelen, vraagt net als afname transportcapaciteit op het elektriciteitsnet. Is die capaciteit op uw locatie beperkt, dan kan een aanvraag voor een nieuwe of zwaardere aansluiting te maken krijgen met een wachtlijst. Of en hoe dit voor uw pand speelt, hangt sterk af van uw locatie en de omvang van uw teruglevering. Voor de actuele situatie in de Hoeksche Waard leest u meer in ',
          { text: 'ons artikel over netcongestie in de Hoeksche Waard', to: ROUTES.blogPost('netcongestie-hoeksche-waard') },
          '.',
        ],
      },
      { type: 'h2', text: 'Fiscaal voordeel: waar zonnepanelen in het subsidielandschap passen' },
      {
        type: 'p',
        parts: [
          'Voor zakelijke zonnepanelen is de investeringssubsidie (ISDE) niet meer beschikbaar; deze is afgeschaft. Wat resteert, is met name een fiscaal voordeel via de energie-investeringsaftrek (EIA), mits uw installatie voldoet aan de voorwaarden op de jaarlijkse Energielijst. Dat is een fiscale aftrek, geen directe subsidie-uitkering. Dat onderscheid loopt in de praktijk nogal eens door elkaar. Voor de volledige uitleg van EIA, ISDE, SDE++ en de kleinschaligheidsinvesteringsaftrek (KIA), en hoe deze regelingen zich tot elkaar verhouden, verwijzen we naar ',
          { text: 'ons overzicht van EIA, ISDE, SDE++ en KIA', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Technische aandachtspunten bij een plat bedrijfsdak' },
      {
        type: 'p',
        parts: [
          'Een bedrijfsdak moet het gewicht van zonnepanelen, bevestigingsmateriaal en eventuele ballast kunnen dragen. Of dat het geval is, is een vraag voor een constructeur of uw installateur, want dat is maatwerk per dak. Ook de staat van de dakbedekking zelf is relevant: panelen op een dak dat binnen afzienbare tijd toch vervangen of geïsoleerd moet worden, betekent in de praktijk vaak dubbel werk. Overweegt u naast zonnepanelen ook dakisolatie, dan is het de moeite waard om beide in samenhang te plannen. Meer over de bouwkundige kant van dakwerkzaamheden leest u in ',
          { text: 'ons artikel over dakisolatie voor uw bedrijfspand', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies voor u kan betekenen' },
      {
        type: 'callout',
        text: [
          'SMV Advies verkoopt geen zonnepanelen of installaties. Dat betekent dat we onafhankelijk kunnen meedenken over de vraag óf, wanneer en hoe zonnepanelen passen binnen het totale verduurzamingsplan voor uw pand. Twijfelt u waar u het beste kunt beginnen? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Zonnepanelen op een bedrijfspand raken meteen aan meerdere dossiers tegelijk: vergunning, het aflopen van de salderingsregeling, mogelijke netcongestie en de fiscale kant. Geen van die onderdelen is voor elk pand hetzelfde, en de details wijzigen regelmatig. De kern is dat u deze punten vroeg in het traject in kaart brengt, vóórdat u een investering vastlegt.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Overweegt u zonnepanelen op uw bedrijfspand? Onze gratis energie-indicatie geeft in een paar minuten een eerste beeld van waar de meeste winst te behalen valt.',
    },
  },
  {
    slug: 'energielabel-c-verplicht-bedrijfspand',
    category: 'Wetgeving',
    title: 'Energielabel C verplicht voor uw bedrijfspand: wat betekent dit?',
    seoTitle: 'Is energielabel C verplicht voor bedrijven?',
    seoDescription:
      'Energielabel C is verplicht voor kantoorpanden, niet voor elk bedrijfspand. Voor welke panden de eis geldt, welke uitzonderingen er zijn en wat er wél geldt.',
    excerpt:
      'Sinds 2023 moet een kantoorpand minimaal energielabel C hebben, anders geldt een gebruiksverbod. Dit artikel legt uit voor welke panden dit geldt en welke uitzonderingen er zijn.',
    date: '30 augustus 2026',
    isoDate: '2026-08-30',
    readTime: '7 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Sinds 1 januari 2023 moet een kantoorpand minimaal energielabel C hebben. Voldoet uw pand daar niet aan, dan mag het niet langer als kantoor worden gebruikt. In dit artikel leest u wat de verplichting precies inhoudt, voor welke panden dit geldt, welke uitzonderingen er zijn, en wat u kunt doen als uw bedrijfspand nog niet aan de eisen voldoet.',
        ],
      },
      { type: 'h2', text: 'Wat is de energielabel C-verplichting?' },
      {
        type: 'p',
        parts: [
          'Een energielabel geeft aan hoe energiezuinig een gebouw is. Voor kantoorgebouwen geldt sinds 1 januari 2023 een minimum: energielabel C, wat neerkomt op een maximaal primair fossiel energiegebruik van 225 kWh per vierkante meter per jaar. Deze eis staat in het ',
          { text: 'Besluit bouwwerken leefomgeving', href: 'https://wetten.overheid.nl/BWBR0041297/' },
          '. Kantoorgebouwen met een lager label (D tot en met G) voldoen niet aan de eis.',
        ],
      },
      { type: 'h2', text: 'Voor welke bedrijfspanden geldt energielabel C?' },
      {
        type: 'p',
        parts: [
          'De verplichting geldt voor gebouwen met een kantoorfunctie, en alleen wanneer aan twee voorwaarden tegelijk wordt voldaan: de kantoorfunctie beslaat minimaal 100 vierkante meter gebruiksoppervlak, én de kantoorfunctie is minimaal de helft van de totale gebruiksoppervlakte van het gebouw. Zit uw kantoor in een pand met bijvoorbeeld ook een werkplaats of showroom? Dan telt alleen het kantoordeel mee, en bepaalt de verhouding tot het totale pand of de verplichting van toepassing is.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Heeft u meerdere kleinere kantoorunits in hetzelfde gebouw? Voor de grens van 100 vierkante meter worden die units bij elkaar opgeteld. De verplichting kan dus niet worden omzeild door een kantoor in meerdere kleine ruimtes te verdelen.',
        ],
      },
      { type: 'h3', text: 'Geldt energielabel C voor alle bedrijven?' },
      {
        type: 'p',
        parts: [
          'Nee. De label C-eis geldt alleen voor gebouwen met een kantoorfunctie die aan de twee voorwaarden hierboven voldoen. Een winkel, werkplaats of bedrijfshal zonder kantoorfunctie van die omvang valt er niet onder. Dat betekent niet dat er voor die panden niets geldt: veel bedrijfspanden, van winkels tot bedrijfshallen, vallen wel onder de ',
          { text: 'energiebesparingsplicht', to: ROUTES.blogPost('energiebesparingsplicht-voor-uw-bedrijfspand') },
          ', zodra het energieverbruik boven een bepaalde grens komt.',
        ],
      },
      { type: 'h2', text: 'Welke uitzonderingen zijn er?' },
      {
        type: 'p',
        parts: [
          { text: 'Het Informatiepunt Leefomgeving', href: 'https://iplo.nl/thema/energiebesparing/energielabel-verplichting-kantoren/uitzonderingssituaties/' },
          ' noemt een aantal situaties waarin de verplichting niet geldt:',
        ],
      },
      {
        type: 'ul',
        items: [
          'De kantoorfunctie beslaat minder dan de helft van het totale gebouw.',
          'De totale kantoor- en nevenoppervlakte is kleiner dan 100 vierkante meter.',
          'Het pand is een rijks-, provinciaal of gemeentelijk monument.',
          'U gebruikt het pand maximaal twee jaar als kantoor, bijvoorbeeld tijdens een verbouwing of transformatie.',
          'Het pand is verworven met het oog op onteigening.',
          'Het pand wordt niet verwarmd of gekoeld voor mensen.',
          'Het pand wordt gebruikt voor religieuze samenkomsten.',
          'Alle nog mogelijke energiebesparende maatregelen hebben een terugverdientijd van meer dan 10 jaar (de hardheidsclausule).',
        ],
      },
      {
        type: 'p',
        parts: [
          'Twijfelt u of een van deze uitzonderingen op uw pand van toepassing is? De daadwerkelijke gebruikssituatie is daarbij leidend, niet alleen de registratie in de Basisregistratie Adressen en Gebouwen (BAG).',
        ],
      },
      { type: 'h2', text: 'Wat gebeurt er als uw pand niet aan de verplichting voldoet?' },
      {
        type: 'p',
        parts: [
          'Voldoet uw kantoorpand niet aan de eis, dan mag het volgens de regelgeving niet langer als kantoor worden gebruikt of in gebruik worden genomen: een gebruiksverbod. Toezicht en handhaving liggen doorgaans bij de gemeente, eventueel via een omgevingsdienst. Zij bepalen per situatie welke vervolgstappen worden gezet wanneer een pand na controle nog steeds niet voldoet.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Dit artikel gaat uitsluitend uit van wat ',
          { text: 'RVO', href: 'https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/energielabel-c-kantoren' },
          ' en het Informatiepunt Leefomgeving hierover vermelden. Voor de exacte gevolgen in uw specifieke situatie is contact met uw gemeente de meest betrouwbare bron.',
        ],
      },
      { type: 'h2', text: 'Hoe weet u of uw bedrijfspand aan de eisen voldoet?' },
      {
        type: 'p',
        parts: [
          'Het eenvoudigste startpunt is uw huidige energielabel: staat dat op A, B of C, dan voldoet uw pand al. Heeft u geen geldig label, of staat het op D of lager, dan is een vervolgstap nodig. Het helpt om daarbij drie dingen uit elkaar te houden.',
        ],
      },
      {
        type: 'ul',
        items: [
          'Energielabel: het officiële, geregistreerde label van uw gebouw. Dit wordt vastgesteld door een erkend energieadviseur en geregistreerd bij RVO. SMV Advies stelt zelf geen officieel energielabel vast.',
          'Verduurzamingsadvies: in kaart brengen welke maatregelen voor úw pand haalbaar en zinvol zijn, en in welke volgorde. Dit is wél waar SMV Advies in adviseert.',
          'Uitvoering: de maatregelen daadwerkelijk laten aanbrengen door een installateur of aannemer.',
        ],
      },
      { type: 'h2', text: 'Welke maatregelen kunnen helpen richting energielabel C?' },
      {
        type: 'p',
        parts: [
          'Welke maatregelen het meeste bijdragen, verschilt sterk per pand. Maatregelen die vaker een rol spelen zijn onder meer:',
        ],
      },
      {
        type: 'ul',
        items: [
          [
            { text: 'Dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
            ' en gevelisolatie, die het energieverbruik voor verwarming structureel verlagen.',
          ],
          [
            { text: 'LED-verlichting', to: ROUTES.blogPost('led-verlichting-snelste-stap') },
            ' met aanwezigheidsdetectie, wat vooral het elektriciteitsverbruik omlaag brengt.',
          ],
          [
            'Een ',
            { text: 'warmtepomp', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
            ' of een hybride variant, als het pand daar geschikt voor is.',
          ],
        ],
      },
      {
        type: 'p',
        parts: [
          'Geen van deze maatregelen garandeert op zichzelf een label C. Of dat het geval is, hangt af van de huidige staat van uw pand, de combinatie van maatregelen en hoe deze door een erkend energieadviseur worden doorgerekend.',
        ],
      },
      { type: 'h2', text: 'Wat kan SMV Advies voor u betekenen?' },
      {
        type: 'p',
        parts: [
          'SMV Advies adviseert onafhankelijk over verduurzaming van bedrijfspanden in de Hoeksche Waard, zonder zelf maatregelen te verkopen of uit te voeren. Concreet betekent dat voor de energielabel C-verplichting: wij brengen in kaart welke maatregelen voor uw pand kansrijk zijn en in welke volgorde die het meeste opleveren. Wij stellen zelf geen officieel energielabel vast en regelen de verplichting niet namens u. Dat blijft aan een erkend energieadviseur en, waar nodig, uw gemeente.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Een QuickScan via onze ',
          { text: 'pakketten', to: ROUTES.pakketten },
          ' is een logische eerste stap om te bepalen waar uw pand nu staat, ook als u nog niet zeker weet of de verplichting op u van toepassing is. Bekijk ook onze ',
          { text: 'werkwijze', to: ROUTES.werkwijze },
          ' voor hoe zo’n traject eruitziet, of ',
          { text: 'werkgebied', to: ROUTES.werkgebied },
          ' voor de regio waarin wij actief zijn.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'De energielabel C-verplichting is voor veel kantoorpanden al een aantal jaren van kracht, maar niet ieder bedrijfspand valt eronder. Wie er wel onder valt, heeft vaak meerdere routes om te voldoen. De eerste stap is simpel: weten waar uw pand nu staat, en wat daarna het meest voor de hand ligt.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten waar uw bedrijfspand nu staat, en welke stappen relevant zijn richting energielabel C? Onze gratis energie-indicatie geeft een eerste beeld.',
    },
  },
  {
    slug: 'netcongestie-hoeksche-waard',
    category: 'Energienet',
    title: 'Netcongestie in de Hoeksche Waard: wat betekent dit voor uw bedrijfspand?',
    seoTitle: 'Netcongestie Hoeksche Waard: wat betekent het?',
    excerpt:
      'Het stroomnet in de Hoeksche Waard zit vol. Wat betekent netcongestie concreet voor uw bedrijfspand, en wat kunt u er zelf aan doen?',
    date: '20 augustus 2026',
    isoDate: '2026-08-20',
    readTime: '7 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Het stroomnet in de Hoeksche Waard zit vol. Voor ondernemers die willen verduurzamen, elektrificeren of uitbreiden roept dat een directe vraag op: kan dat nog wel? Dit artikel legt uit wat netcongestie precies betekent, wat de actuele situatie in de regio is, en wat u er als eigenaar van een bedrijfspand zelf aan kunt doen.',
        ],
      },
      { type: 'h2', text: 'Wat is netcongestie precies?' },
      {
        type: 'p',
        parts: [
          'Netcongestie ontstaat wanneer de vraag naar transport van elektriciteit op een bepaald moment groter is dan het elektriciteitsnet aankan. Dat kan spelen bij afname (het verbruiken van stroom) én bij teruglevering (bijvoorbeeld het invoeden van stroom uit zonnepanelen). Zodra een deel van het net vol zit, moet de netbeheerder (in de Hoeksche Waard is dat Stedin) nieuwe of zwaardere aanvragen voor transportcapaciteit tijdelijk op een wachtlijst zetten.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Belangrijk om te weten: netcongestie raakt in de eerste plaats nieuwe of zwaardere aansluitingen. Een bestaande aansluiting die al werkt, blijft gewoon werken. Congestie betekent niet dat de stroom bij u wordt afgesloten.',
        ],
      },
      { type: 'h2', text: 'De situatie in de Hoeksche Waard' },
      {
        type: 'p',
        parts: [
          'Netbeheerder Stedin meldde in februari 2024 congestie voor teruglevering, en in december 2024 ook voor afname door grootverbruikers (aansluitingen groter dan 3×80 ampère) in het gebied ',
          { text: 'Hoeksche Waard en Zuidelijk Dordrecht', to: ROUTES.werkgebied },
          '. Die situatie werd destijds ook formeel gemeld bij de Autoriteit Consument & Markt, als onderdeel van een bredere melding voor vrijwel heel Zuid-Holland.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Er wordt wel gewerkt aan uitbreiding: in augustus 2026 ondertekenden Stedin, landelijk netbeheerder TenneT en de gemeente een intentieovereenkomst voor een nieuw ',
          {
            text: 'hoogspanningsstation in de Hoeksche Waard',
            href: 'https://www.stedin.net/over-stedin/wat-doet-stedin/projecten-in-uw-regio/hoogspanningsstation-hoeksche-waard',
          },
          ' (voorkeurslocatie bij Numansdorp). Dat traject staat nog aan het begin: een omgevingsplanprocedure volgt naar verwachting vanaf 2027, en concrete bouw- of opleverdata zijn nog niet vastgesteld. Dat station moet op de langere termijn structureel meer transportcapaciteit voor de regio opleveren.',
        ],
      },
      { type: 'h2', text: 'Wat betekent dit voor uw bedrijfspand?' },
      {
        type: 'p',
        parts: [
          'Of en hoe u netcongestie merkt, hangt sterk af van uw situatie. Er is een belangrijk onderscheid tussen afname (stroom verbruiken) en teruglevering (stroom terugleveren, bijvoorbeeld met zonnepanelen), en tussen grootverbruik (doorgaans aansluitingen groter dan 3×80 ampère) en kleinverbruik (de meeste kleinere bedrijfspanden).',
        ],
      },
      {
        type: 'p',
        parts: [
          'Tot voor kort raakte de wachtlijst voor nieuwe of zwaardere aansluitingen vooral grootverbruikers. Vanaf 1 juli 2026 geldt deze wachtlijst in de Hoeksche Waard ook voor kleinverbruikers, en dus ook voor kleinere bedrijfspanden die een nieuwe aansluiting willen of hun bestaande aansluiting willen verzwaren.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Heeft u nu al een werkende aansluiting en wilt u die niet uitbreiden? Dan verandert er in de praktijk weinig. Wilt u wél een nieuwe aansluiting, een zwaardere aansluiting, of extra teruglevercapaciteit, bijvoorbeeld voor een groter zonnepanelenveld? Dan is een langere wachttijd op dit moment reëel. Hoe dit precies voor uw pand uitpakt, is altijd afhankelijk van uw specifieke aansluiting en de actuele netcapaciteit op dat moment.',
        ],
      },
      { type: 'h2', text: 'Kunt u nog verduurzamen ondanks netcongestie?' },
      {
        type: 'p',
        parts: [
          'Ja, voor de meeste maatregelen wel. Maar niet elke maatregel wordt op dezelfde manier geraakt.',
        ],
      },
      {
        type: 'ul',
        items: [
          [
            'Maatregelen die alleen uw verbruik verlagen, zoals ',
            { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
            ' en ',
            { text: 'LED-verlichting', to: ROUTES.blogPost('led-verlichting-snelste-stap') },
            ', raken de netcapaciteit niet negatief. Integendeel, ze verkleinen juist de kans dat u tegen een grens aanloopt.',
          ],
          [
            'Een ',
            { text: 'warmtepomp', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
            ' vraagt meer capaciteit van uw aansluiting; of dat een probleem is, hangt af van uw huidige aansluiting en of u die moet verzwaren.',
          ],
          [
            { text: 'Zonnepanelen', to: ROUTES.blogPost('zonnepanelen-op-uw-bedrijfspand') },
            ' die u vooral zelf gebruikt lopen minder snel tegen congestie aan dan een systeem dat is bedoeld om fors terug te leveren aan het net.',
          ],
          [
            { text: 'Laadpalen', to: ROUTES.blogPost('laadpalen-op-uw-bedrijfsterrein') },
            ' voor elektrische voertuigen vragen, net als een warmtepomp, extra capaciteit, vooral bij meerdere laadpunten tegelijk.',
          ],
        ],
      },
      {
        type: 'p',
        parts: [
          'De enige manier om dit voor uw eigen pand zeker te weten, is uw huidige aansluiting en verbruiksprofiel laten doorrekenen, en zo nodig bij Stedin navragen wat er nog mogelijk is voordat u investeert.',
        ],
      },
      { type: 'h2', text: 'Wat u zelf kunt doen' },
      {
        type: 'p',
        parts: [
          'RVO onderscheidt voor bedrijven in een congestiegebied meerdere oplossingsrichtingen. Geen ervan is een garantie op extra capaciteit. Het zijn manieren om de ruimte die er wél is, beter te benutten.',
        ],
      },
      { type: 'h3', text: 'Energiebesparing' },
      {
        type: 'p',
        parts: [
          'De eerste en goedkoopste stap is vaak simpelweg minder piekvraag creëren: isolatie, efficiëntere apparatuur en LED-verlichting verlagen uw maximale vermogen en geven zo vaker ruimte binnen uw bestaande aansluiting.',
        ],
      },
      { type: 'h3', text: 'Energiesturing' },
      {
        type: 'p',
        parts: [
          'Met een energiebeheersysteem stuurt u het verbruik van bijvoorbeeld laadpalen of productieprocessen actief bij: apparatuur gaat aan op momenten dat er ruimte is, en uit op piekmomenten. Dit vraagt inzicht in uw verbruik en werkt vooral als uw bedrijfsproces daadwerkelijk flexibel is.',
        ],
      },
      { type: 'h3', text: 'Batterijopslag' },
      {
        type: 'p',
        parts: [
          'Een batterij slaat overtollige elektriciteit, bijvoorbeeld van eigen zonnepanelen, op voor later gebruik en kan tijdelijk extra vermogen leveren bovenop uw aansluiting. Dat helpt in specifieke situaties, maar is geen automatische oplossing voor iedereen: het vraagt ruimte, brandveiligheidseisen en een investering die per situatie fors kan verschillen. Wanneer dit voor uw pand relevant kan worden, en welke fiscale en subsidiemogelijkheden daarbij spelen, leest u in ons artikel over ',
          { text: 'batterijopslag voor uw bedrijfspand', to: ROUTES.blogPost('batterijopslag-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h3', text: 'Capaciteitsbeperkend contract' },
      {
        type: 'p',
        parts: [
          'Met dit type contract spreekt u met de netbeheerder af dat u op aangegeven piekmomenten tijdelijk minder stroom afneemt of teruglevert, in ruil voor een vergoeding. Dit is vooral interessant als uw bedrijfsproces op die momenten daadwerkelijk kan worden bijgestuurd. Het is geen garantie dat er extra capaciteit vrijkomt, maar een manier om bestaande restruimte beter te benutten.',
        ],
      },
      { type: 'h3', text: 'Samenwerken met andere bedrijven' },
      {
        type: 'p',
        parts: [
          'Op een bedrijventerrein kan het lonen om samen met buurbedrijven capaciteit te delen, bijvoorbeeld via cable pooling (één aansluiting voor meerdere opwekbronnen) of een gezamenlijk contract, ook wel een energiehub genoemd. Dit soort collectieve oplossingen staat nog volop in ontwikkeling en vraagt afstemming met meerdere partijen, maar kan juist op een bedrijventerrein in de Hoeksche Waard kansrijk zijn. RVO beschrijft deze en andere opties, met praktijkvoorbeelden en indicatieve kosten, in het ',
          {
            text: 'factsheet over oplossingen bij netcongestie',
            href: 'https://www.rvo.nl/sites/default/files/2024-07/Factsheets-oplossingen-netcongestie-bedrijven-versie-2.pdf',
          },
          '.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Overweegt u een investering zoals een batterij of energiebeheersysteem? Kijk ook naar de mogelijke fiscale voordelen in ons overzicht van ',
          { text: 'EIA, ISDE en SDE++', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Wanneer neemt u contact op met Stedin?' },
      {
        type: 'p',
        parts: [
          'Twijfelt u of uw postcode te maken heeft met congestie? Stedin biedt een ',
          {
            text: 'congestiechecker',
            href: 'https://www.stedin.net/zakelijk/energietransitie/beschikbare-netcapaciteit/congestie',
          },
          ' waarmee u dat kunt nagaan. Neem in ieder geval vroeg contact op met Stedin zodra u concrete plannen heeft voor een nieuwe aansluiting, een zwaardere aansluiting, of een grotere teruglevercapaciteit. Hoe eerder u dit weet, hoe beter u uw planning daarop kunt afstemmen.',
        ],
      },
      { type: 'h2', text: 'Wat SMV Advies wel en niet voor u kan betekenen' },
      {
        type: 'p',
        parts: [
          'SMV Advies kan helpen om het energiegebruik en de verduurzamingsmogelijkheden van uw bedrijfspand in kaart te brengen en maatregelen te beoordelen. SMV kan echter geen netcapaciteit toewijzen of een aansluiting bij Stedin regelen. Dat is en blijft aan de netbeheerder.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Wat wij wél doen: in een ',
          { text: 'QuickScan of Premium-analyse', to: ROUTES.pakketten },
          ' meenemen wat uw huidige aansluiting toelaat, en samen met u bepalen welke maatregelen, in welke volgorde, het meeste opleveren binnen die grenzen. Hoe dat traject eruitziet, leest u in onze ',
          { text: 'werkwijze', to: ROUTES.werkwijze },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Netcongestie is geen reden om verduurzaming helemaal te laten liggen, maar wel een reden om slimmer te plannen: begin met de maatregelen die uw verbruik verlagen, denk vroeg na over uw aansluiting bij grotere stappen, en vraag tijdig bij Stedin na wat er mogelijk is. Zo voorkomt u vertraging op het moment dat u juist wilt doorpakken.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten waar de grootste kansen liggen voor uw pand, rekening houdend met uw huidige aansluiting? Onze gratis energie-indicatie geeft een eerste beeld.',
    },
  },
  {
    slug: 'dakisolatie-voor-uw-bedrijfspand',
    category: 'Isolatie',
    title: 'Dakisolatie voor uw bedrijfspand: waar het echt verschil maakt',
    seoTitle: 'Dakisolatie voor uw bedrijfspand',
    excerpt:
      'Het dak is vaak de grootste warmteverliezer van een bedrijfspand. Hoe u kansen herkent, wat het oplevert en waar u op moet letten.',
    date: '18 juli 2026',
    isoDate: '2026-07-18',
    readTime: '5 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Bij de meeste bedrijfspanden ontstaat het grootste warmteverlies niet via de gevel of de ramen, maar via het dak. Warme lucht stijgt, en bij een bedrijfshal, kantoor of winkelpand met een groot, plat dakoppervlak telt dat extra hard door. Toch is dakisolatie precies de maatregel die ondernemers het langst laten liggen, vaak simpelweg omdat het dak niet zichtbaar is vanaf de vloer.',
        ],
      },
      { type: 'h2', text: 'Hoeveel warmte verliest u eigenlijk via het dak?' },
      {
        type: 'p',
        parts: [
          'Bij een bedrijfspand van vóór 1990 is het dak in veel gevallen helemaal niet of nauwelijks geïsoleerd. Bij dat type pand kan het dak verantwoordelijk zijn voor een aanzienlijk deel van het totale warmteverlies, soms zelfs het grootste deel, simpelweg omdat het dakoppervlak zo groot is ten opzichte van de gevel. Het exacte percentage verschilt sterk per pand: de bouwperiode, het type dakconstructie en de hoogte van de ruimte spelen allemaal mee. Dat is precies waarom we dit per pand doorrekenen in plaats van met één vaste vuistregel te werken.',
        ],
      },
      { type: 'h2', text: 'Isoleren tijdens onderhoud: de meest voordelige route' },
      {
        type: 'p',
        parts: [
          'De beste timing voor dakisolatie is vaak geen los project, maar het moment waarop de dakbedekking toch al aan vervanging toe is. Bij een plat dak met bitumen of EPDM staat die vervanging na verloop van tijd sowieso op de planning, en dat is het natuurlijke moment om isolatie mee te nemen. De meerkosten ten opzichte van alleen een nieuwe dakbedekking zijn dan relatief beperkt, terwijl het isolatie-effect voor jaren vaststaat.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Welke isolatiewaarde daarbij verplicht is, hangt af van de omvang van de werkzaamheden. Vervangt u alleen de isolatielaag van het dak, dan geldt een minimale Rc-waarde van 2,1 m²K/W (Bbl artikel 5.20 lid 2). Wordt de renovatie ingrijpender (meer dan een kwart van de gebouwschil wordt vernieuwd), dan gelden de eisen die ook voor nieuwbouw gelden (Bbl artikel 5.20 lid 4); voor het dak van een utiliteitsgebouw is dat een Rc-waarde van minimaal 6,3 m²K/W (Bbl artikel 4.152). Welke situatie op uw pand van toepassing is, hangt af van de precieze omvang en aard van de werkzaamheden. Uw uitvoerende partij kan dit voor uw project beoordelen.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Vanuit verduurzamingsoogpunt kan het interessant zijn om bij een toch al geplande dakvervanging verder te kijken dan het wettelijke minimum, en de isolatiekeuze in samenhang met de rest van de dakopbouw te bekijken. Of dat voor uw pand financieel aantrekkelijk is, hangt af van de concrete situatie. Dat is geen vaste regel, maar een afweging per project.',
        ],
      },
      { type: 'h2', text: 'Wat het oplevert, naast een lagere energierekening' },
      {
        type: 'p',
        parts: [
          'Een beter geïsoleerd dak merkt u het hele jaar: minder warmteverlies in de winter, maar ook minder hitteopbouw in de zomer. Vooral in kantoren en winkels is dat vaak het verschil tussen een prettig en een onwerkbaar binnenklimaat. Voor personeel en klanten is dat comfortverschil net zo waardevol als de besparing op de energierekening. Benieuwd hoe we dit soort afwegingen maken? Bekijk hoe een advies ',
          { text: 'in de praktijk', to: ROUTES.cases },
          ' tot stand komt.',
        ],
      },
      { type: 'h2', text: 'Waar u op moet letten' },
      {
        type: 'ul',
        items: [
          'Thermische bruggen: aansluitingen bij dakranden, lichtkoepels en doorvoeren blijven vaak de zwakke plekken, ook ná isolatie.',
          'Dampopen of dampdicht: de juiste opbouw voorkomt vochtproblemen in de dakconstructie. Dat is een detail voor een gespecialiseerde dakdekker.',
          'Draagvermogen van de bestaande constructie: extra isolatie en eventuele ballast wegen mee, met name bij oudere hallen.',
          'Bouwregelgeving: bij gedeeltelijke vervanging van de dakisolatie geldt een minimale Rc-waarde van 2,1 m²K/W; bij een ingrijpende renovatie (meer dan een kwart van de gebouwschil) gelden de nieuwbouweisen, voor een utiliteitsgebouw Rc ≥ 6,3 m²K/W (Bbl art. 5.20 en 4.152). Uw uitvoerende partij kan beoordelen welke eis voor uw specifieke project geldt.',
          'Toekomstplannen voor zonnepanelen: overweegt u op termijn zonnepanelen op het dak? Dan is het de moeite waard om de dakopbouw en de isolatiewerkzaamheden in samenhang te bekijken, zodat werkzaamheden niet onnodig dubbel worden uitgevoerd.',
        ],
      },
      { type: 'h2', text: 'Subsidie en terugverdientijd' },
      {
        type: 'p',
        parts: [
          'Of dakisolatie in aanmerking komt voor de EIA hangt af van de exacte uitvoering en de jaarlijkse Energielijst van RVO, en dat wisselt per jaar. In ons overzicht van ',
          { text: 'EIA, ISDE en SDE++', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          ' leggen we uit hoe die regelingen in grote lijnen werken en wanneer ze relevant zijn.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Qua terugverdientijd hoort dakisolatie vaak bij de maatregelen met de kortste terugverdientijd van alle bouwkundige ingrepen, juist omdat de meerkosten bij een toch al geplande dakvervanging beperkt zijn. De exacte terugverdientijd hangt af van uw huidige situatie, het type dak en de energieprijzen. Dat kunnen we in een ',
          { text: 'QuickScan', to: ROUTES.pakketten },
          ' concreet voor uw pand berekenen.',
        ],
      },
      {
        type: 'callout',
        title: 'Vaak de eerste stap vóór een warmtepomp',
        text: [
          'Overweegt u ook een warmtepomp? Een goed geïsoleerd dak is meestal de voorwaarde om die efficiënt te laten draaien. Lees meer in ',
          { text: 'De warmtepomp in het mkb', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Het dak is voor veel bedrijfspanden de plek waar de grootste en snelst terugverdiende winst te behalen valt, zeker wanneer er toch al onderhoud aan de dakbedekking op de planning staat. De enige manier om te weten of dat ook voor uw pand geldt, is het daadwerkelijk laten doorrekenen. Bekijk hoe zo’n traject er bij ons uitziet in onze ',
          { text: 'werkwijze', to: ROUTES.werkwijze },
          '.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Benieuwd of dakisolatie ook bij uw pand de grootste winst oplevert? Onze gratis energie-indicatie geeft in een paar minuten een eerste beeld.',
    },
  },
  {
    slug: 'eia-isde-sde-subsidies',
    category: 'Subsidies',
    title: 'EIA, ISDE en SDE++: welke subsidie past bij uw verduurzaming?',
    seoTitle: 'EIA, ISDE en SDE++: welke subsidie past?',
    excerpt:
      'Subsidies kunnen de terugverdientijd van maatregelen fors verkorten. Een overzicht van de belangrijkste regelingen en wanneer ze van toepassing zijn.',
    date: '4 juli 2026',
    isoDate: '2026-07-04',
    readTime: '8 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Subsidies en fiscale regelingen kunnen de terugverdientijd van een verduurzamingsmaatregel flink verkorten, maar het landschap van EIA, ISDE, SDE++ en KIA is voor de meeste ondernemers verwarrend. Dit artikel legt de belangrijkste regelingen op hoofdlijnen uit, inclusief de vraag of u ze kunt combineren. Percentages, drempelbedragen en voorwaarden wijzigen jaarlijks, dus controleer de actuele voorwaarden altijd bij RVO.nl of vraag het ons na.',
        ],
      },
      { type: 'h2', text: 'EIA: Energie-investeringsaftrek' },
      {
        type: 'p',
        parts: [
          'De EIA is geen subsidie in de vorm van een uitkering, maar een fiscaal voordeel: u mag een percentage van het investeringsbedrag extra aftrekken van de winst, bovenop de normale afschrijving. In 2026 bedraagt dit percentage 40%, met een minimum van € 2.500 per bedrijfsmiddel. Dat levert alleen voordeel op als de investering ook daadwerkelijk op de jaarlijkse Energielijst van RVO staat. Dat is een lijst met technische maatregelen die per jaar wordt vastgesteld. De melding bij RVO moet binnen 3 maanden na het aangaan van de investeringsverplichting worden gedaan, dus vóórdat u definitief tekent bij een leverancier of installateur. Ook ',
          { text: 'LED-verlichting', to: ROUTES.blogPost('led-verlichting-snelste-stap') },
          ' kan, afhankelijk van het type en de toepassing, op deze lijst staan. De EIA is bovendien te combineren met de kleinschaligheidsinvesteringsaftrek (KIA, zie verderop).',
        ],
      },
      { type: 'h2', text: 'ISDE: Investeringssubsidie duurzame energie en energiebesparing' },
      {
        type: 'p',
        parts: [
          'De ISDE is wél een directe subsidie-uitkering, geen belastingaftrek. Voor mkb-bedrijfspanden is deze regeling met name relevant voor ',
          { text: 'warmtepompen', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          ', en daarnaast voor zonneboilers en kleinschalige windturbines. Isolatiemaatregelen komen voor zakelijke gebruikers niet in aanmerking voor de ISDE. Voor zakelijke zonnepanelen is de ISDE inmiddels afgeschaft. Voor zonnepanelen resteren vooral fiscale voordelen zoals de EIA en de kleinschaligheidsinvesteringsaftrek (KIA). Voor warmtepompen geldt de ISDE nog wel, met een subsidiebedrag dat afhangt van het vermogen en type installatie; voor warmtepompen tot 70 kW geldt sinds 2024 een minimaal energielabel A++. Belangrijk: u vraagt de subsidie aan vóórdat u akkoord geeft op de offerte van de installateur, niet achteraf.',
        ],
      },
      { type: 'h2', text: 'SDE++: Stimulering Duurzame Energieproductie en Klimaattransitie' },
      {
        type: 'p',
        parts: [
          'De SDE++ is primair bedoeld voor grootschalige of energie-intensieve investeringen die een aanzienlijke CO₂-reductie opleveren, en kent een aanvraagproces dat is toegesneden op dat soort projecten. Voor een individueel mkb-bedrijfspand van bescheiden omvang is deze regeling meestal minder relevant. Zodra het gaat om een grotere installatie, bijvoorbeeld een omvangrijk warmtepompsysteem of een groot zonnepanelenveld, kan het de moeite waard zijn om te laten checken of de SDE++ alsnog in beeld komt.',
        ],
      },
      { type: 'h2', text: 'KIA: kleinschaligheidsinvesteringsaftrek naast EIA' },
      {
        type: 'p',
        parts: [
          'Naast de EIA bestaat de kleinschaligheidsinvesteringsaftrek (KIA): een algemene fiscale aftrek voor bedrijfsinvesteringen, niet specifiek gericht op verduurzaming. Het aftrekpercentage hangt af van uw totale investeringsbedrag in een jaar en loopt in 2026 op tot 28% in de laagste schijf, met een aflopend voordeel bij hogere investeringsbedragen. Volgens de Belastingdienst is de KIA te combineren met de EIA. Omdat de exacte schijven en drempelbedragen jaarlijks worden vastgesteld en de KIA breder is dan alleen verduurzaming, raden we aan de actuele bedragen bij de Belastingdienst te checken of dit met uw boekhouder te bespreken.',
        ],
      },
      { type: 'h2', text: 'Kunt u deze regelingen combineren?' },
      {
        type: 'p',
        parts: [
          'EIA en KIA zijn volgens de Belastingdienst te combineren. Voor de combinatie van EIA met ISDE of met SDE++ op dezelfde investering geeft de officiële informatie geen eenduidig antwoord. Controleer daarom vóór aanvraag altijd de actuele voorwaarden voor samenloop bij RVO, of laat dit voor uw specifieke situatie nagaan.',
        ],
      },
      {
        type: 'table',
        headers: ['Regeling', 'Type', 'Voor wie', 'Waarvoor', 'Aandachtspunt'],
        rows: [
          [
            'EIA',
            'Fiscale aftrek',
            'Ondernemers (IB/Vpb-plichtig)',
            'Bedrijfsmiddelen op de jaarlijkse Energielijst',
            'Meld binnen 3 maanden na de investeringsverplichting, vóór ondertekening',
          ],
          [
            'ISDE (zakelijk)',
            'Directe subsidie',
            'Zakelijke gebruikers',
            'Warmtepomp, zonneboiler, kleinschalige windturbine (geen isolatie)',
            'Vraag aan vóórdat u akkoord geeft op de offerte',
          ],
          [
            'SDE++',
            'Exploitatiesubsidie',
            'Bedrijven/non-profits met doorgaans een grootverbruikersaansluiting',
            'Grootschalige duurzame energieproductie of CO₂-reductie',
            'Meestal niet relevant voor een individueel mkb-bedrijfspand van bescheiden omvang',
          ],
          [
            'KIA',
            'Fiscale aftrek (algemeen)',
            'Ondernemers met bedrijfsinvesteringen',
            'Bedrijfsmiddelen in het algemeen',
            'Percentage hangt af van totale jaarinvestering; combineerbaar met EIA',
          ],
        ],
      },
      { type: 'h2', text: 'Welke regeling past bij welke maatregel?' },
      {
        type: 'p',
        parts: [
          'Welke regeling relevant is, hangt sterk af van de maatregel zelf. ',
          { text: 'Dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          ' komt voor zakelijke gebruikers niet in aanmerking voor de ISDE, maar kan onder voorwaarden in aanmerking komen voor de EIA als de precieze uitvoering op de Energielijst staat. Datzelfde geldt voor maatregelen die u neemt om te voldoen aan de ',
          { text: 'energielabel C-verplichting', to: ROUTES.blogPost('energielabel-c-verplicht-bedrijfspand') },
          ': die kunnen soms óók op de Energielijst staan, maar dat is geen automatisme. De exacte technische omschrijving is bepalend. Voor een warmtepomp is doorgaans de ISDE het eerste aanknopingspunt; of de EIA daarnaast van toepassing kan zijn op dezelfde investering, hangt af van de actuele samenloopvoorwaarden (zie hierboven).',
        ],
      },
      { type: 'h2', text: 'Subsidie voor het advies zelf: de SVM-regeling' },
      {
        type: 'p',
        parts: [
          'Minder bekend, maar voor de eerste stap juist relevant: er bestaat een regeling gericht op het verduurzamingsadvies zelf, de Subsidieregeling Verduurzaming MKB (SVM), die een deel van de advieskosten kan vergoeden. De precieze voorwaarden en het openstaande budget wisselen, dus vraag ons gerust of uw traject hiervoor in aanmerking komt.',
        ],
      },
      { type: 'h2', text: 'Praktisch: wanneer en hoe combineren' },
      {
        type: 'ul',
        items: [
          'Vraag subsidies aan vóórdat u een verplichting aangaat bij een leverancier of installateur. Achteraf aanvragen is bij veel regelingen niet meer mogelijk.',
          'Budgetten zijn vaak jaarlijks vastgesteld en kunnen op zijn voordat het jaar om is. Vroeg beginnen loont.',
          'Regelingen zijn deels te combineren, maar niet altijd: de exacte samenloop verschilt per maatregel en per jaar.',
          'Bewaar alle offertes en technische specificaties; die zijn nodig bij zowel de aanvraag als een eventuele controle achteraf.',
        ],
      },
      {
        type: 'callout',
        title: 'Wij nemen dit voor u door',
        text: [
          'Vanaf het Premium Pakket voeren we standaard een subsidie-check uit en adviseren we over de regelingen die op uw situatie van toepassing zijn. Bij het Gold Pakket helpen we ook met de daadwerkelijke aanvraag bij het RVO. Twijfelt u welke regelingen voor uw pand van toepassing zijn? ',
          { text: 'Neem gerust contact met ons op', to: ROUTES.contact },
          '.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'EIA, ISDE, SDE++ en KIA zijn geen keuzemenu waar u zomaar één regeling uit pikt: welke van toepassing zijn, hangt af van het type maatregel, de schaal van de investering en het moment waarop u aanvraagt. Soms is meer dan één regeling tegelijk relevant. De grootste winst zit vaak niet in het kennen van de regelingen zelf, maar in het op tijd checken vóórdat u een investering vastlegt.',
        ],
      },
    ],
    cta: {
      label: 'Bekijk de pakketten',
      to: ROUTES.pakketten,
      text: 'Wilt u weten welke subsidies concreet van toepassing zijn op uw bedrijfspand? Vanaf het Premium Pakket nemen we dit standaard mee.',
    },
  },
  {
    slug: 'warmtepomp-in-het-mkb',
    category: 'Installaties',
    title: 'De warmtepomp in het mkb: wanneer is het de juiste stap?',
    seoTitle: 'Warmtepomp in het mkb: wanneer de juiste stap?',
    excerpt:
      'Een warmtepomp is duurzaam, maar alleen slim als uw pand er klaar voor is. Lees wanneer het werkt en wat u vooraf moet regelen.',
    date: '20 juni 2026',
    isoDate: '2026-06-20',
    readTime: '5 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Een warmtepomp is voor veel mkb-bedrijfspanden een logische stap richting een lagere energierekening en minder gasverbruik. Maar een warmtepomp is geen één-op-één vervanging van een cv-ketel: hij werkt het efficiëntst bij lagere aanvoertemperaturen, en dat stelt eisen aan het pand die niet elk bedrijfspand direct vervult.',
        ],
      },
      { type: 'h2', text: 'Hybride of volledig elektrisch' },
      {
        type: 'p',
        parts: [
          'Een hybride warmtepomp werkt samen met de bestaande cv-ketel: de warmtepomp neemt het grootste deel van de verwarming voor zijn rekening, en de ketel springt alleen bij op de koudste dagen. Dat maakt een hybride oplossing vaak een logische tussenstap, zeker bij een bestaande installatie die nog in goede staat is. Een volledig elektrische (all-electric) warmtepomp vervangt de ketel helemaal, maar vraagt wel meer van de schil van het pand: goede isolatie en meestal lage-temperatuurafgifte, zoals vloerverwarming of grotere radiatoren.',
        ],
      },
      { type: 'h2', text: 'Is uw pand er klaar voor?' },
      {
        type: 'p',
        parts: [
          'Het isolatieniveau van het pand is bepalend. Lage-temperatuurverwarming werkt het best in een pand waar de warmte niet meteen wegloopt via dak, gevel of glas. Bij een matig geïsoleerd pand is een warmtepomp technisch vaak nog wel mogelijk, maar dan met een lager rendement dan verwacht. Wij zien in de praktijk regelmatig dat dakisolatie de logische stap vóór een warmtepomp is: lees meer in ons artikel over ',
          { text: 'dakisolatie voor uw bedrijfspand', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          '.',
        ],
      },
      { type: 'h2', text: 'De elektrische aansluiting' },
      {
        type: 'p',
        parts: [
          'Naast het pand zelf speelt ook het elektriciteitsnet een rol. Een warmtepomp, en al helemaal in combinatie met ',
          { text: 'zonnepanelen', to: ROUTES.blogPost('zonnepanelen-op-uw-bedrijfspand') },
          ' of ',
          { text: 'laadpalen', to: ROUTES.blogPost('laadpalen-op-uw-bedrijfsterrein') },
          ', vraagt meer capaciteit van uw aansluiting. Is een zwaardere aansluiting nodig, dan kan die aanvraag terechtkomen op een wachtlijst als er in uw gebied netcongestie speelt. In de Hoeksche Waard is dat sinds kort ook voor kleinere aansluitingen het geval. Wat dit precies betekent en wat u eraan kunt doen, leest u in ons artikel over ',
          { text: 'netcongestie in de Hoeksche Waard', to: ROUTES.blogPost('netcongestie-hoeksche-waard') },
          '. Neem dit vroeg in het traject mee, zodat het niet pas bij de uitvoering als verrassing naar voren komt.',
        ],
      },
      { type: 'h2', text: 'Kosten en subsidie' },
      {
        type: 'p',
        parts: [
          'Voor zakelijke warmtepompen is de ISDE-subsidie op dit moment nog beschikbaar, met een bedrag dat afhangt van het vermogen en type systeem. Afhankelijk van de exacte installatie kan daarnaast de EIA van toepassing zijn. Een volledig overzicht van de regelingen staat in ons artikel over ',
          { text: 'EIA, ISDE en SDE++', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '.',
        ],
      },
      { type: 'h2', text: 'Waar u op moet letten' },
      {
        type: 'ul',
        items: [
          'Geluid: de buitenunit maakt geluid. Bij een pand dicht op de buren of in een woonomgeving is de plaatsing een aandachtspunt.',
          'Onderhoud: SMV Advies adviseert en begeleidt, maar voert zelf geen installatie of onderhoud uit. Daarvoor verwijzen we u naar uw installateur.',
          'Fasering: een hybride tussenstap kan verstandiger zijn dan in één keer volledig overstappen, zeker als de bestaande ketel nog niet aan vervanging toe is.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Een warmtepomp is voor veel bedrijfspanden een goede stap, maar het rendement staat of valt met de staat van het pand en de beschikbare aansluitcapaciteit. Een gedegen doorrekening vooraf voorkomt dat u investeert in een installatie die onder haar mogelijkheden blijft presteren. Onze ',
          { text: 'pakketten', to: ROUTES.pakketten },
          ' bieden zo’n doorrekening, van een eerste QuickScan tot een volledige analyse.',
        ],
      },
    ],
    cta: {
      label: 'Bekijk hoe dit in de praktijk werkt',
      to: ROUTES.cases,
      text: 'Benieuwd hoe we dit soort afwegingen maken? Bekijk hoe een advies in de praktijk tot stand komt.',
    },
  },
  {
    slug: 'led-verlichting-snelste-stap',
    category: 'Efficiëntie',
    title: 'LED-verlichting: de snelste verduurzamingsstap die er is',
    seoTitle: 'LED-verlichting: de snelste verduurzamingsstap',
    excerpt: 'Verlichting is zichtbaar, meetbaar en snel terug te verdienen. Waarom LED voor veel bedrijven de ideale eerste stap is.',
    date: '5 juni 2026',
    isoDate: '2026-06-05',
    readTime: '4 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Van alle verduurzamingsmaatregelen is LED-verlichting meestal de laagdrempeligste: de investering is relatief beperkt, de uitvoering is snel, en het effect is direct zichtbaar op de energierekening. Voor veel ondernemers is dit dan ook de eerste stap, nog vóór grotere ingrepen zoals ',
          { text: 'isolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          ' of ',
          { text: 'een warmtepomp', to: ROUTES.blogPost('warmtepomp-in-het-mkb') },
          '.',
        ],
      },
      { type: 'h2', text: 'Waarom oude verlichting zoveel kost' },
      {
        type: 'p',
        parts: [
          'TL-verlichting en ouder type armaturen zetten een aanzienlijk deel van hun energieverbruik om in warmte in plaats van licht. LED doet dat veel efficiënter, met doorgaans een flinke reductie in het verbruik voor dezelfde hoeveelheid licht. In een hal, showroom of kantoor met verlichting die vrijwel de hele werkdag brandt, telt dat verschil rechtstreeks door in de energierekening.',
        ],
      },
      { type: 'h2', text: 'Meer dan alleen de lamp' },
      {
        type: 'p',
        parts: [
          'De grootste besparing zit niet altijd in de lamp zelf, maar in hoe de verlichting wordt aangestuurd. Aanwezigheidsdetectie zorgt dat verlichting uitgaat in ruimtes die niemand gebruikt, en daglichtsturing dimt armaturen automatisch bij voldoende daglicht. Vooral in showrooms, magazijnen en hallen die niet continu bezet zijn, is dit vaak een grotere besparing dan de overstap naar LED alleen.',
        ],
      },
      { type: 'h2', text: 'Kosten en terugverdientijd' },
      {
        type: 'p',
        parts: [
          'De terugverdientijd van LED hangt sterk af van het aantal branduren: een bedrijfshal die lange dagen draait, verdient de investering doorgaans sneller terug dan een kantoor met beperkte openingstijden. Afhankelijk van het type armatuur en de toepassing kan LED-verlichting daarnaast in aanmerking komen voor de EIA. Zie ons overzicht van ',
          { text: 'EIA, ISDE en SDE++', to: ROUTES.blogPost('eia-isde-sde-subsidies') },
          '. Dit soort maatregelen met een korte terugverdientijd staat bovendien vaak op de Erkende Maatregelenlijst binnen de energiebesparingsplicht die voor veel bedrijfspanden geldt. Meer hierover leest u in ons artikel over ',
          { text: 'de energiebesparingsplicht', to: ROUTES.blogPost('energiebesparingsplicht-voor-uw-bedrijfspand') },
          '. Bekijk hoe we dat ',
          { text: 'in de praktijk', to: ROUTES.cases },
          ' afwegen.',
        ],
      },
      { type: 'h2', text: 'Waar u op moet letten' },
      {
        type: 'ul',
        items: [
          'Kies niet automatisch de goedkoopste armaturen: kleurweergave en flikkervrij licht maken op de werkvloer echt verschil.',
          'Check de bestaande bedrading en dimbaarheid vooraf, want niet elk systeem is zonder meer geschikt voor sturing.',
          'Denk verder dan alleen vervanging: aanwezigheidsdetectie en daglichtsturing leveren vaak de grootste aanvullende winst.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'LED-verlichting is zelden de maatregel met de grootste absolute besparing, maar wel vrijwel altijd de snelste. Voor wie wil beginnen zonder meteen een grote investering te doen, is dit doorgaans de logische eerste stap, ook als aanvulling op grotere maatregelen zoals isolatie, zoals we bespreken in ons artikel over ',
          { text: 'verborgen energieverspillers', to: ROUTES.blogPost('verborgen-energieverspillers') },
          '.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten wat LED-verlichting concreet oplevert voor uw pand? Onze gratis energie-indicatie geeft direct een eerste inschatting.',
    },
  },
  {
    slug: 'verborgen-energieverspillers',
    category: 'Inzicht',
    title: 'Verborgen energieverspillers in uw bedrijfspand',
    excerpt: 'Soms zijn het de onopvallende dingen die jaarlijks veel kosten. Vijf verspillers die in een QuickScan vaak boven water komen.',
    date: '22 mei 2026',
    isoDate: '2026-05-22',
    readTime: '5 min',
    bodyAvailable: true,
    sections: [
      {
        type: 'p',
        parts: [
          'Niet elke besparing zit in een grote installatie. Regelmatig blijkt tijdens een QuickScan dat een fors deel van de energierekening wordt veroorzaakt door kleine, onopvallende zaken die jarenlang niemand is opgevallen. Vijf verspillers die we het vaakst tegenkomen.',
        ],
      },
      { type: 'h2', text: '1. Persluchtlekken' },
      {
        type: 'p',
        parts: [
          'Bedrijven met een compressor voor persluchtgereedschap of productieapparatuur verliezen vaak een aanzienlijk deel van de geproduceerde perslucht via lekkende slangen, koppelingen en afsluiters. Perslucht opwekken is relatief energie-intensief, dus elke lekkage kost structureel geld, vaak zonder dat iemand het merkt, omdat de compressor gewoon blijft draaien.',
        ],
      },
      { type: 'h2', text: '2. Verlichting die onnodig blijft branden' },
      {
        type: 'p',
        parts: [
          'Verlichting in magazijnen, gangen en opslagruimtes blijft regelmatig de hele dag branden, ook als er niemand aanwezig is. Aanwezigheidsdetectie is vaak een kleine ingreep met direct effect. Zie ook ons artikel over ',
          { text: 'LED-verlichting', to: ROUTES.blogPost('led-verlichting-snelste-stap') },
          '.',
        ],
      },
      { type: 'h2', text: '3. Sluimerverbruik buiten werktijd' },
      {
        type: 'p',
        parts: [
          'Machines, computers en apparatuur die in stand-by blijven staan buiten werktijd, tellen op. Bij een pand met veel apparatuur kan dit sluimerverbruik oplopen tot een verrassend aandeel van het totale verbruik buiten de openingstijden. Tijdschakelaars en een simpele instructie aan het einde van de werkdag lossen dit vaak al grotendeels op.',
        ],
      },
      { type: 'h2', text: '4. Slecht afgestelde verwarming en ventilatie' },
      {
        type: 'p',
        parts: [
          'Een te hoog ingestelde thermostaat, verwarming en ventilatie die niet op elkaar zijn afgestemd, of deuren die bij laden en lossen structureel openstaan: dit soort dagelijkse gewoontes kost meer dan de meeste ondernemers verwachten. Het raakt ook aan de bouwkundige schil van het pand. Zie ons artikel over ',
          { text: 'dakisolatie', to: ROUTES.blogPost('dakisolatie-voor-uw-bedrijfspand') },
          ' voor de grotere, structurele kant hiervan, en ons artikel over ',
          { text: 'ventilatie in uw bedrijfspand', to: ROUTES.blogPost('ventilatie-in-uw-bedrijfspand') },
          ' voor de wettelijke eisen en besparingsmogelijkheden bij ventilatie specifiek.',
        ],
      },
      { type: 'h2', text: '5. Verouderde, verkeerd gedimensioneerde installaties' },
      {
        type: 'p',
        parts: [
          'Een cv-ketel of compressor die te groot is gedimensioneerd voor de werkelijke vraag, schakelt voortdurend aan en uit in plaats van gelijkmatig te moduleren. Dat is inefficiënter én slijtagegevoeliger dan een installatie die goed is afgestemd op het werkelijke verbruik.',
        ],
      },
      { type: 'h2', text: 'Waarom dit vaak onopgemerkt blijft' },
      {
        type: 'p',
        parts: [
          'De meeste bedrijfspanden hebben één energiemeter voor het hele pand. Zonder uitsplitsing per functie (verlichting, verwarming, productieapparatuur) ziet u alleen de totale rekening, niet waar het verbruik precies vandaan komt. Dat maakt het lastig om zelf te bepalen waar de winst zit. Bekijk hoe we dit soort verborgen kosten ',
          { text: 'in de praktijk', to: ROUTES.cases },
          ' in kaart brengen.',
        ],
      },
      {
        type: 'callout',
        title: 'De eerste stap is inzicht',
        text: [
          'Een ',
          { text: 'QuickScan', to: ROUTES.pakketten },
          ' brengt deze verspillers concreet in kaart voor uw eigen pand, inclusief een inschatting van wat oplossen ervan oplevert.',
        ],
      },
      { type: 'h2', text: 'Conclusie' },
      {
        type: 'p',
        parts: [
          'Grote maatregelen krijgen de meeste aandacht, maar de kleine, verborgen verspillers zijn vaak het snelst en goedkoopst op te lossen. Inzicht is daarbij de eerste en belangrijkste stap.',
        ],
      },
    ],
    cta: {
      label: 'Start de gratis energie-indicatie',
      to: ROUTES.energieIndicatie,
      text: 'Wilt u weten welke verborgen verspillers in uw pand meespelen? Begin met onze gratis energie-indicatie.',
    },
  },
]

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

/**
 * Health-check 2026-10-15: twee artikelen stonden met een `isoDate` in de
 * toekomst (12 en 29 november) toch al in de publieke bloglijst, de sitemap
 * en als "index, follow" geïndexeerde pagina — ongewenst voortijdig
 * gepubliceerd. `isGepubliceerd()` is de ene, hergebruikte bron van
 * waarheid voor "mag dit artikel nu publiek zichtbaar/indexeerbaar zijn",
 * gebruikt door zowel Blog.jsx (lijst) als BlogPost.jsx (noindex). Lexicale
 * vergelijking van twee ISO-datumstrings (YYYY-MM-DD) is hier correct en
 * tijdzone-onafhankelijk — geen Date-rekenwerk nodig.
 */
export function isGepubliceerd(post, vandaagIso = new Date().toISOString().slice(0, 10)) {
  return post.isoDate <= vandaagIso
}

export const PUBLISHED_BLOG_POSTS = BLOG_POSTS.filter((post) => isGepubliceerd(post))
