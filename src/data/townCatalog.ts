import type { TownPage } from './towns';

function townMetaDescription(city: string): string {
  return `Junk removal and light demolition in ${city}, OR. Sheds, decks, cleanouts, and yard debris. Text a photo for a price.`;
}

type ExtraTown = {
  city: string;
  pickerName?: string;
  slug?: string;
  placeType: 'City' | 'Place';
  county: TownPage['county'];
  group: TownPage['group'];
  where: string;
  nearby: string[];
};

const EXTRA_TOWNS: ExtraTown[] = [
    {
      "city": "Barlow",
      "placeType": "City",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Barlow is a small city in Clackamas County, just east of Canby.",
      "nearby": [
        "Canby",
        "Aurora",
        "Molalla"
      ]
    },
    {
      "city": "Johnson City",
      "placeType": "City",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Johnson City is a small city in Clackamas County, next to Milwaukie and Oak Grove.",
      "nearby": [
        "Milwaukie",
        "Oak Grove",
        "Gladstone"
      ]
    },
    {
      "city": "Rivergrove",
      "placeType": "City",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Rivergrove is a small city in Clackamas County along the Tualatin River, next to Lake Oswego.",
      "nearby": [
        "Lake Oswego",
        "West Linn",
        "Tualatin"
      ]
    },
    {
      "city": "Boring",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Boring is an unincorporated community in Clackamas County along OR-212, east of Damascus.",
      "nearby": [
        "Damascus",
        "Sandy",
        "Eagle Creek"
      ]
    },
    {
      "city": "Brightwood",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Brightwood is an unincorporated community in Clackamas County on US-26, in the Villages at Mount Hood.",
      "nearby": [
        "Welches",
        "Sandy",
        "Rhododendron"
      ]
    },
    {
      "city": "Clackamas",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Clackamas is an unincorporated community in Clackamas County around OR-212 and 82nd Drive, south of Milwaukie.",
      "nearby": [
        "Milwaukie",
        "Happy Valley",
        "Gladstone"
      ]
    },
    {
      "city": "Colton",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Colton is an unincorporated community in Clackamas County southeast of Molalla, toward the foothills.",
      "nearby": [
        "Molalla",
        "Beavercreek",
        "Estacada"
      ]
    },
    {
      "city": "Damascus",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Damascus is an unincorporated community in Clackamas County east of Happy Valley, along OR-212.",
      "nearby": [
        "Happy Valley",
        "Boring",
        "Eagle Creek"
      ]
    },
    {
      "city": "Eagle Creek",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Eagle Creek is an unincorporated community in Clackamas County along OR-211, between Eagle Creek and Estacada.",
      "nearby": [
        "Estacada",
        "Damascus",
        "Boring"
      ]
    },
    {
      "city": "Government Camp",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Government Camp is an unincorporated community in Clackamas County on US-26 at Mount Hood.",
      "nearby": [
        "Rhododendron",
        "Welches",
        "Zigzag"
      ]
    },
    {
      "city": "Jennings Lodge",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Jennings Lodge is an unincorporated community in Clackamas County along the Willamette, between Oak Grove and Gladstone.",
      "nearby": [
        "Oak Grove",
        "Gladstone",
        "Milwaukie"
      ]
    },
    {
      "city": "Marylhurst",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Marylhurst is an unincorporated community in Clackamas County along OR-43, between Lake Oswego and West Linn.",
      "nearby": [
        "Lake Oswego",
        "West Linn",
        "Gladstone"
      ]
    },
    {
      "city": "Mount Hood Village",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Mount Hood Village is an unincorporated community in Clackamas County on US-26, in the Villages at Mount Hood.",
      "nearby": [
        "Welches",
        "Brightwood",
        "Rhododendron"
      ]
    },
    {
      "city": "Oak Grove",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Oak Grove is an unincorporated community in Clackamas County along OR-99E, between Milwaukie and Jennings Lodge.",
      "nearby": [
        "Milwaukie",
        "Jennings Lodge",
        "Gladstone"
      ]
    },
    {
      "city": "Oatfield",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Oatfield is an unincorporated community in Clackamas County on the hill above Oak Grove and Milwaukie.",
      "nearby": [
        "Oak Grove",
        "Milwaukie",
        "Gladstone"
      ]
    },
    {
      "city": "Redland",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Redland is an unincorporated community in Clackamas County southeast of Oregon City, along Redland Road.",
      "nearby": [
        "Oregon City",
        "Beavercreek",
        "Gladstone"
      ]
    },
    {
      "city": "Rhododendron",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Rhododendron is an unincorporated community in Clackamas County on US-26, between Zigzag and Government Camp.",
      "nearby": [
        "Zigzag",
        "Welches",
        "Government Camp"
      ]
    },
    {
      "city": "Stafford",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Stafford is an unincorporated community in Clackamas County between Lake Oswego, West Linn, and Tualatin.",
      "nearby": [
        "Lake Oswego",
        "West Linn",
        "Tualatin"
      ]
    },
    {
      "city": "Sunnyside",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Sunnyside is an unincorporated community in Clackamas County along Sunnyside Road, next to Happy Valley. This is the Clackamas County Sunnyside.",
      "nearby": [
        "Happy Valley",
        "Clackamas",
        "Damascus"
      ],
      "slug": "junk-removal-sunnyside"
    },
    {
      "city": "Welches",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Welches is an unincorporated community in Clackamas County on US-26, in the Villages at Mount Hood.",
      "nearby": [
        "Sandy",
        "Brightwood",
        "Rhododendron"
      ]
    },
    {
      "city": "Wemme",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Wemme is an unincorporated community in Clackamas County on US-26, next to Welches.",
      "nearby": [
        "Welches",
        "Zigzag",
        "Sandy"
      ]
    },
    {
      "city": "Zigzag",
      "placeType": "Place",
      "county": "Clackamas County",
      "group": "clackamas",
      "where": "Zigzag is an unincorporated community in Clackamas County on US-26, between Welches and Rhododendron.",
      "nearby": [
        "Welches",
        "Rhododendron",
        "Government Camp"
      ]
    },
    {
      "city": "Aumsville",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Aumsville is a city in Marion County southeast of Salem, along OR-22 toward Stayton.",
      "nearby": [
        "Salem",
        "Stayton",
        "Sublimity"
      ]
    },
    {
      "city": "Detroit",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Detroit is a city in Marion County on OR-22, at Detroit Lake in the Santiam Canyon.",
      "nearby": [
        "Idanha",
        "Gates",
        "Mill City"
      ]
    },
    {
      "city": "Donald",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Donald is a city in Marion County on OR-99E, north of Woodburn and south of Aurora.",
      "nearby": [
        "Aurora",
        "Woodburn",
        "Hubbard"
      ]
    },
    {
      "city": "Gates",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Gates is a city on the Marion County side of the Santiam River, along OR-22. Part of the city is in Linn County; we serve the Marion County side and the town itself.",
      "nearby": [
        "Mill City",
        "Mehama",
        "Detroit"
      ]
    },
    {
      "city": "Gervais",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Gervais is a city in Marion County west of Woodburn, toward the Willamette.",
      "nearby": [
        "Woodburn",
        "Brooks",
        "St. Paul"
      ]
    },
    {
      "city": "Idanha",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Idanha is a city on the Marion County side of the North Santiam, east of Detroit on OR-22. Part of the city is in Linn County.",
      "nearby": [
        "Detroit",
        "Gates",
        "Mill City"
      ]
    },
    {
      "city": "Jefferson",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Jefferson is a city in Marion County south of Salem, along the Santiam River and I-5.",
      "nearby": [
        "Salem",
        "Turner",
        "Stayton"
      ]
    },
    {
      "city": "Mill City",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Mill City is a city on the Marion County side of the North Santiam, along OR-22. Part of the city is in Linn County.",
      "nearby": [
        "Gates",
        "Mehama",
        "Stayton"
      ]
    },
    {
      "city": "Scotts Mills",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Scotts Mills is a city in Marion County northeast of Silverton, toward the Clackamas County line.",
      "nearby": [
        "Silverton",
        "Molalla",
        "Woodburn"
      ]
    },
    {
      "city": "St. Paul",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "St. Paul is a city in Marion County west of Woodburn, toward the Willamette.",
      "nearby": [
        "Woodburn",
        "Donald",
        "Gervais"
      ]
    },
    {
      "city": "Stayton",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Stayton is a city in Marion County southeast of Salem, along OR-22 and the North Santiam.",
      "nearby": [
        "Sublimity",
        "Aumsville",
        "Salem"
      ]
    },
    {
      "city": "Sublimity",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Sublimity is a city in Marion County east of Stayton, toward Silverton.",
      "nearby": [
        "Stayton",
        "Silverton",
        "Aumsville"
      ]
    },
    {
      "city": "Turner",
      "placeType": "City",
      "county": "Marion County",
      "group": "marion",
      "where": "Turner is a city in Marion County south of Salem, along I-5.",
      "nearby": [
        "Salem",
        "Aumsville",
        "Jefferson"
      ]
    },
    {
      "city": "Brooks",
      "placeType": "Place",
      "county": "Marion County",
      "group": "marion",
      "where": "Brooks is an unincorporated community in Marion County on I-5, between Salem and Woodburn.",
      "nearby": [
        "Salem",
        "Keizer",
        "Woodburn"
      ]
    },
    {
      "city": "Butteville",
      "placeType": "Place",
      "county": "Marion County",
      "group": "marion",
      "where": "Butteville is an unincorporated community in Marion County along the Willamette, west of Donald and Aurora.",
      "nearby": [
        "Donald",
        "Aurora",
        "St. Paul"
      ]
    },
    {
      "city": "Four Corners",
      "placeType": "Place",
      "county": "Marion County",
      "group": "marion",
      "where": "Four Corners is an unincorporated community in Marion County east of Salem, along OR-22.",
      "nearby": [
        "Salem",
        "Hayesville",
        "Keizer"
      ]
    },
    {
      "city": "Hayesville",
      "placeType": "Place",
      "county": "Marion County",
      "group": "marion",
      "where": "Hayesville is an unincorporated community in Marion County northeast of Salem, next to Four Corners.",
      "nearby": [
        "Salem",
        "Four Corners",
        "Keizer"
      ]
    },
    {
      "city": "Mehama",
      "placeType": "Place",
      "county": "Marion County",
      "group": "marion",
      "where": "Mehama is an unincorporated community in Marion County on OR-22, between Stayton and Mill City.",
      "nearby": [
        "Stayton",
        "Mill City",
        "Gates"
      ]
    }
  ];


function slugFor(town: ExtraTown): string {
  if (town.slug) return town.slug;
  return 'junk-removal-' + town.city.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function nearbySlug(name: string): string {
  return 'junk-removal-' + name.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** Each shared town photo is used on one core town only. Extra towns do not repeat those photos. */
export const EXTRA_TOWN_PAGES: TownPage[] = EXTRA_TOWNS.map((town) => {
  const slug = slugFor(town);
  const photoKey = '';
  const kind = town.placeType === 'City' ? 'city' : 'unincorporated community';
  return {
    slug,
    photoKey,
    city: town.city,
    pickerName: town.pickerName ?? town.city,
    placeType: town.placeType,
    county: town.county,
    group: town.group,
    nearby: town.nearby.map(nearbySlug),
    title: `Junk Removal in ${town.city}, OR | Bare Acre Hauling`,
    description: townMetaDescription(town.city),
    h1: `Junk Removal in ${town.city}, OR`,
    lead: `${town.where} We haul household junk, furniture, appliances, yard debris, and cleanouts. Text a photo and we'll send a price.`,
    detail: `${town.city} is a ${kind} in ${town.county}, Oregon. From Molalla we drive out for garage cleanouts, furniture, appliances, yard debris, and household junk. Heavy debris such as concrete, dirt, rock, brick, tile, sod, shingles, and heavy remodel debris gets a custom quote by text, not the standard volume prices. Text a photo of the pile and the town.`,
  };
});
