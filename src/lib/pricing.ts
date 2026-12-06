/**
 * One price per load size. The load builder snaps a trailer volume onto these
 * tiers. More than a full trailer is an onsite quote and has no price.
 */
export type JunkVolume = '1-2' | '3-4' | '5-7' | '8-11' | '12-full';

export type VolumePrice = {
  price: number;
  /** Yard range on buttons and tables. */
  label: string;
  /** Load name. */
  detail: string;
};

export const VOLUME_ORDER: JunkVolume[] = ['1-2', '3-4', '5-7', '8-11', '12-full'];

export const VOLUME_PRICING: Record<JunkVolume, VolumePrice> = {
  '1-2': { price: 150, label: '1-2 yards', detail: 'Minimum / small pile' },
  '3-4': { price: 275, label: '3-4 yards', detail: 'Quarter load' },
  '5-7': { price: 450, label: '5-7 yards', detail: 'Half load' },
  '8-11': { price: 575, label: '8-11 yards', detail: 'Three-quarter load' },
  '12-full': { price: 675, label: '12-14.5 yards', detail: 'Full load' },
};

/** Minimum job. Same price as a small pile. */
export const SINGLE_ITEM_FROM = VOLUME_PRICING['1-2'].price;

/** Top published price. A full trailer. */
export const FULL_LOAD_PRICE = VOLUME_PRICING['12-full'].price;

/** Jobber add-on prices. */
export const ADDON_PRICES = {
  noLift: 62,
  priorityPickup: 98,
  dumpFeeProtection: 129,
} as const;

/**
 * Published capacity of the 7 ft × 14 ft × 4 ft trailer.
 * The geometric volume is (7 × 14 × 4) / 27, about 14.52, and the price stops at 14.5.
 */
export const TRAILER_CUBIC_YARDS = 14.5;

/** Inclusive upper yard count. Yards above a tier snap up to the next price until a full trailer. */
const VOLUME_MAX_YARDS: Record<JunkVolume, number> = {
  '1-2': 2,
  '3-4': 4,
  '5-7': 7,
  '8-11': 11,
  '12-full': TRAILER_CUBIC_YARDS,
};

/** Yardage shown in the load builder, rounded to a tenth so the price matches the number on screen. */
export function displayedYards(yards: number): number {
  return Math.round(yards * 10) / 10;
}

/** One price. The name stays so every tier display goes through this helper. */
export function formatPriceRange(row: VolumePrice): string {
  return `$${row.price}`;
}

export function estimateForYards(yards: number): (VolumePrice & { volume: JunkVolume }) | null {
  const shown = displayedYards(yards);
  if (shown <= 0 || shown > TRAILER_CUBIC_YARDS) return null;
  for (const volume of VOLUME_ORDER) {
    if (shown <= VOLUME_MAX_YARDS[volume]) {
      return { volume, ...VOLUME_PRICING[volume] };
    }
  }
  return null;
}
