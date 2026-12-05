/**
 * Original yard brackets, raised about 3% and rounded to the nearest $5.
 * The load builder snaps a trailer volume onto these rows and shows the range.
 */
export type JunkVolume = '1-2' | '3-4' | '5-6' | '7-9';

export type VolumePrice = {
  min: number;
  max: number;
  /** Label used on the booking form volume button. */
  label: string;
  detail: string;
};

export const VOLUME_PRICING: Record<JunkVolume, VolumePrice> = {
  '1-2': { min: 155, max: 230, label: '1-2 yards', detail: 'Small pile' },
  '3-4': { min: 285, max: 385, label: '3-4 yards', detail: 'Room cleanout' },
  '5-6': { min: 440, max: 565, label: '5-6 yards', detail: 'Bulky items' },
  '7-9': { min: 645, max: 775, label: '7-15 yards', detail: 'Full load' },
};

export const SINGLE_ITEM_FROM = 155;

/** Jobber add-on prices. */
export const ADDON_PRICES = {
  noLift: 62,
  priorityPickup: 98,
  dumpFeeProtection: 129,
} as const;

/** 7 ft × 14 ft bed × 4 ft sides, in cubic yards. */
export const TRAILER_CUBIC_YARDS = (7 * 14 * 4) / 27;

const VOLUME_ORDER: JunkVolume[] = ['1-2', '3-4', '5-6', '7-9'];

/** Upper yard count for each booking-form bracket. 7–9 is labeled 7–15 yards. */
const VOLUME_MAX_YARDS: Record<JunkVolume, number> = {
  '1-2': 2,
  '3-4': 4,
  '5-6': 6,
  '7-9': 15,
};

export function formatPriceRange(row: VolumePrice): string {
  return `$${row.min}–$${row.max}`;
}

export function estimateForYards(yards: number): (VolumePrice & { volume: JunkVolume }) | null {
  if (yards <= 0) return null;
  for (const volume of VOLUME_ORDER) {
    if (yards <= VOLUME_MAX_YARDS[volume]) {
      return { volume, ...VOLUME_PRICING[volume] };
    }
  }
  return null;
}
