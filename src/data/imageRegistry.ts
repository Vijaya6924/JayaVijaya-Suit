/**
 * CENTRAL UNIQUE IMAGE REGISTRY
 * Every single photo slot across the entire website has a strictly unique ID and URL.
 * No photograph is ever reused, duplicated, or re-cropped across multiple sections.
 */
export interface RegistryEntry {
  readonly id: string;
  readonly src: string;
  readonly slot:
    | 'hero-poster'
    | 'about-atelier'
    | 'collection-ladies'
    | 'collection-gents'
    | 'service-ladies'
    | 'service-gents'
    | 'gallery-ladies'
    | 'gallery-gents';
  readonly alt: string;
}

export const HERO_VIDEO_CONFIG = {
  mp4Src: '/assets/aistudio/Designer_fashion_boutique_showro__d2d67e75_9fe1c8d1.mp4',
  posterSrc: '/images/hero-boutique-poster.jpg',
} as const;

export const IMAGE_REGISTRY = {
  HERO_SHOWROOM_POSTER: {
    id: 'img-hero-showroom-poster',
    src: '/images/hero-boutique-poster.jpg',
    slot: 'hero-poster',
    alt: 'Luxury ivory and warm beige Indian designer fashion boutique showroom displaying embroidered ladies blouses on mannequins and men’s wedding sherwanis on champagne gold racks',
  },
  COLLECTION_LADIES_BRIDAL: {
    id: 'img-collection-ladies-bridal-blouse',
    src: '/src/assets/images/blouse_bridal_hero_1798283145851.jpg',
    slot: 'collection-ladies',
    alt: 'South Indian bride wearing a royal embroidered silk bridal blouse in a sunlit ivory verandah',
  },
  COLLECTION_GENTS_SHERWANI: {
    id: 'img-collection-gents-wedding-sherwani',
    src: '/src/assets/images/gents_wedding_sherwani_1798282657396.jpg',
    slot: 'collection-gents',
    alt: 'Indian male model wearing a bespoke ivory wedding sherwani with tonal floral embroidery and silk stole',
  },
  ABOUT_ATELIER_CRAFT: {
    id: 'img-about-atelier-craft',
    src: '/src/assets/images/about_atelier_craft_1798281379880.jpg',
    slot: 'about-atelier',
    alt: 'Close-up of fine hand embroidery on silk stretched over a wooden hoop with brass scissors and gold thread spools',
  },
  SERVICE_LADIES_AARI: {
    id: 'img-service-ladies-aari-blouse',
    src: '/src/assets/images/blouse_aari_traditional_1798283144893.jpg',
    slot: 'service-ladies',
    alt: 'Indian woman wearing a sage-mint silk traditional blouse with hand-guided gold aari floral embroidery',
  },
  SERVICE_GENTS_JODHPURI: {
    id: 'img-service-gents-jodhpuri',
    src: '/src/assets/images/gents_jodhpuri_suit_1798282658173.jpg',
    slot: 'service-gents',
    alt: 'Indian male model wearing a royal midnight-blue Bandhgala Jodhpuri suit with embroidered collar',
  },
  GALLERY_LADIES_BACK_NECK: {
    id: 'img-gallery-ladies-back-neck',
    src: '/src/assets/images/blouse_back_neck_1798283144429.jpg',
    slot: 'gallery-ladies',
    alt: 'Back view of a dusty teal-blue silk designer back-neck blouse with scalloped pearl embroidery and silk tassels',
  },
  GALLERY_GENTS_KURTA: {
    id: 'img-gallery-gents-kurta',
    src: '/src/assets/images/gents_kurta_pajama_1798282656552.jpg',
    slot: 'gallery-gents',
    alt: 'Indian male model wearing a light silk designer kurta pajama set with silver-ivory embroidery',
  },
  GALLERY_LADIES_BOAT_PUFF: {
    id: 'img-gallery-ladies-boat-puff',
    src: '/src/assets/images/blouse_boat_puff_1798283145147.jpg',
    slot: 'gallery-ladies',
    alt: 'Indian woman wearing a pastel peach-coral boat neck raw silk blouse with embroidered puff sleeves',
  },
  GALLERY_GENTS_NEHRU: {
    id: 'img-gallery-gents-nehru',
    src: '/src/assets/images/gents_nehru_jacket_1798282658194.jpg',
    slot: 'gallery-gents',
    alt: 'Indian male model wearing a deep navy silk Nehru jacket layered over a crisp white kurta pajama',
  },
  GALLERY_LADIES_HIGH_NECK: {
    id: 'img-gallery-ladies-high-neck',
    src: '/src/assets/images/blouse_high_neck_1798283145862.jpg',
    slot: 'gallery-ladies',
    alt: 'Indian woman wearing an ivory-white high-neck princess-cut designer blouse with sheer organza drape',
  },
  GALLERY_GENTS_INDOWESTERN: {
    id: 'img-gallery-gents-indowestern',
    src: '/src/assets/images/gents_indowestern_suit_1798282657537.jpg',
    slot: 'gallery-gents',
    alt: 'Indian male model wearing an asymmetric ivory and slate embroidered Indo-western suit jacket',
  },
  GALLERY_LADIES_ELBOW_MAGGAM: {
    id: 'img-gallery-ladies-elbow-maggam',
    src: '/src/assets/images/blouse_elbow_maggam_1798283146011.jpg',
    slot: 'gallery-ladies',
    alt: 'Indian woman in profile wearing a marigold-champagne silk elbow-sleeve blouse with antique gold maggam work',
  },
  GALLERY_GENTS_PATHANI: {
    id: 'img-gallery-gents-pathani',
    src: '/src/assets/images/gents_pathani_suit_1798282660059.jpg',
    slot: 'gallery-gents',
    alt: 'Indian male model wearing a dusty steel-toned tailored cotton-silk Pathani suit with rolled cuffs',
  },
} as const satisfies Record<string, RegistryEntry>;

/**
 * Verifies programmatically that zero image sources or IDs are duplicated.
 */
export function auditUniqueImages(): { total: number; uniqueUrls: number; isClean: boolean } {
  const entries = Object.values(IMAGE_REGISTRY);
  const srcSet = new Set(entries.map((entry) => entry.src));
  const idSet = new Set(entries.map((entry) => entry.id));
  return {
    total: entries.length,
    uniqueUrls: srcSet.size,
    isClean: srcSet.size === entries.length && idSet.size === entries.length,
  };
}
