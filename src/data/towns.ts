import { EXTRA_TOWN_PAGES } from './townCatalog';

/** Meta description for a town page. */
export function townSeoTitle(city: string): string {
  return `Junk Removal and Shed Removal in ${city}, OR | Bare Acre Hauling`;
}

export function townMetaDescription(city: string): string {
  return `Junk removal and light demolition in ${city}, OR. Sheds, decks, cleanouts, and yard debris. Text a photo for a price.`;
}

/**
 * Town landing pages.
 *
 * Hero photos are shared job shots in public/towns/<photoKey>.webp and .jpg.
 * Several towns point at the same photoKey so the file is stored once.
 * To give one town its own photo later, add public/towns/<new-key>.webp and
 * .jpg, then change that town's photoKey and hero paths.
 */

export type TownHero = {
  webp: string;
  jpg: string;
  avif?: string;
  webpSrcSet?: string;
  jpgSrcSet?: string;
  avifSrcSet?: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position so the subject stays in the hero crop. */
  objectPosition: string;
};

function jobHero(
  stem: string,
  alt: string,
  objectPosition: string,
  width: number,
  height: number,
  widths: readonly number[],
): TownHero {
  const fallback = widths.includes(1000) ? 1000 : widths[widths.length - 1];
  const set = (ext: 'avif' | 'webp' | 'jpg') =>
    widths.map((item) => `/work/jobs/${stem}-${item}.${ext} ${item}w`).join(', ');
  return {
    webp: `/work/jobs/${stem}-${fallback}.webp`,
    jpg: `/work/jobs/${stem}-${fallback}.jpg`,
    avif: `/work/jobs/${stem}-${fallback}.avif`,
    webpSrcSet: set('webp'),
    jpgSrcSet: set('jpg'),
    avifSrcSet: set('avif'),
    width,
    height,
    alt,
    objectPosition,
  };
}

export type TownCounty = 'Clackamas County' | 'Marion County' | 'Washington County' | 'Yamhill County';

export type TownPage = {
  slug: string;
  photoKey: string;
  city: string;
  /** Label in the pricing town picker. Defaults to city. */
  pickerName: string;
  /** Schema place type. Unincorporated communities use Place. */
  placeType: 'City' | 'Place';
  county: TownCounty;
  group: 'clackamas' | 'marion' | 'also';
  nearby: string[];
  title: string;
  description: string;
  h1: string;
  lead: string;
  detail: string;
  hero: TownHero;
  faqs?: { question: string; answer: string }[];
};

const YARD: TownHero = {
  webp: '/towns/yard-debris.webp',
  jpg: '/towns/yard-debris.jpg',
  width: 1000,
  height: 1333,
  alt: 'Dump trailer loaded with yard debris, branches, and an old lawn mower',
  objectPosition: 'center 68%',
};

const OWNER_UNLOADING: TownHero = {
  webp: '/towns/owner-unloading.webp',
  jpg: '/towns/owner-unloading.jpg',
  width: 901,
  height: 1600,
  alt: 'Bare Acre Hauling owner in a green shirt unloading junk from the dump trailer',
  objectPosition: '68% 24%',
};

const LOG_HOME_TRAILER: TownHero = {
  webp: '/towns/log-home-trailer.webp',
  jpg: '/towns/log-home-trailer.jpg',
  width: 920,
  height: 1227,
  alt: 'Dump trailer and wheelbarrow parked in front of a log home during a cleanup',
  objectPosition: 'center 38%',
};

const LUMBER: TownHero = {
  webp: '/towns/lumber-pile.webp',
  jpg: '/towns/lumber-pile.jpg',
  width: 780,
  height: 1040,
  alt: 'Cut logs, lumber, and wood rounds piled on a wooded lot before haul-away',
  objectPosition: 'center 30%',
};

const UNLOADING_WOOD: TownHero = {
  webp: '/towns/unloading-wood.webp',
  jpg: '/towns/unloading-wood.jpg',
  width: 1000,
  height: 1333,
  alt: 'White truck dumping a trailer load of lumber and logs beside a rural road',
  objectPosition: 'center 42%',
};

const LOG_HOME_LOADED: TownHero = {
  webp: '/towns/log-home-loaded.webp',
  jpg: '/towns/log-home-loaded.jpg',
  width: 920,
  height: 1227,
  alt: 'Trailer loaded with scrap lumber parked in front of a log home',
  objectPosition: 'center 40%',
};

const OWNER_CUSTOMER: TownHero = {
  webp: '/towns/owner-and-customer.webp',
  jpg: '/towns/owner-and-customer.jpg',
  width: 1100,
  height: 1467,
  alt: 'Bare Acre Hauling owner in a green shirt standing with a customer beside a loaded trailer',
  objectPosition: 'center 42%',
};

const TRUCK: TownHero = {
  webp: '/towns/truck-and-trailer.webp',
  jpg: '/towns/truck-and-trailer.jpg',
  width: 1100,
  height: 1467,
  alt: 'Pickup truck towing a loaded junk removal trailer',
  objectPosition: 'center 40%',
};

export const TOWN_GROUPS: { id: TownPage['group']; title: string; note: string }[] = [
  {
    id: 'clackamas',
    title: 'Clackamas County',
    note: 'Cities and unincorporated communities in Clackamas County, including Molalla.',
  },
  {
    id: 'marion',
    title: 'Marion County',
    note: 'Cities and unincorporated communities in Marion County, from the 99E towns down through Salem and the Santiam Canyon.',
  },
  {
    id: 'also',
    title: 'Also Serving',
    note: 'Tigard, Tualatin, and Newberg.',
  },
];

const CORE_TOWN_PAGES: TownPage[] = [
  {
    slug: 'junk-removal-molalla',
    photoKey: 'town-molalla-street',
    city: 'Molalla',
    pickerName: 'Molalla',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-mulino', 'junk-removal-beavercreek', 'junk-removal-canby'],
    title: 'Junk Removal in Molalla, OR | Bare Acre Hauling',
    description: townMetaDescription('Molalla'),
    h1: 'Junk Removal in Molalla, OR',
    lead:
      'Bare Acre Hauling is based in Molalla. Downtown, the neighborhoods off OR-213, and the acreage toward the Molalla River are all a short drive from the shop. Garage cleanouts, furniture, appliances, yard debris, and shop piles are everyday work here.',
    detail:
      'A lot of Molalla jobs sit behind a shop, along a fence, or in a garage that filled up over a few winters. Text a photo from the driveway or the back lot and Tanner will send a price. You approve it before anything is loaded.',
    hero: jobHero(
      'town-molalla-street',
      'Bare Acre Hauling dump trailer loaded with household junk, parked on a Molalla street',
      'center 48%',
      1500,
      2000,
      [400, 640, 1000, 1200, 1500],
    ),
    faqs: [
      {
        question: 'Are you based in Molalla?',
        answer: 'Yes. Bare Acre Hauling is based in Molalla. Tanner prices the job, and you deal directly with him.',
      },
      {
        question: 'Do you haul shop and acreage piles around Molalla?',
        answer: 'Yes. Garage cleanouts, furniture, appliances, yard debris, and junk behind a shop or along a fence are regular Molalla jobs. Text a photo for a price.',
      },
      {
        question: 'How do I get a price in Molalla?',
        answer: 'Text a photo of what you need hauled. You approve the price before we load.',
      },
    ],
  },
  {
    slug: 'junk-removal-mulino',
    photoKey: 'yard-debris',
    city: 'Mulino',
    pickerName: 'Mulino',
    county: 'Clackamas County',
    placeType: 'Place',
    group: 'clackamas',
    nearby: ['junk-removal-molalla', 'junk-removal-beavercreek', 'junk-removal-oregon-city'],
    title: 'Junk Removal in Mulino, OR | Bare Acre Hauling',
    description: townMetaDescription('Mulino'),
    h1: 'Junk Removal in Mulino, OR',
    lead:
      'Mulino is the next stop north of Molalla on OR-213, a short drive before the highway keeps going toward Oregon City. Houses sit on bigger lots, with small acreage mixed in.',
    detail:
      'Garage cleanouts, brush, and junk from a shop or outbuilding are the usual jobs. Text a photo and we\'ll send a price.',
    hero: YARD,
  },
  {
    slug: 'junk-removal-beavercreek',
    photoKey: 'log-home-loaded',
    city: 'Beavercreek',
    pickerName: 'Beavercreek',
    county: 'Clackamas County',
    placeType: 'Place',
    group: 'clackamas',
    nearby: ['junk-removal-oregon-city', 'junk-removal-estacada', 'junk-removal-molalla'],
    title: 'Junk Removal in Beavercreek, OR | Bare Acre Hauling',
    description: townMetaDescription('Beavercreek'),
    h1: 'Junk Removal in Beavercreek, OR',
    lead:
      'Beavercreek is northeast of Molalla, along Beavercreek Road between Oregon City and the road out to Estacada. The places are spread out.',
    detail:
      'We haul yard debris, shop and barn cleanups, and household junk off acreage. From Molalla we head north on OR-213, then east. Text a photo of the pile.',
    hero: LOG_HOME_LOADED,
  },
  {
    slug: 'junk-removal-canby',
    photoKey: 'town-canby-load',
    city: 'Canby',
    pickerName: 'Canby',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-molalla', 'junk-removal-hubbard', 'junk-removal-aurora'],
    title: 'Junk Removal in Canby, OR | Bare Acre Hauling',
    description: townMetaDescription('Canby'),
    h1: 'Junk Removal in Canby, OR',
    lead:
      'Canby sits just north of Molalla, on the 99E side of Clackamas County. We haul from in-town neighborhoods and from the acreage roads outside the city. A fridge, a packed garage, or furniture after a move is a normal Canby call.',
    detail:
      'Canby jobs often mix household junk with a washer, a couch, or a mattress that will not fit in a car. Text a photo of the pile and the nearest cross street. You approve the price before we load.',
    hero: jobHero(
      'town-canby-load',
      'Dump trailer on a gravel drive loaded with a refrigerator, mattress, and couch',
      'center 46%',
      1380,
      2000,
      [400, 640, 1000, 1200, 1380],
    ),
    faqs: [
      {
        question: 'Do you pick up appliances in Canby?',
        answer: 'Yes. Refrigerators, washers, dryers, and similar household appliances are part of junk removal in Canby. Text a photo for a price.',
      },
      {
        question: 'Can you clear a Canby garage or move-out?',
        answer: 'Yes. Garage cleanouts and move-out loads are regular Canby work. You approve the price before we load.',
      },
      {
        question: 'How far is Canby from Molalla?',
        answer: 'Canby is just north of Molalla. Text a photo and your street, and we will send a price for that job.',
      },
    ],
  },
  {
    slug: 'junk-removal-oregon-city',
    photoKey: 'town-oregon-city-wood',
    city: 'Oregon City',
    pickerName: 'Oregon City',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-gladstone', 'junk-removal-west-linn', 'junk-removal-beavercreek'],
    title: 'Junk Removal in Oregon City, OR | Bare Acre Hauling',
    description: townMetaDescription('Oregon City'),
    h1: 'Junk Removal in Oregon City, OR',
    lead:
      'Oregon City is north of Molalla on OR-213, with older streets near the river and houses climbing the hill above it. Hill lots often collect lumber, brick, and remodel leftovers that are hard to haul in a pickup.',
    detail:
      'We come up for appliances, furniture, packed garages, estate cleanouts, and yard debris. On the hill streets, access can be tight, so a photo of the pile and the driveway helps us price the job. You approve the price before we load.',
    hero: jobHero(
      'town-oregon-city-wood',
      'Weathered lumber, broken brick, and a leaf blower on a gravel strip beside brush',
      'center 40%',
      768,
      1024,
      [400, 640, 768],
    ),
    faqs: [
      {
        question: 'Do you haul remodel leftovers in Oregon City?',
        answer: 'Yes. Lumber, brick, and similar remodel leftovers can be hauled. Heavy debris such as concrete, dirt, and rock gets a custom quote by text.',
      },
      {
        question: 'Can you work the hill streets above the river?',
        answer: 'Yes. Text a photo of the pile and the driveway so we can see access. You approve the price before we load.',
      },
      {
        question: 'Do you do estate cleanouts in Oregon City?',
        answer: 'Yes. Furniture, appliances, and a full house or garage cleanout are part of junk removal in Oregon City.',
      },
    ],
  },
  {
    slug: 'junk-removal-gladstone',
    photoKey: 'unloading-wood',
    city: 'Gladstone',
    pickerName: 'Gladstone',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-oregon-city', 'junk-removal-milwaukie', 'junk-removal-west-linn'],
    title: 'Junk Removal in Gladstone, OR | Bare Acre Hauling',
    description: townMetaDescription('Gladstone'),
    h1: 'Junk Removal in Gladstone, OR',
    lead:
      'Gladstone sits between Oregon City and Milwaukie, where the Clackamas River meets the Willamette. From Molalla it is OR-213 to Oregon City, then a few more minutes.',
    detail:
      'Most jobs are a garage, a basement, appliances, furniture, or a small move-out. Text a photo and we\'ll price it.',
    hero: UNLOADING_WOOD,
  },
  {
    slug: 'junk-removal-milwaukie',
    photoKey: 'log-home-trailer',
    city: 'Milwaukie',
    pickerName: 'Milwaukie',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-gladstone', 'junk-removal-happy-valley', 'junk-removal-lake-oswego'],
    title: 'Junk Removal in Milwaukie, OR | Bare Acre Hauling',
    description: townMetaDescription('Milwaukie'),
    h1: 'Junk Removal in Milwaukie, OR',
    lead:
      'Milwaukie is up 99E, with downtown by the Willamette and neighborhoods toward OR-224. From Molalla we come up OR-213, through Oregon City, and on past Gladstone.',
    detail:
      'We haul furniture, appliances, packed garages, and move-outs. Text a photo and we\'ll send a price.',
    hero: LOG_HOME_TRAILER,
  },
  {
    slug: 'junk-removal-silverton',
    photoKey: 'town-silverton-yard',
    city: 'Silverton',
    pickerName: 'Silverton',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-mt-angel', 'junk-removal-molalla', 'junk-removal-salem'],
    title: 'Junk Removal in Silverton, OR | Bare Acre Hauling',
    description: townMetaDescription('Silverton'),
    h1: 'Junk Removal in Silverton, OR',
    lead:
      'Silverton is south of Molalla on OR-213. Older downtown streets and houses toward the Oregon Garden side both fill up with leaves, yard debris, and garage overflow. We haul those loads, plus furniture and appliances.',
    detail:
      'A Silverton yard pile is often leaves, branches, and garden waste boxed in behind a fence. Text a photo of the pile and we will send a price. You approve it before we load.',
    hero: jobHero(
      'town-silverton-yard',
      'Wooden yard box filled with leaves and garden debris in a fenced Silverton backyard',
      'center 42%',
      1204,
      1599,
      [400, 640, 1000, 1200, 1204],
    ),
    faqs: [
      {
        question: 'Do you haul yard debris in Silverton?',
        answer: 'Yes. Leaves, branches, and garden debris are part of junk removal in Silverton. Text a photo for a price.',
      },
      {
        question: 'Do you come to Silverton from Molalla?',
        answer: 'Yes. Silverton is south of Molalla on OR-213. Text a photo and we will send a price for that job.',
      },
      {
        question: 'Can you clear a Silverton garage or estate?',
        answer: 'Yes. Garage cleanouts, furniture, appliances, and estate cleanouts are regular Silverton work. You approve the price before we load.',
      },
    ],
  },
  {
    slug: 'junk-removal-mt-angel',
    photoKey: 'truck-and-trailer',
    city: 'Mt. Angel',
    pickerName: 'Mt. Angel',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-silverton', 'junk-removal-woodburn', 'junk-removal-hubbard'],
    title: 'Junk Removal in Mt. Angel, OR | Bare Acre Hauling',
    description: townMetaDescription('Mt. Angel'),
    h1: 'Junk Removal in Mt. Angel, OR',
    lead:
      'Mt. Angel is west of Silverton on OR-214, between Silverton and Woodburn. The abbey sits on the hill above a small downtown. From Molalla we take OR-213 south and cut over.',
    detail:
      'House cleanouts, garages, furniture, and yard debris. Text a photo and we\'ll send a price.',
    hero: TRUCK,
  },
  {
    slug: 'junk-removal-woodburn',
    photoKey: 'town-woodburn-appliances',
    city: 'Woodburn',
    pickerName: 'Woodburn',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-hubbard', 'junk-removal-molalla', 'junk-removal-mt-angel'],
    title: 'Junk Removal in Woodburn, OR | Bare Acre Hauling',
    description: townMetaDescription('Woodburn'),
    h1: 'Junk Removal in Woodburn, OR',
    lead:
      'Woodburn is west of Molalla, where OR-211 meets I-5. House garages, rental move-outs, and appliance swaps are common here, from downtown and 99E out to the neighborhoods around the outlet shops.',
    detail:
      'A Woodburn job is often a portable AC, a dehumidifier, or a garage that filled up between tenants. Text a photo so we can see the pile. You approve the price before we load.',
    hero: jobHero(
      'town-woodburn-appliances',
      'Portable air conditioners and a dehumidifier staged in a garage for haul-away',
      'center 40%',
      1200,
      1600,
      [400, 640, 1000, 1200],
    ),
    faqs: [
      {
        question: 'Do you haul portable AC units in Woodburn?',
        answer: 'Yes. Portable air conditioners, dehumidifiers, and other household appliances are part of junk removal in Woodburn. Text a photo for a price.',
      },
      {
        question: 'Can you clear a Woodburn rental after a move-out?',
        answer: 'Yes. Rental move-outs, furniture, and garage cleanouts are regular Woodburn work. You approve the price before we load.',
      },
      {
        question: 'How do I get a Woodburn price?',
        answer: 'Text a photo of what you need hauled and say you are in Woodburn. We will send a price for that job.',
      },
    ],
  },
  {
    slug: 'junk-removal-hubbard',
    photoKey: 'yard-debris',
    city: 'Hubbard',
    pickerName: 'Hubbard',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-woodburn', 'junk-removal-aurora', 'junk-removal-canby'],
    title: 'Junk Removal in Hubbard, OR | Bare Acre Hauling',
    description: townMetaDescription('Hubbard'),
    h1: 'Junk Removal in Hubbard, OR',
    lead:
      'Hubbard is a small town on 99E, south of Aurora and north of Woodburn. From Molalla we take OR-211 west, then a short hop up the highway.',
    detail:
      'Garage cleanouts, appliances, and yard debris, in town and on the acreage at the edge. Text a photo and we\'ll send a price.',
    hero: YARD,
  },
  {
    slug: 'junk-removal-aurora',
    photoKey: 'log-home-loaded',
    city: 'Aurora',
    pickerName: 'Aurora',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-hubbard', 'junk-removal-canby', 'junk-removal-wilsonville'],
    title: 'Junk Removal in Aurora, OR | Bare Acre Hauling',
    description: townMetaDescription('Aurora'),
    h1: 'Junk Removal in Aurora, OR',
    lead:
      'Aurora sits on 99E, north of Hubbard and south of Canby. The old downtown has colony-era houses and antique shops along the highway, with homes on the streets behind them. From Molalla we come across to 99E.',
    detail:
      'Furniture and estate cleanouts in the older houses. Garage loads and yard debris on the newer streets. Text a photo and we\'ll price it.',
    hero: LOG_HOME_LOADED,
  },
  {
    slug: 'junk-removal-salem',
    photoKey: 'town-salem-headboard',
    city: 'Salem',
    pickerName: 'Salem',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-keizer', 'junk-removal-silverton', 'junk-removal-woodburn'],
    title: 'Junk Removal in Salem, OR | Bare Acre Hauling',
    description: townMetaDescription('Salem'),
    h1: 'Junk Removal in Salem, OR',
    lead:
      'Salem is southwest of Molalla in Marion County. Apartment furniture, a mattress and headboard, a packed garage, or a whole-house cleanout are all Salem jobs. Neighborhoods spread out from downtown, so the cross street helps.',
    detail:
      'We come down for furniture, appliances, garages, yard debris, and estate cleanouts. Text a photo and the nearest cross street. You approve the price before we load.',
    hero: jobHero(
      'town-salem-headboard',
      'Gray upholstered headboard and a wrapped mattress leaning against a backyard fence',
      'center 48%',
      1131,
      848,
      [400, 640, 1000, 1131],
    ),
    faqs: [
      {
        question: 'Do you haul mattresses and furniture in Salem?',
        answer: 'Yes. Mattresses, headboards, couches, and other furniture are part of junk removal in Salem. Text a photo for a price.',
      },
      {
        question: 'Can you clear one Salem apartment or a whole house?',
        answer: 'Yes. A single apartment load and a full estate cleanout are both Salem work. You approve the price before we load.',
      },
      {
        question: 'What should I include with a Salem quote request?',
        answer: 'Text a photo of the pile and the nearest cross street. We will send a price for that job.',
      },
    ],
  },
  {
    slug: 'junk-removal-keizer',
    photoKey: 'lumber-pile',
    city: 'Keizer',
    pickerName: 'Keizer',
    county: 'Marion County',
    placeType: 'City',
    group: 'marion',
    nearby: ['junk-removal-salem', 'junk-removal-woodburn', 'junk-removal-silverton'],
    title: 'Junk Removal in Keizer, OR | Bare Acre Hauling',
    description: townMetaDescription('Keizer'),
    h1: 'Junk Removal in Keizer, OR',
    lead:
      'Keizer is just north of Salem, on the Marion County side of the Willamette and west of Molalla. Mostly houses.',
    detail:
      'Garages used as storage, couches and mattresses, old appliances, yard debris, and estate or move-out cleanouts. Text a photo and we\'ll price the load.',
    hero: LUMBER,
  },
  {
    slug: 'junk-removal-estacada',
    photoKey: 'unloading-wood',
    city: 'Estacada',
    pickerName: 'Estacada',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-sandy', 'junk-removal-beavercreek', 'junk-removal-molalla'],
    title: 'Junk Removal in Estacada, OR | Bare Acre Hauling',
    description: townMetaDescription('Estacada'),
    h1: 'Junk Removal in Estacada, OR',
    lead:
      'Estacada is east of Molalla. OR-211 heads toward the Clackamas River, and OR-224 brings you into town. About half an hour east of Molalla. Downtown is small, with acreage and houses set back off the road on the way in.',
    detail:
      'Garage cleanouts, yard debris, and junk from shops and outbuildings. Estate cleanouts too, when a house in town is being cleared. Text a photo and we\'ll set the price.',
    hero: UNLOADING_WOOD,
  },
  {
    slug: 'junk-removal-sandy',
    photoKey: 'town-sandy-cleared',
    city: 'Sandy',
    pickerName: 'Sandy',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-estacada', 'junk-removal-happy-valley', 'junk-removal-molalla'],
    title: 'Junk Removal in Sandy, OR | Bare Acre Hauling',
    description: townMetaDescription('Sandy'),
    h1: 'Junk Removal in Sandy, OR',
    lead:
      'Sandy is where OR-211 from Molalla meets US-26. Wooded lots off the highway often need brush, household junk, or an outbuilding cleared. We cover downtown and the streets off the highway.',
    detail:
      'After a Sandy haul, the goal is a clear drive or pad, with the junk gone. Text a photo of the pile and the access. You approve the price before we load.',
    hero: jobHero(
      'town-sandy-cleared',
      'Cleared gravel pad in a wooded Sandy lot after junk and debris were hauled away',
      'center 55%',
      1500,
      2000,
      [400, 640, 1000, 1200, 1500],
    ),
    faqs: [
      {
        question: 'Do you haul from wooded lots in Sandy?',
        answer: 'Yes. Furniture, appliances, garage cleanouts, yard debris, and junk on wooded lots are Sandy work. Text a photo of the pile and the access.',
      },
      {
        question: 'Do you cover streets off US-26 in Sandy?',
        answer: 'Yes. We cover downtown Sandy and the streets off the highway. Text a photo and we will send a price.',
      },
      {
        question: 'Can you clear brush and household junk in the same Sandy trip?',
        answer: 'Yes. Household junk and yard debris can go on the same job. You approve the price before we load.',
      },
    ],
  },
  {
    slug: 'junk-removal-wilsonville',
    photoKey: 'town-wilsonville-drive',
    city: 'Wilsonville',
    pickerName: 'Wilsonville',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-tualatin', 'junk-removal-canby', 'junk-removal-west-linn'],
    title: 'Junk Removal in Wilsonville, OR | Bare Acre Hauling',
    description: townMetaDescription('Wilsonville'),
    h1: 'Junk Removal in Wilsonville, OR',
    lead:
      'Wilsonville is north of Canby, where I-5 crosses the Willamette. Villebois, the older streets closer to the river, and the neighborhoods off Wilsonville Road all have driveways where a trailer can stage for a furniture or appliance haul.',
    detail:
      'Apartment and house furniture, appliances, garage cleanouts, and move-outs are regular Wilsonville work. Text a photo with the nearest cross street. You approve the price before we load.',
    hero: jobHero(
      'town-wilsonville-drive',
      'Bare Acre Hauling truck and loaded dump trailer parked in a Wilsonville driveway, with a sidewalk sign out',
      'center 46%',
      1500,
      2000,
      [400, 640, 1000, 1200, 1500],
    ),
    faqs: [
      {
        question: 'Do you haul apartment furniture in Wilsonville?',
        answer: 'Yes. Apartment and house furniture, appliances, and move-out loads are part of junk removal in Wilsonville. Text a photo for a price.',
      },
      {
        question: 'Can the trailer stage in a Wilsonville driveway?',
        answer: 'Often yes. Text a photo of the pile and the driveway so we can see access. You approve the price before we load.',
      },
      {
        question: 'How do you get to Wilsonville from Molalla?',
        answer: 'From Molalla we come up through Canby. Text a photo and the nearest cross street, and we will send a price.',
      },
    ],
  },
  {
    slug: 'junk-removal-west-linn',
    photoKey: 'owner-and-customer',
    city: 'West Linn',
    pickerName: 'West Linn',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-oregon-city', 'junk-removal-lake-oswego', 'junk-removal-wilsonville'],
    title: 'Junk Removal in West Linn, OR | Bare Acre Hauling',
    description: townMetaDescription('West Linn'),
    h1: 'Junk Removal in West Linn, OR',
    lead:
      'West Linn is north of Oregon City along the Willamette. Bolton and the Willamette neighborhood are down by the river, and houses climb toward I-205 and OR-43. From Molalla it is OR-213 through Oregon City, about half an hour.',
    detail:
      'Garage cleanouts, furniture, appliances, and yard debris on the sloped lots. Estate cleanouts in the older parts of town too. Text a photo and we\'ll price it.',
    hero: OWNER_CUSTOMER,
  },
  {
    slug: 'junk-removal-happy-valley',
    photoKey: 'truck-and-trailer',
    city: 'Happy Valley',
    pickerName: 'Happy Valley',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-milwaukie', 'junk-removal-sandy', 'junk-removal-west-linn'],
    title: 'Junk Removal in Happy Valley, OR | Bare Acre Hauling',
    description: townMetaDescription('Happy Valley'),
    h1: 'Junk Removal in Happy Valley, OR',
    lead:
      'Happy Valley is east of I-205, in the newer subdivisions off Sunnyside Road and 172nd, uphill from Clackamas. From Molalla we drive north, then east of Oregon City.',
    detail:
      'Garage cleanouts, furniture after a move, appliances, and yard debris. Text a photo and we\'ll send a price.',
    hero: TRUCK,
  },
  {
    slug: 'junk-removal-tualatin',
    photoKey: 'yard-debris',
    city: 'Tualatin',
    pickerName: 'Tualatin',
    county: 'Washington County',
    placeType: 'City',
    group: 'also',
    nearby: ['junk-removal-wilsonville', 'junk-removal-lake-oswego', 'junk-removal-newberg'],
    title: 'Junk Removal in Tualatin, OR | Bare Acre Hauling',
    description: townMetaDescription('Tualatin'),
    h1: 'Junk Removal in Tualatin, OR',
    lead:
      'Tualatin is northwest of Molalla on the I-5 side, past Wilsonville. Tualatin-Sherwood Road and the downtown blocks by the Tualatin River.',
    detail:
      'Furniture, appliances, garage cleanouts, and move-outs from houses and townhouses. Text a photo and we\'ll send a price.',
    hero: YARD,
  },
  {
    slug: 'junk-removal-lake-oswego',
    photoKey: 'owner-unloading',
    city: 'Lake Oswego',
    pickerName: 'Lake Oswego',
    county: 'Clackamas County',
    placeType: 'City',
    group: 'clackamas',
    nearby: ['junk-removal-west-linn', 'junk-removal-tualatin', 'junk-removal-milwaukie'],
    title: 'Junk Removal in Lake Oswego, OR | Bare Acre Hauling',
    description: townMetaDescription('Lake Oswego'),
    h1: 'Junk Removal in Lake Oswego, OR',
    lead:
      'Lake Oswego is northwest of Molalla. OR-43 runs along the Willamette, downtown sits by the lake, and Mountain Park is up the hill. We come up past West Linn.',
    detail:
      'Furniture, appliances, a garage that filled up, or an estate cleanout. Text a photo and we\'ll price the pile.',
    hero: OWNER_UNLOADING,
  },
  {
    slug: 'junk-removal-newberg',
    photoKey: 'town-newberg-mattress',
    city: 'Newberg',
    pickerName: 'Newberg',
    county: 'Yamhill County',
    placeType: 'City',
    group: 'also',
    nearby: ['junk-removal-woodburn', 'junk-removal-wilsonville', 'junk-removal-tigard'],
    title: 'Junk Removal in Newberg, OR | Bare Acre Hauling',
    description: townMetaDescription('Newberg'),
    h1: 'Junk Removal in Newberg, OR',
    lead:
      'Newberg is west of the Willamette in Yamhill County, on OR-99W. Downtown and the streets up the hill toward George Fox both turn over mattresses, furniture, and garage loads. From Molalla we head west toward Woodburn, or up through Wilsonville.',
    detail:
      'A Newberg pickup is often a mattress and a headboard set out by a fence, plus whatever else has to leave the house. Text a photo and we will send a price. You approve it before we load.',
    hero: jobHero(
      'town-newberg-mattress',
      'Wrapped mattress and gray headboard set out by a wooden fence for haul-away',
      'center 50%',
      1500,
      1125,
      [400, 640, 1000, 1200, 1500],
    ),
    faqs: [
      {
        question: 'Do you haul mattresses in Newberg?',
        answer: 'Yes. Mattresses, headboards, and other furniture are part of junk removal in Newberg. Text a photo for a price.',
      },
      {
        question: 'Do you serve Newberg from Molalla?',
        answer: 'Yes. Newberg is in the service area. Text a photo and we will send a price for that job.',
      },
      {
        question: 'Can you clear a Newberg garage or estate?',
        answer: 'Yes. Garage cleanouts, appliances, yard debris, and estate cleanouts are Newberg work. You approve the price before we load.',
      },
    ],
  },
  {
    slug: 'junk-removal-tigard',
    photoKey: 'town-tigard-truck',
    city: 'Tigard',
    pickerName: 'Tigard',
    county: 'Washington County',
    placeType: 'City',
    group: 'also',
    nearby: ['junk-removal-tualatin', 'junk-removal-newberg', 'junk-removal-wilsonville'],
    title: 'Junk Removal in Tigard, OR | Bare Acre Hauling',
    description: townMetaDescription('Tigard'),
    h1: 'Junk Removal in Tigard, OR',
    lead:
      'Tigard is west of Tualatin, on the Washington County side of the Willamette. Neighborhood streets here often have a couch, a garage cleanout, or yard debris waiting at the curb or in the driveway. From Molalla we come up through Wilsonville and Tualatin.',
    detail:
      'Furniture, appliances, garage cleanouts, and yard debris are regular Tigard work. Text a photo and the nearest cross street. You approve the price before we load.',
    hero: jobHero(
      'town-tigard-truck',
      'Tarped Bare Acre Hauling dump trailer parked on a Tigard neighborhood street',
      'center 48%',
      1500,
      2000,
      [400, 640, 1000, 1200, 1500],
    ),
    faqs: [
      {
        question: 'Do you haul junk in Tigard?',
        answer: 'Yes. Furniture, appliances, garage cleanouts, and yard debris are part of junk removal in Tigard. Text a photo for a price.',
      },
      {
        question: 'How do you get to Tigard from Molalla?',
        answer: 'From Molalla we come up through Wilsonville and Tualatin. Text a photo and we will send a price for that job.',
      },
      {
        question: 'Can you pick up from a Tigard driveway or curb?',
        answer: 'Yes. Text a photo of the pile and where it sits. You approve the price before we load.',
      },
    ],
  },
];

export const TOWN_PAGES: TownPage[] = [...CORE_TOWN_PAGES, ...EXTRA_TOWN_PAGES].sort((a, b) => {
  const order = { clackamas: 0, marion: 1, also: 2 };
  if (order[a.group] !== order[b.group]) return order[a.group] - order[b.group];
  return a.city.localeCompare(b.city);
});

export function townPath(slug: string) {
  return `/${slug}/`;
}

export function townBySlug(slug: string) {
  return TOWN_PAGES.find((town) => town.slug === slug);
}
