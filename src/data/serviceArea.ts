import { TOWN_GROUPS, TOWN_PAGES } from './towns';

/**
 * Towns named on the pricing page picker, grouped the same way as /service-areas.
 */
export const PRICING_TOWN_GROUPS: { county: string; towns: string[] }[] = TOWN_GROUPS.map((group) => ({
  county: group.title,
  towns: TOWN_PAGES.filter((town) => town.group === group.id)
    .map((town) => town.pickerName)
    .sort((a, b) => a.localeCompare(b)),
}));

/** Counties that contain towns the site actually lists. */
export const SERVICE_COUNTIES = [
  'Clackamas County',
  'Marion County',
  'Washington County',
  'Yamhill County',
] as const;

export function listedTownNames(): string[] {
  const names = new Set<string>();
  for (const town of TOWN_PAGES) names.add(town.pickerName);
  return [...names].sort((a, b) => a.localeCompare(b));
}

/** Schema.org areaServed entries for every town the site lists, plus those counties. */
export function areaServedPlaces() {
  const pageByPicker = new Map(TOWN_PAGES.map((town) => [town.pickerName, town]));
  const places = listedTownNames().map((name) => {
    const page = pageByPicker.get(name);
    return {
      '@type': page?.placeType ?? 'Place',
      name: page?.city ?? name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: page?.county ?? 'Oregon',
      },
    };
  });
  const counties = SERVICE_COUNTIES.map((name) => ({
    '@type': 'AdministrativeArea',
    name,
  }));
  return [...places, ...counties];
}
