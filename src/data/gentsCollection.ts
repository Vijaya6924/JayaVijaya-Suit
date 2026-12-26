import { IMAGE_REGISTRY } from './imageRegistry';
import type { DesignCatalogItem } from './ladiesCollection';

export const GENTS_SUIT_STYLES = [
  'Designer Suits',
  'Wedding Sherwanis',
  'Kurta Pajama',
  'Indo-Western Suits',
  'Jodhpuri Suits',
  'Pathani Suits',
  'Nehru Jacket Sets',
  'Traditional Ethnic Wear',
  'Party Wear Suits',
  'Customized Men’s Suits',
] as const;

export const GENTS_GALLERY_ITEMS: DesignCatalogItem[] = [
  {
    id: 'gents-kurta-pajama',
    imageId: IMAGE_REGISTRY.GALLERY_GENTS_KURTA.id,
    title: 'Sky-Blue Designer Kurta Pajama',
    audience: 'Gents',
    category: 'Kurta Pajama',
    craftNote: 'Ivory-silver embroidered placket & crisp tailored white pajama',
    fabricNote: 'Lustrous powder sky-blue silk',
    occasion: 'Engagements, Puja & Festive Days',
    detailHighlight:
      'Refined collar and placket needlework crafted on breathable sky-blue silk paired with sharp slim-fit white trousers.',
    image: IMAGE_REGISTRY.GALLERY_GENTS_KURTA.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_GENTS_KURTA.alt,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gents-nehru-jacket',
    imageId: IMAGE_REGISTRY.GALLERY_GENTS_NEHRU.id,
    title: 'Navy Nehru Jacket Set',
    audience: 'Gents',
    category: 'Nehru Jacket Sets',
    craftNote: 'Structured woven silk bandi with ivory pocket square',
    fabricNote: 'Deep navy silk & pure white kurta',
    occasion: 'Festivals, Family Weddings & Parties',
    detailHighlight:
      'Timeless three-piece tailoring uniting a crisp navy Nehru waistcoat with a tailored white silk kurta pajama.',
    image: IMAGE_REGISTRY.GALLERY_GENTS_NEHRU.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_GENTS_NEHRU.alt,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gents-indowestern-suit',
    imageId: IMAGE_REGISTRY.GALLERY_GENTS_INDOWESTERN.id,
    title: 'Slate-Blue Indo-Western Suit',
    audience: 'Gents',
    category: 'Indo-Western Suits',
    craftNote: 'Asymmetric embroidered layered jacket over tailored kurta',
    fabricNote: 'Ivory & slate-blue brocade silk',
    occasion: 'Sangeet, Cocktail & Reception Nights',
    detailHighlight:
      'Contemporary draped architecture combining heritage embroidery with sleek navy tailored evening trousers.',
    image: IMAGE_REGISTRY.GALLERY_GENTS_INDOWESTERN.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_GENTS_INDOWESTERN.alt,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'gents-pathani-suit',
    imageId: IMAGE_REGISTRY.GALLERY_GENTS_PATHANI.id,
    title: 'Steel-Blue Tailored Pathani',
    audience: 'Gents',
    category: 'Pathani Suits',
    craftNote: 'Clean tonal placket stitching & structured rolled cuffs',
    fabricNote: 'Dusty steel-blue cotton silk',
    occasion: 'Day Celebrations & Traditional Wear',
    detailHighlight:
      'Effortless modern Pathani tailoring with crisp collar reinforcement and relaxed straight salwar bottoms.',
    image: IMAGE_REGISTRY.GALLERY_GENTS_PATHANI.src,
    imageAlt: IMAGE_REGISTRY.GALLERY_GENTS_PATHANI.alt,
    aspectClass: 'aspect-[3/4]',
  },
];

export const GENTS_CUSTOM_PRESET = {
  primaryStyles: [
    'Wedding Sherwani',
    'Designer Kurta Pajama',
    'Bandhgala Jodhpuri Suit',
    'Indo-Western Suit',
    'Nehru Jacket Set',
    'Pathani Suit',
    'Customized Men’s Suit',
  ],
  secondaryDetails: [
    'Mandarin Band Collar',
    'Embroidered Placket Collar',
    'Asymmetric Layered Front',
    'Classic Shirt Collar',
    'Structured Nehru Bandi',
    'Double-Breasted Formal Cut',
  ],
  sleeveStyles: [
    'Full Tailored Sleeves',
    'Cuffed Classic Sleeves',
    'Rolled-Cuff Pathani Sleeves',
    'Churidar Gathered Sleeves',
    'Sleeveless Jacket Layer',
  ],
  fabrics: [
    'Pure Raw Silk',
    'Cotton Silk',
    'Woven Jacquard / Brocade',
    'Premium Suiting Blend',
    'Linen Silk',
    'Velvet (Wedding)',
  ],
  embroideries: [
    'Tonal Collar & Placket Work',
    'Ivory & Silver Threadwork',
    'Subtle Floral Sherwani Zari',
    'Antique Metallic Buttons',
    'Minimal Pocket Square Detail',
    'Clean Tailored (No Work)',
  ],
};
