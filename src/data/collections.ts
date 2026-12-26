import { GENTS_GALLERY_ITEMS } from './gentsCollection';
import { IMAGE_REGISTRY } from './imageRegistry';
import {
  LADIES_GALLERY_ITEMS,
  type DesignCatalogItem,
} from './ladiesCollection';

export type Audience = 'Ladies' | 'Gents';
export type GalleryFilter = 'All Collections' | 'Ladies – Blouses' | 'Gents – Suits';

export const GALLERY_FILTERS: GalleryFilter[] = [
  'All Collections',
  'Ladies – Blouses',
  'Gents – Suits',
];

/**
 * Strictly alternating unique gallery items (4 Ladies Blouses + 4 Gents Suits).
 * Every single photo is used once and ONLY once across the entire site.
 */
export const COMBINED_GALLERY_ITEMS: DesignCatalogItem[] = [
  LADIES_GALLERY_ITEMS[0],
  GENTS_GALLERY_ITEMS[0],
  LADIES_GALLERY_ITEMS[1],
  GENTS_GALLERY_ITEMS[1],
  LADIES_GALLERY_ITEMS[2],
  GENTS_GALLERY_ITEMS[2],
  LADIES_GALLERY_ITEMS[3],
  GENTS_GALLERY_ITEMS[3],
];

export interface ServiceOffering {
  id: string;
  number: string;
  audience: Audience;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  offerings: string[];
  whatsappTopic: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    id: 'ladies-designer-blouses',
    number: '01',
    audience: 'Ladies',
    title: 'Ladies – Designer Blouses',
    subtitle:
      'Heirloom bridal maggam, delicate aari embroidery, and modern custom blouse patterns stitched to perfection.',
    image: IMAGE_REGISTRY.SERVICE_LADIES_AARI.src,
    imageAlt: IMAGE_REGISTRY.SERVICE_LADIES_AARI.alt,
    offerings: [
      'Bridal, maggam & aari work blouses',
      'Traditional & modern designer back necks',
      'Boat neck, high neck & princess cut styles',
      'Puff sleeves, elbow sleeves & custom fitting',
    ],
    whatsappTopic: 'Ladies Designer Blouses',
  },
  {
    id: 'gents-designer-suits',
    number: '02',
    audience: 'Gents',
    title: 'Gents – Designer Suits',
    subtitle:
      'Bespoke wedding sherwanis, crisp kurta sets, Jodhpuri bandhgalas, and contemporary tailored menswear.',
    image: IMAGE_REGISTRY.SERVICE_GENTS_JODHPURI.src,
    imageAlt: IMAGE_REGISTRY.SERVICE_GENTS_JODHPURI.alt,
    offerings: [
      'Wedding sherwanis & Bandhgala Jodhpuri suits',
      'Designer kurta pajama & Pathani suits',
      'Nehru jacket sets & Indo-western wear',
      'Party wear & customized men’s suits',
    ],
    whatsappTopic: 'Gents Designer Suits',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Specialized Ladies Designer Blouses',
  'Tailored Gents Designer Suits & Ethnic Wear',
  'Personalized One-on-One Measurements',
  'Fine Embroidery & Clean Seam Finishing',
  'Dedicated Fitting & Consultation in Eluru',
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Separate Specialist Craft',
    description:
      'Dedicated artistry for women’s designer blouses and precision tailoring for men’s suits and ethnic wear.',
    icon: 'gem' as const,
  },
  {
    title: 'Perfect Measurements',
    description:
      'Individual measurement profiles ensure flattering drape, sharp shoulders, and lasting comfort.',
    icon: 'ruler' as const,
  },
  {
    title: 'Creative Design Work',
    description:
      'From scalloped bridal back necks and maggam work to bespoke bandhgala collars and pocket squares.',
    icon: 'palette' as const,
  },
  {
    title: 'Quality Stitching',
    description:
      'Breathable inner linings, clean enclosed seams, neat piping, and reinforced tailoring built to endure.',
    icon: 'scissors' as const,
  },
  {
    title: 'Refined Finishing',
    description:
      'Careful handwork inspection, balanced hems, matched tassels or buttons, and crisp final pressing.',
    icon: 'award' as const,
  },
  {
    title: 'Customer Satisfaction',
    description:
      'Warm boutique care for every family celebration, wedding milestone, and festive occasion in Eluru.',
    icon: 'heart' as const,
  },
];

export const COLOUR_SWATCHES = [
  { name: 'Ivory White', swatch: '#FAF7F2' },
  { name: 'Champagne Gold', swatch: '#D8C19A' },
  { name: 'Warm Beige', swatch: '#E7D8C3' },
  { name: 'Deep Brown', swatch: '#665642' },
  { name: 'Soft Blush', swatch: '#E6C9C1' },
  { name: 'Sage Mint', swatch: '#98A89A' },
  { name: 'Classic Cream', swatch: '#F0E6D6' },
  { name: 'Antique Bronze', swatch: '#8E7354' },
  { name: 'Custom Shade', swatch: '#B3A189' },
];
