import { TOWN_PAGES } from './towns';

/**
 * Towns named on the pricing calculator. Wilsonville and Lake Oswego are listed with Clackamas.
 * This is the broader list. Town pages cover a subset.
 */
export const PRICING_TOWN_GROUPS: { county: string; towns: string[] }[] = [
  {
    county: 'Clackamas County',
    towns: [
      'Barlow',
      'Beavercreek',
      'Boring',
      'Canby',
      'Clackamas',
      'Colton',
      'Damascus',
      'Estacada',
      'Gladstone',
      'Happy Valley',
      'Johnson City',
      'Lake Oswego',
      'Milwaukie',
      'Molalla',
      'Mulino',
      'Oregon City',
      'Redland',
      'Sandy',
      'Welches',
      'West Linn',
      'Wilsonville',
    ],
  },
  {
    county: 'Marion County',
    towns: [
      'Aumsville',
      'Aurora',
      'Donald',
      'Gervais',
      'Hubbard',
      'Jefferson',
      'Keizer',
      'Monitor',
      'Mt. Angel',
      'Salem',
      'Scotts Mills',
      'Silverton',
      'St. Paul',
      'Stayton',
      'Sublimity',
      'Turner',
      'Woodburn',
    ],
  },
  {
    county: 'Yamhill and Washington',
    towns: ['Newberg', 'Tigard', 'Tualatin'],
  },
];

/** Counties that contain towns the site actually lists. */
export const SERVICE_COUNTIES = [
  'Clackamas County',
  'Marion County',
  'Washington County',
  'Yamhill County',
] as const;

export function listedTownNames(): string[] {
  const names = new Set<string>();
  for (const town of TOWN_PAGES) names.add(town.city);
  for (const group of PRICING_TOWN_GROUPS) {
    for (const city of group.towns) names.add(city);
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

/** Schema.org areaServed entries for every town the site lists, plus those counties. */
export function areaServedPlaces() {
  const pageByCity = new Map(TOWN_PAGES.map((town) => [town.city, town]));
  const places = listedTownNames().map((name) => {
    const page = pageByCity.get(name);
    return {
      '@type': page?.placeType ?? 'Place',
      name,
      containedInPlace: { '@type': 'State', name: 'Oregon' },
    };
  });
  const counties = SERVICE_COUNTIES.map((name) => ({
    '@type': 'AdministrativeArea',
    name,
  }));
  return [...places, ...counties];
}
