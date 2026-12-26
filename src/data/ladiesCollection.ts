import { IMAGE_REGISTRY } from './imageRegistry';

export interface DesignCatalogItem {
  id: string;
  imageId: string;
  title: string;
  audience: 'Ladies' | 'Gents';
  category: string;
  craftNote: string;
  fabricNote: string;
  occasion: string;
  detailHighlight: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export const LADIES_BLOUSE_STYLES = [
  'Bridal Blouses',
  'Maggam Work Blouses',
  'Aari Work Blouses',
  'Traditional Blouses',
  'Designer Back Neck Blouses',
  'Boat Neck Blouses',
  'High Neck Blouses',
  'Princess Cut Blouses',
  'Puff Sleeve Blouses',
  'Elbow Sleeve Blouses',
  'Modern Designer Blouses',
  'Customized Blouse Stitching',
] as const;

export const LADIES_GALLERY_ITEMS: DesignCatalogItem[] = [
  {
    id: 'ladies-blouse-back-neck',
    imageId: IMAGE_REGISTRY.GALLERY_LADIES_BACK_NECK.id,
    title: 'Scalloped Back Neck Blouse',
    audience: 'Ladies',
    category: 'Designer Back Neck Blouses',
    craftNote: 'Deep scalloped keyhole back with pearl-beaded silk tassels',
    fabricNote: 'Dusty teal-blue silk',
    occasion: 'Bridal Reception & Festive Events',
    detailHighlight:
      'Architectural scalloped back neckline framed with fine gold zari creepers, micro-pearls, and custom-matched silk latkans.',
    image: IMAGE_REGISTRY.GALLERY_LADIES_BACK_NECK.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_LADIES_BACK_NECK.alt,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ladies-blouse-boat-puff',
    imageId: IMAGE_REGISTRY.GALLERY_LADIES_BOAT_PUFF.id,
    title: 'Pastel Boat Neck Puff Blouse',
    audience: 'Ladies',
    category: 'Boat Neck & Puff Sleeve Blouses',
    craftNote: 'Wide boat neckline with softly gathered embroidered puff cuffs',
    fabricNote: 'Peach-coral raw silk',
    occasion: 'Day Weddings & Festive Gatherings',
    detailHighlight:
      'Modern airy tailoring balancing delicate sleeve volume against a structured ivory-gold embroidered elbow cuff.',
    image: IMAGE_REGISTRY.GALLERY_LADIES_BOAT_PUFF.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_LADIES_BOAT_PUFF.alt,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'ladies-blouse-high-neck',
    imageId: IMAGE_REGISTRY.GALLERY_LADIES_HIGH_NECK.id,
    title: 'Ivory High Neck Princess Cut',
    audience: 'Ladies',
    category: 'High Neck & Princess Cut Blouses',
    craftNote: 'Mandarin collar geometric beadwork & sculpted princess seams',
    fabricNote: 'Ivory silk with sky-blue organza',
    occasion: 'Modern Receptions & Cocktail Evenings',
    detailHighlight:
      'Refined sleeveless silhouette pairing sharp princess-cut darting with cool silver-blue hand beading along the collar.',
    image: IMAGE_REGISTRY.GALLERY_LADIES_HIGH_NECK.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_LADIES_HIGH_NECK.alt,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'ladies-blouse-elbow-maggam',
    imageId: IMAGE_REGISTRY.GALLERY_LADIES_ELBOW_MAGGAM.id,
    title: 'Paisley Elbow Sleeve Maggam',
    audience: 'Ladies',
    category: 'Maggam Work & Elbow Sleeve Blouses',
    craftNote: 'Heirloom paisley maggam sleeve work with pearl drop edging',
    fabricNote: 'Marigold-champagne silk',
    occasion: 'Muhurtham & Traditional Bridal Wear',
    detailHighlight:
      'Dense antique gold zardozi and pearl finishing tailored across a classic elbow sleeve for timeless bridal elegance.',
    image: IMAGE_REGISTRY.GALLERY_LADIES_ELBOW_MAGGAM.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_LADIES_ELBOW_MAGGAM.alt,
    aspectClass: 'aspect-[4/5]',
  },
];

export const LADIES_CUSTOM_PRESET = {
  primaryStyles: [
    'Bridal Blouse',
    'Maggam Work Blouse',
    'Aari Work Blouse',
    'Traditional Blouse',
    'Modern Designer Blouse',
    'Princess Cut Blouse',
  ],
  secondaryDetails: [
    'Scalloped Back Neck',
    'Boat Neck',
    'High Mandarin Neck',
    'Deep Round Back',
    'Sweetheart Front Neck',
    'Square Heritage Neck',
  ],
  sleeveStyles: [
    'Elbow-Length Fitted',
    'Puff Sleeve with Border',
    'Classic Short Sleeve',
    'Three-Quarter Sleeve',
    'Full Embroidered Sleeve',
    'Sleeveless Tailored',
  ],
  fabrics: [
    'Pure Kanchipuram Silk',
    'Mulberry Raw Silk',
    'Tussar Silk',
    'Organza / Tissue',
    'Cotton Silk',
    'Velvet (Bridal)',
  ],
  embroideries: [
    'Heavy Bridal Maggam',
    'Delicate Gold Aari',
    'Pearl & Cutdana Border',
    'Subtle Minimal Piping',
    'Handmade Silk Tassels',
    'Clean Tailored (No Work)',
  ],
};
