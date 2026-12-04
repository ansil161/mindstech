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

/** Manufacturer websites, from the same sheet. Magnum has none listed. */
export const BRAND_WEBSITES = {
  'amino': 'https://www.amino.tv',
  'atlasied': 'https://www.atlasied.com',
  'aurora': 'https://www.auroramultimedia.com',
  'avocor': 'https://www.avocor.com',
  'b-tech': 'https://www.btechavmounts.com',
  'bluefin': 'https://www.thebluefin.com/',
  'blustream': 'https://www.blustream.com.au',
  'christie': 'https://www.christiedigital.com',
  'cyviz': 'https://www.cyviz.com',
  'datapath': 'https://www.datapath.co.uk',
  'goget': 'https://www.gogetcorp.com',
  'horion': 'https://www.horion.com',
  'humelab': 'https://www.humelab-hospitality.com',
  'iport': 'https://www.iportproducts.com',
  'kordz': 'https://www.kordz.com',
  'lemco': 'https://www.lemco.gr',
  'morbit': 'https://www.morbit.co.uk',
  'mtc': 'https://mtc-technologies.com',
  'netgear-av': 'https://www.netgear.com/av/',
  'polywall': 'https://polywall.net',
  'ptz-optics': 'https://www.ptzoptics.com',
  'rdl': 'https://www.rdlnet.com',
  'rti': 'https://www.rticontrol.com',
  'salrayworks': 'https://www.salrayworks.com/',
  'sapling': 'https://www.sapling-inc.com',
  'sct': 'https://www.soundcontrol.net',
  'smartsign': 'https://www.smartsign.se',
  'sonance': 'https://www.sonance.com',
  't1v': 'https://www.t1v.com',
  'telycam': 'https://www.telycam.com',
  'vitec': 'https://www.vitec.com',
  'vizrt': 'https://www.vizrt.com',
  'wavex': 'https://www.wavextouch.com',
};

/** Regions whose visitors see every brand: the Global site, and Southeast Asia, which the Global office serves. */
export const ALL_BRAND_REGIONS = ['global', 'southeast-asia'];
