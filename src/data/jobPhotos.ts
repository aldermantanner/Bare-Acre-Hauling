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
  1500,
  2000,
  [640, 800, 1000, 1500],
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

function publicPhoto(
  stem: string,
  alt: string,
  objectPosition: string,
  width: number,
  height: number,
  widths: readonly number[],
) {
  const fallback = widths[widths.length - 1];
  const set = (ext: 'avif' | 'webp' | 'jpg') =>
    widths.map((item) => `/${stem}-${item}.${ext} ${item}w`).join(', ');
  return {
    alt,
    width,
    height,
    avif: `/${stem}-${fallback}.avif`,
    webp: `/${stem}-${fallback}.webp`,
    jpg: `/${stem}-${fallback}.jpg`,
    avifSrcSet: set('avif'),
    webpSrcSet: set('webp'),
    jpgSrcSet: set('jpg'),
    objectPosition,
  };
}

/** Owner photo for the About page. */
export const OWNER_ABOUT = publicPhoto(
  'owner-about',
  'Tanner Alderman, owner of Bare Acre Hauling, standing beside the branded dump trailer',
  'center 18%',
  886,
  1700,
  [400, 640, 800, 886],
);

export const LOAD_1_2_GRILL = jobPhoto(
  'load-1-2-grill',
  'A gas grill and a small pile of yard tools beside a house, an example of a 1 to 2 yard junk load',
  'center 46%',
  1131,
  848,
  [400, 640, 800, 1000, 1131],
);

export const LOAD_3_4_SIDE_YARD = jobPhoto(
  'load-3-4-side-yard',
  'A wheelbarrow, sawhorses, boards, and a small grill along a house, an example of a 3 to 4 yard junk load',
  'center 48%',
  1131,
  848,
  [400, 640, 800, 1000, 1131],
);

export const LOAD_5_7_LUMBER = jobPhoto(
  'load-5-7-lumber',
  'Split firewood, rounds, and scrap boards piled beside a shed, an example of a 5 to 7 yard load',
  'center 42%',
  768,
  1024,
  [400, 640, 768],
);

export const LOAD_8_11_TRAILER = jobPhoto(
  'load-8-11-trailer',
  'Dump trailer partly loaded with lumber and debris on a gravel drive, an example of an 8 to 11 yard load',
  'center 48%',
  1500,
  2000,
  [640, 800, 1000, 1500],
);

export const LOAD_FULL_TRAILER = jobPhoto(
  'load-full-trailer',
  'Dump trailer filled with lumber, logs, a hand truck, and household debris, an example of a full trailer load',
  'center 42%',
  1500,
  2000,
  [640, 800, 1000, 1500],
);

/** Side-yard job with the grill still out and the trailer waiting. No rental banner in frame. */
export const AD_LANDING_HERO = SIDE_YARD_LOADING;

export const ON_THE_WAY_TRUCK = jobPhoto(
  'on-the-way-truck',
  'Bare Acre Hauling truck and branded dump trailer parked on a roadside before a job',
  'center 46%',
);

/** Owner portrait restored from the 1080×1350 original already in the repo. */
export const OWNER_TANNER = {
  webp: '/owner-tanner.webp',
  jpg: '/owner-tanner.jpg',
  avif: '/owner-tanner.avif',
  webpSrcSet: '/owner-tanner-640.webp 640w, /owner-tanner.webp 1080w',
  avifSrcSet: '/owner-tanner-640.avif 640w, /owner-tanner.avif 1080w',
  jpgSrcSet: '/owner-tanner-640.jpg 640w, /owner-tanner.jpg 1080w',
  alt: 'Tanner Alderman, owner of Bare Acre Hauling, standing by the dump trailer',
  width: 1080,
  height: 1350,
  objectPosition: 'center 18%',
};

/** Landscape crop of the original trailer-loading photo, regenerated at 1536×1024. */
export const CREW_LOADING = {
  webp: '/crew-loading.webp',
  jpg: '/crew-loading.jpg',
  avif: '/crew-loading.avif',
  webpSrcSet: '/crew-loading-640.webp 640w, /crew-loading-1000.webp 1000w, /crew-loading.webp 1536w',
  avifSrcSet: '/crew-loading-640.avif 640w, /crew-loading-1000.avif 1000w, /crew-loading.avif 1536w',
  jpgSrcSet: '/crew-loading-640.jpg 640w, /crew-loading-1000.jpg 1000w, /crew-loading.jpg 1536w',
  alt: 'Loading a refrigerator, mattress, and furniture onto the trailer',
  width: 1536,
  height: 1024,
  objectPosition: 'center 30%',
};

/** Full original trailer-loading photo, 1536×2048, used where a portrait frame fits. */
export const CREW_LOADING_PORTRAIT = {
  webp: '/crew-loading-portrait.webp',
  jpg: '/crew-loading-portrait.jpg',
  avif: '/crew-loading-portrait.avif',
  webpSrcSet:
    '/crew-loading-portrait-640.webp 640w, /crew-loading-portrait-1000.webp 1000w, /crew-loading-portrait.webp 1536w',
  avifSrcSet:
    '/crew-loading-portrait-640.avif 640w, /crew-loading-portrait-1000.avif 1000w, /crew-loading-portrait.avif 1536w',
  jpgSrcSet:
    '/crew-loading-portrait-640.jpg 640w, /crew-loading-portrait-1000.jpg 1000w, /crew-loading-portrait.jpg 1536w',
  alt: 'Loading a refrigerator, mattress, and furniture onto the trailer',
  width: 1536,
  height: 2048,
  objectPosition: 'center 42%',
};

/** Driveway junk pile restored from the 2048×1536 original. */
export const BEFORE_REAL = {
  webp: '/before-real.webp',
  jpg: '/before-real.jpg',
  avif: '/before-real.avif',
  webpSrcSet: '/before-real-640.webp 640w, /before-real-1200.webp 1200w, /before-real.webp 2048w',
  avifSrcSet: '/before-real-640.avif 640w, /before-real-1200.avif 1200w, /before-real.avif 2048w',
  jpgSrcSet: '/before-real-640.jpg 640w, /before-real-1200.jpg 1200w, /before-real.jpg 2048w',
  alt: 'Driveway covered in junk and debris before removal',
  width: 2048,
  height: 1536,
  objectPosition: 'center 35%',
};

/** Cleared driveway restored from the 1536×2048 original. */
export const AFTER_REAL = {
  webp: '/after.webp',
  jpg: '/after.jpg',
  avif: '/after.avif',
  webpSrcSet: '/after-640.webp 640w, /after-1000.webp 1000w, /after.webp 1536w',
  avifSrcSet: '/after-640.avif 640w, /after-1000.avif 1000w, /after.avif 1536w',
  jpgSrcSet: '/after-640.jpg 640w, /after-1000.jpg 1000w, /after.jpg 1536w',
  alt: 'Clean cleared driveway after junk removal',
  width: 1536,
  height: 2048,
  objectPosition: 'center 55%',
};
