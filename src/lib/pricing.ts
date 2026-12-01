/**
 * Yard brackets from the Jobber catalog. The load builder snaps a trailer
 * volume onto these rows. Each row is that bracket's Jobber price.
 */
export type JunkVolume = '1-2' | '3-4' | '5-7' | '8-15';

export type VolumePrice = {
  min: number;
  max: number;
  /** Label used on the booking form volume button. */
  label: string;
  detail: string;
};

export const VOLUME_PRICING: Record<JunkVolume, VolumePrice> = {
  '1-2': { min: 155, max: 155, label: '1-2 yards', detail: 'Small pile' },
  '3-4': { min: 258, max: 258, label: '3-4 yards', detail: 'Room cleanout' },
  '5-7': { min: 438, max: 438, label: '5-7 yards', detail: 'Bulky items' },
  '8-15': { min: 670, max: 670, label: '8-15 yards', detail: 'Full 7×14 trailer' },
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

const VOLUME_ORDER: JunkVolume[] = ['1-2', '3-4', '5-7', '8-15'];

/** Upper yard count for each bracket. 8–15 is a full 7×14 trailer. */
const VOLUME_MAX_YARDS: Record<JunkVolume, number> = {
  '1-2': 2,
  '3-4': 4,
  '5-7': 7,
  '8-15': 15,
};

export function estimateForYards(yards: number): (VolumePrice & { volume: JunkVolume }) | null {
  if (yards <= 0) return null;
  for (const volume of VOLUME_ORDER) {
    if (yards <= VOLUME_MAX_YARDS[volume]) {
      return { volume, ...VOLUME_PRICING[volume] };
    }
  }
  return null;
}
