import type { TownHero, TownPage } from './towns';

const HEROES: Record<string, TownHero> = {
  'yard-debris': { webp: '/towns/yard-debris.webp', jpg: '/towns/yard-debris.jpg', width: 1000, height: 1333, alt: 'Dump trailer loaded with yard debris, branches, and an old lawn mower', objectPosition: 'center 68%' },
  'owner-unloading': { webp: '/towns/owner-unloading.webp', jpg: '/towns/owner-unloading.jpg', width: 901, height: 1600, alt: 'Bare Acre Hauling owner in a green shirt unloading junk from the trailer at a transfer station', objectPosition: '68% 24%' },
  'log-home-trailer': { webp: '/towns/log-home-trailer.webp', jpg: '/towns/log-home-trailer.jpg', width: 920, height: 1227, alt: 'Dump trailer and wheelbarrow parked in front of a log home during a cleanup', objectPosition: 'center 38%' },
  'lumber-pile': { webp: '/towns/lumber-pile.webp', jpg: '/towns/lumber-pile.jpg', width: 780, height: 1040, alt: 'Cut logs, lumber, and wood rounds piled on a wooded lot before haul-away', objectPosition: 'center 30%' },
  'unloading-wood': { webp: '/towns/unloading-wood.webp', jpg: '/towns/unloading-wood.jpg', width: 1000, height: 1333, alt: 'White truck dumping a trailer load of lumber and logs beside a rural road', objectPosition: 'center 42%' },
  'log-home-loaded': { webp: '/towns/log-home-loaded.webp', jpg: '/towns/log-home-loaded.jpg', width: 920, height: 1227, alt: 'Trailer loaded with scrap lumber parked in front of a log home', objectPosition: 'center 40%' },
  'wooded-lot': { webp: '/towns/wooded-lot.webp', jpg: '/towns/wooded-lot.jpg', width: 840, height: 1120, alt: 'Logs and a tarp on a wooded lot before junk removal', objectPosition: 'center 36%' },
  'owner-and-customer': { webp: '/towns/owner-and-customer.webp', jpg: '/towns/owner-and-customer.jpg', width: 1100, height: 1467, alt: 'Bare Acre Hauling owner in a green shirt standing with a customer beside a loaded trailer', objectPosition: 'center 42%' },
  'truck-and-trailer': { webp: '/towns/truck-and-trailer.webp', jpg: '/towns/truck-and-trailer.jpg', width: 1100, height: 1467, alt: 'Pickup truck towing a loaded junk removal trailer', objectPosition: 'center 40%' },
};

const HERO_KEYS = Object.keys(HEROES);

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
    "city": "Ardenwald",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Ardenwald is an unincorporated community in Clackamas County, next to Milwaukie.",
    "nearby": [
      "Milwaukie",
      "Oak Grove",
      "Gladstone"
    ]
  },
  {
    "city": "Barton",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Barton is an unincorporated community in Clackamas County along the Clackamas River, west of Eagle Creek.",
    "nearby": [
      "Eagle Creek",
      "Boring",
      "Estacada"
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
    "city": "Bull Run",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Bull Run is an unincorporated community in Clackamas County east of Sandy, toward the Bull Run watershed.",
    "nearby": [
      "Sandy",
      "Boring",
      "Welches"
    ]
  },
  {
    "city": "Carus",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Carus is an unincorporated community in Clackamas County south of Oregon City, along the back roads toward Beavercreek.",
    "nearby": [
      "Oregon City",
      "Beavercreek",
      "Redland"
    ]
  },
  {
    "city": "Carver",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Carver is an unincorporated community in Clackamas County on the Clackamas River, between Gladstone and Barton.",
    "nearby": [
      "Gladstone",
      "Oregon City",
      "Damascus"
    ]
  },
  {
    "city": "Cazadero",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Cazadero is an unincorporated community in Clackamas County on OR-224, between Estacada and the river canyon.",
    "nearby": [
      "Estacada",
      "Eagle Creek",
      "Barton"
    ]
  },
  {
    "city": "Cherryville",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Cherryville is an unincorporated community in Clackamas County on US-26, east of Sandy.",
    "nearby": [
      "Sandy",
      "Welches",
      "Brightwood"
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
    "city": "Clarkes",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Clarkes is an unincorporated community in Clackamas County south of Mulino, along the rural roads toward Molalla.",
    "nearby": [
      "Mulino",
      "Molalla",
      "Beavercreek"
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
    "city": "Cottrell",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Cottrell is an unincorporated community in Clackamas County east of Boring, along the rural roads toward Sandy.",
    "nearby": [
      "Boring",
      "Sandy",
      "Damascus"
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
    "city": "Faubion",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Faubion is an unincorporated community in Clackamas County north of Molalla, toward Canby and Oregon City.",
    "nearby": [
      "Molalla",
      "Canby",
      "Mulino"
    ]
  },
  {
    "city": "Firwood",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Firwood is an unincorporated community in Clackamas County east of Sandy, along the road toward the mountain.",
    "nearby": [
      "Sandy",
      "Cherryville",
      "Welches"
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
    "city": "Jean",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Jean is an unincorporated community in Clackamas County on the mountain highway, between Welches and Government Camp.",
    "nearby": [
      "Welches",
      "Rhododendron",
      "Government Camp"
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
    "city": "Kelso",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Kelso is an unincorporated community in Clackamas County near Sandy and Boring.",
    "nearby": [
      "Sandy",
      "Boring",
      "Eagle Creek"
    ]
  },
  {
    "city": "Ladd Hill",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Ladd Hill is an unincorporated community in Clackamas County southwest of Wilsonville, toward the Yamhill County line.",
    "nearby": [
      "Wilsonville",
      "Canby",
      "Aurora"
    ]
  },
  {
    "city": "Lakewood",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Lakewood is an unincorporated community in Clackamas County next to Lake Oswego.",
    "nearby": [
      "Lake Oswego",
      "West Linn",
      "Rivergrove"
    ]
  },
  {
    "city": "Liberal",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Liberal is an unincorporated community in Clackamas County south of Molalla.",
    "nearby": [
      "Molalla",
      "Marquam",
      "Silverton"
    ]
  },
  {
    "city": "Logan",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Logan is an unincorporated community in Clackamas County south of Oregon City, toward Beavercreek.",
    "nearby": [
      "Oregon City",
      "Beavercreek",
      "Redland"
    ]
  },
  {
    "city": "Lone Elder",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Lone Elder is an unincorporated community in Clackamas County southwest of Molalla, toward Woodburn.",
    "nearby": [
      "Molalla",
      "Woodburn",
      "Marquam"
    ]
  },
  {
    "city": "Macksburg",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Macksburg is an unincorporated community in Clackamas County west of Molalla, toward Canby and Aurora.",
    "nearby": [
      "Molalla",
      "Canby",
      "Aurora"
    ]
  },
  {
    "city": "Marmot",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Marmot is an unincorporated community in Clackamas County on the Sandy River, east of Sandy.",
    "nearby": [
      "Sandy",
      "Welches",
      "Brightwood"
    ]
  },
  {
    "city": "Marquam",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Marquam is an unincorporated community in Clackamas County southwest of Molalla, toward the Marion County line.",
    "nearby": [
      "Molalla",
      "Silverton",
      "Woodburn"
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
    "city": "Milwaukie Heights",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Milwaukie Heights is an unincorporated community in Clackamas County next to Milwaukie.",
    "nearby": [
      "Milwaukie",
      "Oak Grove",
      "Happy Valley"
    ]
  },
  {
    "city": "Molalla Prairie",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Molalla Prairie is an unincorporated community in Clackamas County on the farmland around Molalla.",
    "nearby": [
      "Molalla",
      "Mulino",
      "Canby"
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
    "city": "Mountain Air Park",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Mountain Air Park is an unincorporated community in Clackamas County on US-26, near Welches.",
    "nearby": [
      "Welches",
      "Zigzag",
      "Rhododendron"
    ]
  },
  {
    "city": "Needy",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Needy is an unincorporated community in Clackamas County south of Canby, toward Hubbard and Aurora.",
    "nearby": [
      "Canby",
      "Hubbard",
      "Aurora"
    ]
  },
  {
    "city": "New Era",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "New Era is an unincorporated community in Clackamas County along the Willamette, between Canby and Oregon City.",
    "nearby": [
      "Canby",
      "Oregon City",
      "Wilsonville"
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
    "city": "Ripplebrook",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Ripplebrook is an unincorporated community in Clackamas County southeast of Estacada, along OR-224.",
    "nearby": [
      "Estacada",
      "Cazadero",
      "Colton"
    ]
  },
  {
    "city": "Riverside",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Riverside is an unincorporated community in Clackamas County along the Clackamas River, west of Estacada. This is the Clackamas County Riverside, not a town in another county.",
    "nearby": [
      "Estacada",
      "Carver",
      "Barton"
    ]
  },
  {
    "city": "Shadowood",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Shadowood is an unincorporated community in Clackamas County near Lake Oswego and West Linn.",
    "nearby": [
      "Lake Oswego",
      "West Linn",
      "Rivergrove"
    ]
  },
  {
    "city": "Springwater",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Springwater is an unincorporated community in Clackamas County east of Damascus, toward Eagle Creek.",
    "nearby": [
      "Damascus",
      "Eagle Creek",
      "Boring"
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
    "city": "Wildwood",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Wildwood is an unincorporated community in Clackamas County on US-26, near Welches and Brightwood.",
    "nearby": [
      "Welches",
      "Brightwood",
      "Wemme"
    ]
  },
  {
    "city": "Yoder",
    "placeType": "Place",
    "county": "Clackamas County",
    "group": "clackamas",
    "where": "Yoder is an unincorporated community in Clackamas County southeast of Molalla.",
    "nearby": [
      "Molalla",
      "Colton",
      "Beavercreek"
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
      "St. Louis"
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
      "Marquam"
    ]
  },
  {
    "city": "St. Paul",
    "placeType": "City",
    "county": "Marion County",
    "group": "marion",
    "where": "St. Paul is a city in Marion County west of Woodburn and north of St. Louis, toward the Willamette.",
    "nearby": [
      "Woodburn",
      "Donald",
      "St. Louis"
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
    "city": "Breitenbush",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Breitenbush is an unincorporated community in Marion County east of Detroit, up the Breitenbush River.",
    "nearby": [
      "Detroit",
      "Idanha",
      "Gates"
    ]
  },
  {
    "city": "Broadacres",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Broadacres is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Hayesville"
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
    "city": "Central Howell",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Central Howell is an unincorporated community in Marion County east of Salem, toward Silverton.",
    "nearby": [
      "Salem",
      "Silverton",
      "Pratum"
    ]
  },
  {
    "city": "Chemawa",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Chemawa is an unincorporated community in Marion County north of Salem, next to Keizer.",
    "nearby": [
      "Keizer",
      "Salem",
      "Brooks"
    ]
  },
  {
    "city": "Clear Lake",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Clear Lake is an unincorporated community in Marion County south of Salem, near Jefferson.",
    "nearby": [
      "Salem",
      "Jefferson",
      "Turner"
    ]
  },
  {
    "city": "Concomly",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Concomly is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Hayesville"
    ]
  },
  {
    "city": "Crestwood",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Crestwood is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Four Corners",
      "Hayesville"
    ]
  },
  {
    "city": "Downs",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Downs is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Four Corners"
    ]
  },
  {
    "city": "Drakes Crossing",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Drakes Crossing is an unincorporated community in Marion County east of Silverton, toward the foothills.",
    "nearby": [
      "Silverton",
      "Scotts Mills",
      "Monitor"
    ]
  },
  {
    "city": "Elkhorn",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Elkhorn is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Hayesville"
    ]
  },
  {
    "city": "Fargo",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Fargo is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Turner",
      "Aumsville"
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
      "Macleay"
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
    "city": "Hazel Green",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Hazel Green is an unincorporated community in Marion County north of Salem, toward Brooks.",
    "nearby": [
      "Salem",
      "Brooks",
      "Keizer"
    ]
  },
  {
    "city": "Hopmere",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Hopmere is an unincorporated community in Marion County west of Woodburn, toward the Willamette.",
    "nearby": [
      "Woodburn",
      "St. Paul",
      "Gervais"
    ]
  },
  {
    "city": "Labish Center",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Labish Center is an unincorporated community in Marion County north of Salem, near the Labish bottoms.",
    "nearby": [
      "Salem",
      "Brooks",
      "Gervais"
    ]
  },
  {
    "city": "Labish Village",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Labish Village is an unincorporated community in Marion County north of Salem, next to Keizer and the Labish bottoms.",
    "nearby": [
      "Salem",
      "Keizer",
      "Brooks"
    ]
  },
  {
    "city": "Little Sweden",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Little Sweden is an unincorporated community in Marion County in the Silverton area.",
    "nearby": [
      "Silverton",
      "Mt. Angel",
      "Scotts Mills"
    ]
  },
  {
    "city": "Lone Pine Corner",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Lone Pine Corner is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Brooks"
    ]
  },
  {
    "city": "Macleay",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Macleay is an unincorporated community in Marion County east of Salem, toward Stayton.",
    "nearby": [
      "Salem",
      "Stayton",
      "Aumsville"
    ]
  },
  {
    "city": "Marion",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Marion is an unincorporated community in Marion County west of Woodburn, toward the Willamette. This is the community named Marion, in Marion County.",
    "nearby": [
      "Woodburn",
      "St. Paul",
      "Gervais"
    ]
  },
  {
    "city": "McKee",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "McKee is an unincorporated community in Marion County north of Salem.",
    "nearby": [
      "Salem",
      "Brooks",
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
  },
  {
    "city": "Middle Grove",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Middle Grove is an unincorporated community in Marion County east of Salem, toward Silverton.",
    "nearby": [
      "Salem",
      "Silverton",
      "Pratum"
    ]
  },
  {
    "city": "Monitor",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Monitor is an unincorporated community in Marion County east of Woodburn, toward Silverton and Mt. Angel.",
    "nearby": [
      "Woodburn",
      "Mt. Angel",
      "Silverton"
    ]
  },
  {
    "city": "Niagara",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Niagara is an unincorporated community in Marion County on OR-22, east of Gates in the Santiam Canyon.",
    "nearby": [
      "Gates",
      "Detroit",
      "Mill City"
    ]
  },
  {
    "city": "North Howell",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "North Howell is an unincorporated community in Marion County east of Salem, toward Silverton.",
    "nearby": [
      "Salem",
      "Silverton",
      "Pratum"
    ]
  },
  {
    "city": "North Santiam",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "North Santiam is an unincorporated community in Marion County along the North Santiam River.",
    "nearby": [
      "Stayton",
      "Mehama",
      "Mill City"
    ]
  },
  {
    "city": "Orville",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Orville is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Turner",
      "Jefferson"
    ]
  },
  {
    "city": "Pratum",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Pratum is an unincorporated community in Marion County northeast of Salem, toward Silverton.",
    "nearby": [
      "Salem",
      "Silverton",
      "Macleay"
    ]
  },
  {
    "city": "Roberts",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Roberts is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Brooks"
    ]
  },
  {
    "city": "Rockie Four Corners",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Rockie Four Corners is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Four Corners",
      "Hayesville"
    ]
  },
  {
    "city": "Rosedale",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Rosedale is an unincorporated community in Marion County south of Salem, toward Turner.",
    "nearby": [
      "Salem",
      "Turner",
      "Jefferson"
    ]
  },
  {
    "city": "Saint Benedict",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Saint Benedict is an unincorporated community in Marion County near Mt. Angel and St. Louis.",
    "nearby": [
      "Mt. Angel",
      "St. Louis",
      "Woodburn"
    ]
  },
  {
    "city": "Shaw",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Shaw is an unincorporated community in Marion County east of Salem, toward Aumsville and Stayton.",
    "nearby": [
      "Salem",
      "Aumsville",
      "Stayton"
    ]
  },
  {
    "city": "Sidney",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Sidney is an unincorporated community in Marion County south of Salem, toward Jefferson.",
    "nearby": [
      "Salem",
      "Jefferson",
      "Turner"
    ]
  },
  {
    "city": "Skunkville",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Skunkville is an unincorporated community in Marion County in the Salem area.",
    "nearby": [
      "Salem",
      "Keizer",
      "Brooks"
    ]
  },
  {
    "city": "St. Louis",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "St. Louis is an unincorporated community in Marion County west of Gervais and north of St. Paul.",
    "nearby": [
      "Gervais",
      "St. Paul",
      "Woodburn"
    ]
  },
  {
    "city": "Sunnyside",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Sunnyside is an unincorporated community in Marion County. This is the Marion County Sunnyside, not the Clackamas County community of the same name.",
    "nearby": [
      "Salem",
      "Keizer",
      "Brooks"
    ],
    "slug": "junk-removal-sunnyside-marion",
    "pickerName": "Sunnyside (Marion County)"
  },
  {
    "city": "Talbot",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Talbot is an unincorporated community in Marion County south of Jefferson, near the Linn County line.",
    "nearby": [
      "Jefferson",
      "Salem",
      "Turner"
    ]
  },
  {
    "city": "Waconda",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "Waconda is an unincorporated community in Marion County northeast of Salem, toward Gervais and Woodburn.",
    "nearby": [
      "Salem",
      "Gervais",
      "Brooks"
    ]
  },
  {
    "city": "West Stayton",
    "placeType": "Place",
    "county": "Marion County",
    "group": "marion",
    "where": "West Stayton is an unincorporated community in Marion County west of Stayton, toward Salem.",
    "nearby": [
      "Stayton",
      "Salem",
      "Aumsville"
    ]
  }
];

function slugFor(town: ExtraTown): string {
  if (town.slug) return town.slug;
  return 'junk-removal-' + town.city.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function nearbySlug(name: string): string {
  if (name === 'Sunnyside') return 'junk-removal-sunnyside';
  return 'junk-removal-' + name.toLowerCase().replace(/\./g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const EXTRA_TOWN_PAGES: TownPage[] = EXTRA_TOWNS.map((town, index) => {
  const slug = slugFor(town);
  const photoKey = HERO_KEYS[index % HERO_KEYS.length];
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
    hero: HEROES[photoKey],
  };
});
