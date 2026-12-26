/**
 * CENTRAL BOUTIQUE CONFIGURATION
 * Update contact numbers, location, logo path, or Instagram URL here.
 */
export const BOUTIQUE_CONFIG = {
  brandName: 'JAYA VIJAYA',
  brandTitle: 'Jaya Vijaya',
  businessFullName: 'Jaya Vijaya Designer Suit Maker',
  businessLabel: 'Ladies Designer Blouses & Gents Designer Suits',
  logoPath: '/images/jv-emblem-transparent.png',
  tagline: 'Elegance in Every Detail · Designed for Timeless Style',
  phoneDisplay: '9494511011',
  phoneHref: 'tel:+919494511011',
  whatsappNumber: '919490483834',
  whatsappDisplay: '9490483834',
  address: 'Eluru, Andhra Pradesh, India',
  addressDisplay: 'Eluru',
  instagramUrl: '',
  instagramDisplay: 'Available on request',
  hoursNote:
    'Available for custom ladies blouse and gents suit consultations and fitting appointments in Eluru.',
};

export function hasConfiguredAddress(): boolean {
  return BOUTIQUE_CONFIG.address.trim().length > 0;
}

export function hasConfiguredInstagram(): boolean {
  return (
    BOUTIQUE_CONFIG.instagramUrl.trim().startsWith('http://') ||
    BOUTIQUE_CONFIG.instagramUrl.trim().startsWith('https://')
  );
}

export function buildWhatsAppUrl(message: string): string {
  const digits = BOUTIQUE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildGeneralEnquiryMessage(context?: string): string {
  if (context) {
    return `Hello Jaya Vijaya Boutique, I would like to enquire about ${context}. Please share customization details, design guidance, and appointment availability.`;
  }
  return `Hello Jaya Vijaya Boutique, I would like to enquire about your Ladies Designer Blouses and Gents Designer Suits tailoring services.`;
}

export function buildLadiesEnquiryMessage(params: {
  name: string;
  phone: string;
  blouseDesign: string;
  blouseType: string;
  preferredColour: string;
  requirements: string;
}): string {
  return [
    `Hello Jaya Vijaya Boutique,`,
    ``,
    `LADIES – DESIGNER BLOUSE ENQUIRY`,
    `Customer Name: ${params.name}`,
    `Phone Number: ${params.phone}`,
    `Blouse Design: ${params.blouseDesign}`,
    `Blouse Type: ${params.blouseType}`,
    `Preferred Colour: ${params.preferredColour}`,
    `Design Requirements: ${params.requirements}`,
    ``,
    `Please share embroidery guidance, stitching timeline, and measurement details.`,
  ].join('\n');
}

export function buildGentsEnquiryMessage(params: {
  name: string;
  phone: string;
  suitType: string;
  preferredColour: string;
  fabricPreference: string;
  requirements: string;
}): string {
  return [
    `Hello Jaya Vijaya Boutique,`,
    ``,
    `GENTS – DESIGNER SUIT ENQUIRY`,
    `Customer Name: ${params.name}`,
    `Phone Number: ${params.phone}`,
    `Suit Type: ${params.suitType}`,
    `Preferred Colour: ${params.preferredColour}`,
    `Fabric Preference: ${params.fabricPreference}`,
    `Design Requirements: ${params.requirements}`,
    ``,
    `Please share tailoring timeline, fabric options, and fitting appointment details.`,
  ].join('\n');
}

export function buildCustomBriefMessage(params: {
  audience: 'Ladies' | 'Gents';
  primaryStyle: string;
  secondaryDetail: string;
  sleeveStyle: string;
  fabric: string;
  colour: string;
  embroidery: string;
}): string {
  if (params.audience === 'Ladies') {
    return [
      `Hello Jaya Vijaya Boutique,`,
      ``,
      `LADIES – CUSTOM BLOUSE BRIEF`,
      `Blouse Type: ${params.primaryStyle}`,
      `Neckline Design: ${params.secondaryDetail}`,
      `Sleeve Pattern: ${params.sleeveStyle}`,
      `Fabric Preference: ${params.fabric}`,
      `Colour Preference: ${params.colour}`,
      `Work / Embroidery: ${params.embroidery}`,
      ``,
      `Please guide me with design suggestions and measurement consultation.`,
    ].join('\n');
  }

  return [
    `Hello Jaya Vijaya Boutique,`,
    ``,
    `GENTS – CUSTOM SUIT BRIEF`,
    `Suit Type: ${params.primaryStyle}`,
    `Collar / Jacket Style: ${params.secondaryDetail}`,
    `Sleeve Cut: ${params.sleeveStyle}`,
    `Fabric Preference: ${params.fabric}`,
    `Colour Preference: ${params.colour}`,
    `Detailing / Work: ${params.embroidery}`,
    ``,
    `Please guide me with fabric options, timeline, and fitting appointment.`,
  ].join('\n');
}

export function buildMapsEmbedUrl(address: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function buildMapsDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
