/** Local demolition wording for each town page. Keyed by town slug. */
const DEMOLITION_NOTES: Record<string, string> = {
  'junk-removal-molalla':
    'This is home. Sheds, old decks, and fence lines on the acreage outside town come down, then we haul them. Text photos. A bigger project gets an onsite quote.',
  'junk-removal-mulino':
    'Houses on the bigger lots between Molalla and Oregon City often have a shed, a deck, or a fence to take down. Text a photo for a price.',
  'junk-removal-beavercreek':
    'Places are spread out along Beavercreek Road. We tear down sheds, decks, and fences on the acreage, then haul the debris. Text photos. Bigger jobs get an onsite quote.',
  'junk-removal-canby':
    'Shed removal in Canby starts with photos. Decks and fences too. If the project is bigger than we can price from pictures, we come out and quote it on site.',
  'junk-removal-oregon-city':
    'Deck removal on the hill lots above the river, plus sheds and fences on the older streets. Text photos. A larger tear-down gets an onsite quote.',
  'junk-removal-gladstone':
    'Between Oregon City and Milwaukie, most tear-downs are a shed, a deck, or a fence. Text photos. You approve the price before we start.',
  'junk-removal-milwaukie':
    'Sheds, decks, and fence runs in the neighborhoods toward OR-224. Text photos for a price. A bigger tear-down gets an onsite quote.',
  'junk-removal-silverton':
    'Older houses downtown and out toward the Oregon Garden side often need a deck or a shed taken down. Text photos. You approve the price before we start.',
  'junk-removal-mt-angel':
    'On the lots between Silverton and Woodburn, we take down sheds and fences and haul them off. Text a photo. A larger job gets an onsite quote.',
  'junk-removal-woodburn':
    'When an older house turns over near 99E, the deck, shed, or fence often goes with the cleanout. Text photos. Bigger projects get an onsite quote.',
  'junk-removal-hubbard':
    'In town and on the acreage at the edge, we tear down sheds, decks, and fences, then haul the pile. Text a photo for a price.',
  'junk-removal-aurora':
    'The older houses by the highway and the newer streets behind them both end up with a shed or a deck to remove. Text photos. You approve the price before we start.',
  'junk-removal-salem':
    'Shed, deck, and fence removal in Salem neighborhoods. Text photos and the cross street. A whole-structure job gets an onsite quote.',
  'junk-removal-keizer':
    'Mostly houses, so the tear-downs are sheds, decks, and fence lines. Text photos. You approve the price before we start.',
  'junk-removal-estacada':
    'Outbuildings, sheds, and decks on the acreage off OR-211 and OR-224. Text photos. Bigger jobs get an onsite quote.',
  'junk-removal-sandy':
    'Sheds and decks in town, and on the places between Estacada and Sandy along 211. Text a photo. A larger tear-down gets an onsite quote.',
  'junk-removal-wilsonville':
    'Shed and deck removal in Villebois and on the older streets by the river. Text photos with the nearest cross street. Bigger projects get an onsite quote.',
  'junk-removal-west-linn':
    'Decks and fences on the sloped lots, and sheds in Bolton and the Willamette neighborhood. Text photos. Bigger jobs get an onsite quote.',
  'junk-removal-happy-valley':
    'The subdivisions off Sunnyside and 172nd still end up with a playset, a deck, or a fence to remove. Text photos for a price.',
  'junk-removal-tualatin':
    'Shed, deck, and fence removal for houses and townhouses around Tualatin-Sherwood Road and downtown by the river. Text photos. You approve the price before we start.',
  'junk-removal-lake-oswego':
    'Deck removal and shed tear-downs from downtown by the lake up through Mountain Park. Text photos. Bigger projects get an onsite quote.',
  'junk-removal-newberg':
    'Sheds, decks, and fences from downtown up the hill toward George Fox. Text photos. You approve the price before we start.',
  'junk-removal-tigard':
    'Shed and deck removal on the Washington County side, plus fences. From Molalla we come up through Wilsonville and Tualatin. Text a photo. A bigger tear-down gets an onsite quote.',
};

export function demolitionNote(slug: string, city?: string): string {
  if (DEMOLITION_NOTES[slug]) return DEMOLITION_NOTES[slug];
  const place = city ?? 'this town';
  return `Shed, deck, and fence tear-downs in ${place} are priced from photos. A bigger project gets an onsite quote. You approve the price before we start.`;
}
