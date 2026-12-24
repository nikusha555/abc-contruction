/**
 * Central image registry. GENERATED from Wikimedia Commons metadata — edit with care.
 * Files live in /public/images as <key>-<width>.webp. All photographs are illustrative stock
 * images (Creative Commons) and must never be presented as ABC Construction projects.
 * To replace an image: add new files with the same key (or a new key) and update the credit.
 */
export interface ImageCredit {
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
}

export interface SiteImage {
  widths: readonly number[];
  credit: ImageCredit;
}

export const IMAGES = {
  'hero-night-excavator': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Baustelle - Flickr - MoWePhoto.de.jpg',
      author: 'MoWePhoto.de',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Baustelle_-_Flickr_-_MoWePhoto.de.jpg',
    },
  },
  'intro-street-excavation': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'PWD Great Lakes water main installation (14058449987).jpg',
      author: 'NAVFAC',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source:
        'https://commons.wikimedia.org/wiki/File:PWD_Great_Lakes_water_main_installation_(14058449987).jpg',
    },
  },
  'service-sewerage': {
    widths: [640, 1280],
    credit: {
      title: 'Rioolbuizen van beton (Sewer concrete pipelines).jpg',
      author: 'Rasbak',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/',
      source:
        'https://commons.wikimedia.org/wiki/File:Rioolbuizen_van_beton_(Sewer_concrete_pipelines).jpg',
    },
  },
  'service-stormwater': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Pipe installation 2.jpg',
      author: 'Tomas Castelazo',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
      source: 'https://commons.wikimedia.org/wiki/File:Pipe_installation_2.jpg',
    },
  },
  'service-water-supply': {
    widths: [640, 1280, 1920],
    credit: {
      title:
        'Installation of new water main main from Covenham Reservoir (3) - geograph.org.uk - 8233420.jpg',
      author: 'Chris',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Installation_of_new_water_main_main_from_Covenham_Reservoir_(3)_-_geograph.org.uk_-_8233420.jpg',
    },
  },
  'service-road': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Paving Machines.jpg',
      author: 'باراد',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Paving_Machines.jpg',
    },
  },
  'service-curbstone': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'A63 Feb24 Sliproad Kerbstone Laying.jpg',
      author: 'Hullian111',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A63_Feb24_Sliproad_Kerbstone_Laying.jpg',
    },
  },
  'service-paving': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Neuverlegung „Spur der Erinnerung“ am Waidmarkt, Köln-5812.jpg',
      author: 'Raimond Spekking',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Neuverlegung_%E2%80%9ESpur_der_Erinnerung%E2%80%9C_am_Waidmarkt,_K%C3%B6ln-5812.jpg',
    },
  },
  'showcase-asphalt-paver': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Asphalt paving.jpg',
      author: 'Sammya Nig Ltd',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Asphalt_paving.jpg',
    },
  },
  'showcase-road-roller': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Ride-on roller compactor, an equipment for asphalt pavement, Canada.jpg',
      author: 'Marc-Lautenbacher',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Ride-on_roller_compactor,_an_equipment_for_asphalt_pavement,_Canada.jpg',
    },
  },
  'showcase-excavator-night': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Pelleteuse Liebherr à Strasbourg.jpg',
      author: 'francois from Strasbourg, france',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      source: 'https://commons.wikimedia.org/wiki/File:Pelleteuse_Liebherr_%C3%A0_Strasbourg.jpg',
    },
  },
  'showcase-pipes': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Rioolbuizen van kunststof (Sewer plastic pipelines tubes) (lengtes).jpg',
      author: 'Rasbak',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/',
      source:
        'https://commons.wikimedia.org/wiki/File:Rioolbuizen_van_kunststof_(Sewer_plastic_pipelines_tubes)_(lengtes).jpg',
    },
  },
  'showcase-street-works': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'A63 Feb24 Eastbound View Zoomed.jpg',
      author: 'Hullian111',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:A63_Feb24_Eastbound_View_Zoomed.jpg',
    },
  },
  'page-asphalt-truck': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Asphalt crew Drammen 2019 (7).jpg',
      author: 'Peulle',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source: 'https://commons.wikimedia.org/wiki/File:Asphalt_crew_Drammen_2019_(7).jpg',
    },
  },
  'page-street-paving': {
    widths: [640, 1280, 1920],
    credit: {
      title: 'Asphalt Paving Equipment Maakri Maja Maakri tn Tallinn 27 June 2023.jpg',
      author: 'Pjotr Mahhonin',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      source:
        'https://commons.wikimedia.org/wiki/File:Asphalt_Paving_Equipment_Maakri_Maja_Maakri_tn_Tallinn_27_June_2023.jpg',
    },
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

export const IMAGE_LIST: readonly { key: ImageKey; credit: ImageCredit }[] = (
  Object.keys(IMAGES) as ImageKey[]
).map((key) => ({ key, credit: IMAGES[key].credit }));

export function isImageKey(value: string): value is ImageKey {
  return Object.prototype.hasOwnProperty.call(IMAGES, value);
}
