export type LoadItem = {
  id: string;
  name: string;
  category: string;
  /** Feet across the 7 ft trailer width. */
  w: number;
  /** Feet along the 14 ft trailer length. */
  d: number;
  /** Feet tall. */
  h: number;
  color: string;
};

export type Placement = {
  id: string;
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  color: string;
};

export const LOAD_CATEGORIES: { id: string; label: string; items: LoadItem[] }[] = [
  {
    id: 'loose',
    label: 'Loose debris',
    items: [
      { id: 'bags', name: 'Trash bags', category: 'loose', w: 1.6, d: 1.6, h: 2, color: '#6e7268' },
      { id: 'boxes', name: 'Boxes and clutter', category: 'loose', w: 2, d: 2, h: 2.2, color: '#b08968' },
      { id: 'mattress', name: 'Mattress', category: 'loose', w: 5.2, d: 6.4, h: 0.9, color: '#e4ddd0' },
    ],
  },
  {
    id: 'furniture',
    label: 'Furniture and appliances',
    items: [
      { id: 'couch', name: 'Couch', category: 'furniture', w: 3.2, d: 6.8, h: 2.7, color: '#6b5344' },
      { id: 'chair', name: 'Armchair', category: 'furniture', w: 2.8, d: 2.8, h: 2.4, color: '#8a6a4f' },
      { id: 'fridge', name: 'Refrigerator', category: 'furniture', w: 2.8, d: 2.8, h: 5.6, color: '#d5d2cb' },
      { id: 'washer', name: 'Washer or dryer', category: 'furniture', w: 2.6, d: 2.6, h: 3.6, color: '#c5c8cc' },
    ],
  },
  {
    id: 'yard',
    label: 'Yard debris',
    items: [
      { id: 'brush', name: 'Brush pile', category: 'yard', w: 4, d: 4, h: 2.4, color: '#5c6b3a' },
      { id: 'branches', name: 'Branch bundle', category: 'yard', w: 1.4, d: 6, h: 1.6, color: '#6d7a45' },
      { id: 'yardbags', name: 'Yard waste bags', category: 'yard', w: 1.6, d: 1.6, h: 2, color: '#7d8a52' },
    ],
  },
  {
    id: 'remodel',
    label: 'Remodel debris',
    items: [
      { id: 'drywall', name: 'Drywall stack', category: 'remodel', w: 4, d: 1.6, h: 2.2, color: '#ddd6cc' },
      { id: 'lumber', name: 'Scrap lumber', category: 'remodel', w: 1.2, d: 8, h: 1.6, color: '#c4844a' },
      { id: 'cabinet', name: 'Cabinet', category: 'remodel', w: 2, d: 3.2, h: 3.6, color: '#8d5a32' },
    ],
  },
];

export const ALL_LOAD_ITEMS: LoadItem[] = LOAD_CATEGORIES.flatMap((category) => category.items);

export const MAX_PER_ITEM = 6;
export const MAX_PIECES = 28;

export function cubicYards(item: LoadItem): number {
  return (item.w * item.d * item.h) / 27;
}

export function packLoad(counts: Record<string, number>): Placement[] {
  const placed: Placement[] = [];
  let x = 0;
  let z = 0;
  let rowDepth = 0;
  const gap = 0.15;
  const innerW = 6.7;
  const innerL = 13.6;

  for (const item of ALL_LOAD_ITEMS) {
    const count = counts[item.id] ?? 0;
    for (let i = 0; i < count; i += 1) {
      if (x + item.w > innerW) {
        x = 0;
        z += rowDepth + gap;
        rowDepth = 0;
      }

      if (z + item.d > innerL) {
        const under = placed.find((spot) => spot.y + spot.h + item.h <= 8 && spot.w + 0.3 >= item.w && spot.d + 0.3 >= item.d);
        if (under) {
          placed.push({
            id: `${item.id}-${i}`,
            x: under.x,
            y: under.y + under.h,
            z: under.z,
            w: item.w,
            d: item.d,
            h: item.h,
            color: item.color,
          });
          continue;
        }
        x = 0;
        z = 0;
        rowDepth = 0;
      }

      placed.push({
        id: `${item.id}-${i}`,
        x,
        y: 0,
        z,
        w: item.w,
        d: item.d,
        h: item.h,
        color: item.color,
      });
      x += item.w + gap;
      rowDepth = Math.max(rowDepth, item.d);
    }
  }

  return placed;
}
