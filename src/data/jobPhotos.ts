const STANDARD_WIDTHS = [640, 1000, 1500] as const;

function srcSet(stem: string, ext: 'avif' | 'webp' | 'jpg', widths: readonly number[]) {
  return widths.map((width) => `/work/jobs/${stem}-${width}.${ext} ${width}w`).join(', ');
}

export type JobPhoto = {
  alt: string;
  width: number;
  height: number;
  avif: string;
  webp: string;
  jpg: string;
  avifSrcSet: string;
  webpSrcSet: string;
  jpgSrcSet: string;
  objectPosition: string;
};

function jobPhoto(
  stem: string,
  alt: string,
  objectPosition: string,
  width = 1500,
  height = 2000,
  widths: readonly number[] = STANDARD_WIDTHS,
): JobPhoto {
  const fallback = widths.includes(1000) ? 1000 : widths[widths.length - 1];
  return {
    alt,
    width,
    height,
    avif: `/work/jobs/${stem}-${fallback}.avif`,
    webp: `/work/jobs/${stem}-${fallback}.webp`,
    jpg: `/work/jobs/${stem}-${fallback}.jpg`,
    avifSrcSet: srcSet(stem, 'avif', widths),
    webpSrcSet: srcSet(stem, 'webp', widths),
    jpgSrcSet: srcSet(stem, 'jpg', widths),
    objectPosition,
  };
}

/** Tanner's Ram dually, branded trailer, and sidewalk sign in a customer's driveway. */
export const TRUCK_SIGN = jobPhoto(
  'truck-sign',
  "Tanner's white Ram dually and branded dump trailer in a customer's driveway, with a Bare Acre Hauling sidewalk sign that says junk removal in progress",
  'center 30%',
);

/** Curbside pile at a circular driveway, then the same driveway cleared. */
export const DRIVEWAY_BEFORE = jobPhoto(
  'driveway-before',
  'Curbside pile of bags, a pop-up canopy, a mattress pad, and a scooter at a circular driveway, before haul-away',
  'center 42%',
);

export const DRIVEWAY_AFTER = jobPhoto(
  'driveway-after',
  'The same circular driveway after the bags, canopy, mattress pad, and scooter were hauled away',
  'center 36%',
);

/** Side yard pile, then the same side yard cleared. The camera angle changes a bit. */
export const SIDE_YARD_BEFORE = jobPhoto(
  'side-yard-before',
  'Side yard with a box spring, headboard, grill, wheelbarrow, and boards before haul-away',
  'center 46%',
);

export const SIDE_YARD_AFTER = jobPhoto(
  'side-yard-after',
  'The same side yard after the box spring, headboard, grill, wheelbarrow, and boards were hauled away',
  'center 42%',
);

export const SIDE_YARD_LOADING = jobPhoto(
  'side-yard-loading',
  'Grill by an open side-yard gate, with the dump trailer loaded and waiting in the driveway',
  'center 40%',
);

/**
 * Same side-yard job, cropped so a garage number and the trailer plate are out of frame.
 * The crew member's face stays behind the mattress.
 */
export const SIDE_YARD_CARRY_OUT = jobPhoto(
  'side-yard-carry-out',
  'Crew member carrying a mattress out through a side-yard gate to the dump trailer',
  'center 42%',
  636,
  848,
  [424, 636],
);

/** Barn cleanout in Molalla. The wide shot still has a pile of old wire in front. */
export const BARN_CLEANOUT_MOLALLA = jobPhoto(
  'barn-cleanout-molalla',
  'Molalla barn cleanout, with the stalls swept out and bedding left on the floor',
  'center',
);

export const BARN_CLEANOUT_WIDE_MOLALLA = jobPhoto(
  'barn-cleanout-wide-molalla',
  'Molalla barn cleanout, wide view, with a pile of old wire in the foreground and the stalls cleared',
  'center 58%',
);

export const YARD_DEBRIS_LOAD_ESTACADA = jobPhoto(
  'yard-debris-load-estacada',
  'Dump trailer in Estacada filled with leaves, branches, and yard debris',
  'center 62%',
);

export const YARD_DEBRIS_RAMP_ESTACADA = jobPhoto(
  'yard-debris-ramp-estacada',
  'Wheelbarrow and metal ramps at a dump trailer loaded with yard debris in Estacada',
  'center 55%',
);

export const CLEANOUT_BAGS = jobPhoto(
  'cleanout-bags-before-wilsonville',
  'Bagged junk, a box, and household items piled along a house before a cleanout',
  'center',
  1200,
  1600,
  [640, 1000, 1200],
);

export const CLEANOUT_TARPED_WILSONVILLE = jobPhoto(
  'cleanout-tarped-pile-before-wilsonville',
  'Tarped pile of junk and trash bags in a Wilsonville side yard before a cleanout',
  'center 48%',
);

export const CLEANOUT_TRAILER_WILSONVILLE = jobPhoto(
  'cleanout-trailer-loaded-wilsonville',
  'Dump trailer in Wilsonville loaded with bags, a cart, and household junk from a cleanout',
  'center 62%',
);

export const DEMO_METAL_SIDING_AURORA = jobPhoto(
  'demo-metal-siding-pile-aurora',
  'Pile of torn-off metal siding and skirting on a lawn after light demolition in Aurora',
  'center 52%',
);

export const CLEANOUT_BAGGED_AURORA = jobPhoto(
  'cleanout-bagged-junk-aurora',
  'Bagged junk and debris beside a manufactured home during a cleanout in Aurora',
  'center 42%',
);

/** Same gravel lot. No town named. */
export const WOOD_DEBRIS_BEFORE = jobPhoto(
  'wood-debris-before',
  'Pile of scrap lumber, boards, and bags on a gravel lot before haul-away',
  'center 30%',
);

export const WOOD_DEBRIS_AFTER = jobPhoto(
  'wood-debris-after',
  'The same gravel lot after the scrap lumber and bags were hauled away',
  'center 36%',
);

/** Cropped to remove a visible face and the truck and trailer license plates. */
export const DUMP_TRAILER_UNLOADING = jobPhoto(
  'dump-trailer-rental-unloading',
  'Dump trailer tipped up while the bed is rinsed out',
  'center 72%',
  600,
  800,
  [400, 600],
);
