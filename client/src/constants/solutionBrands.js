/**
 * Which brands appear on each solution page, in which role, and in which
 * regions. Generated from "Solutions and Brands - Mindstec 2026.xlsx", the
 * source of truth for this mapping; update it from that sheet rather than by
 * hand, so the two stay in step.
 *
 * `role`     'core' (headline brand for the vertical) or 'featured' (shown as
 *            "Also featured").
 * `regions`  the regional sites that carry the brand for this vertical. Global
 *            and Southeast Asia (served by the Global office) show every brand.
 *
 * The solution order here is the order the site lists the verticals in.
 */
export const SOLUTION_BRANDS = {
  'control-rooms-critical-environments': [
    { brand: 'datapath', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'christie', role: 'core', regions: ['india'] },
    { brand: 'polywall', role: 'core', regions: ['india', 'middle-east', 'africa'] },
    { brand: 'mtc', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 't1v', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'cyviz', role: 'core', regions: ['india'] },
    { brand: 'sapling', role: 'featured', regions: ['india', 'middle-east', 'africa'] },
  ],
  'conferencing-collaboration': [
    { brand: 'horion', role: 'core', regions: ['africa'] },
    { brand: 'avocor', role: 'core', regions: ['india'] },
    { brand: 'goget', role: 'core', regions: ['india', 'middle-east'] },
    { brand: 'iport', role: 'core', regions: ['india', 'middle-east'] },
    { brand: 'sct', role: 'core', regions: ['india', 'middle-east'] },
    { brand: 'morbit', role: 'core', regions: ['middle-east'] },
    { brand: 'mtc', role: 'featured', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'wavex', role: 'featured', regions: ['india'] },
    { brand: 'telycam', role: 'featured', regions: ['india'] },
    { brand: 'cyviz', role: 'featured', regions: ['india'] },
  ],
  'immersive-experience': [
    { brand: 'datapath', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'christie', role: 'core', regions: ['india'] },
    { brand: 't1v', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'bluefin', role: 'featured', regions: ['india', 'middle-east'] },
  ],
  'broadcast-production-streaming': [
    { brand: 'vizrt', role: 'core', regions: ['india'] },
    { brand: 'telycam', role: 'core', regions: ['india'] },
    { brand: 'ptz-optics', role: 'core', regions: ['africa'] },
    { brand: 'salrayworks', role: 'core', regions: ['india'] },
    { brand: 'vitec', role: 'featured', regions: ['india', 'europe'] },
  ],
  'digital-signage-dooh': [
    { brand: 'wavex', role: 'core', regions: ['india'] },
    { brand: 'amino', role: 'core', regions: ['india'] },
    { brand: 'smartsign', role: 'core', regions: ['africa'] },
    { brand: 'bluefin', role: 'core', regions: ['india', 'middle-east'] },
    { brand: 'vitec', role: 'core', regions: ['india', 'europe'] },
    { brand: 'horion', role: 'featured', regions: ['africa'] },
  ],
  'professional-commercial-audio': [
    { brand: 'atlasied', role: 'core', regions: ['middle-east'] },
    { brand: 'sonance', role: 'core', regions: ['india'] },
    { brand: 'rdl', role: 'core', regions: ['india', 'middle-east'] },
  ],
  'hospitality-guest-experience': [
    { brand: 'lemco', role: 'core', regions: ['india', 'middle-east', 'europe'] },
    { brand: 'humelab', role: 'core', regions: ['india', 'middle-east', 'africa'] },
    { brand: 'rti', role: 'featured', regions: ['middle-east', 'africa'] },
    { brand: 'sonance', role: 'featured', regions: ['india'] },
    { brand: 'amino', role: 'featured', regions: ['india'] },
  ],
  'av-infrastructure': [
    { brand: 'kordz', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'b-tech', role: 'core', regions: ['india', 'middle-east', 'africa', 'europe'] },
    { brand: 'blustream', role: 'core', regions: ['india', 'middle-east', 'africa'] },
    { brand: 'rti', role: 'core', regions: ['middle-east', 'africa'] },
    { brand: 'sapling', role: 'core', regions: ['india', 'middle-east', 'africa'] },
    { brand: 'aurora', role: 'core', regions: ['europe'] },
    { brand: 'magnum', role: 'core', regions: ['india'] },
    { brand: 'morbit', role: 'featured', regions: ['middle-east'] },
  ],
  'information-and-communication-technology': [
    { brand: 'netgear-av', role: 'core', regions: ['india'] },
  ],
};

/** Regions whose visitors see every brand: the Global site, and Southeast Asia, which the Global office serves. */
export const ALL_BRAND_REGIONS = ['global', 'southeast-asia'];
