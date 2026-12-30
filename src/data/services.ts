export type PrimaryCategoryId = 'hair-care' | 'skin-care' | 'makeup' | 'bridal-services';

export interface PrimaryCategoryCard {
  id: PrimaryCategoryId;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  featuredServices: string[];
  linkedGroupIds: string[];
}

export interface ServiceItem {
  name: string;
  note?: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  primaryCategory: PrimaryCategoryId;
  description: string;
  disclaimer?: string;
  services: ServiceItem[];
}

export const PRIMARY_CATEGORIES: PrimaryCategoryCard[] = [
  {
    id: 'hair-care',
    title: 'Hair Care',
    eyebrow: 'Cuts · Spa · Henna · Styling',
    description:
      'Precision haircuts, smoothing curls and straightening, nourishing henna rituals, scalp care, and relaxing head massages.',
    image: '/images/service-hair-care.webp',
    imageAlt: 'Smooth, glossy dark hair styled in soft waves at Latha Beauty Makeover',
    featuredServices: ['Hair Spa', 'Layer Cut', 'Feather Cut', 'Oil Henna', 'Cool Oil Massage'],
    linkedGroupIds: ['henna-hair-treatments', 'haircuts', 'hair-services', 'head-massage'],
  },
  {
    id: 'skin-care',
    title: 'Skin Care',
    eyebrow: 'Facials · Grooming · Waxing · Mani-Pedi',
    description:
      'Targeted facials, D-Tan brightening rituals, eyebrow shaping, gentle waxing, manicure, and restorative pedicure care.',
    image: '/images/service-skin-care.webp',
    imageAlt: 'Calm hydrating facial glow treatment in a warm ivory beauty suite',
    featuredServices: [
      'Korean Glass Skin Facial',
      'O3+ Brightening Facial',
      'Hydra Facial',
      'Raga D-Tan',
      'Spa Pedicure',
    ],
    linkedGroupIds: [
      'eyebrow-face-grooming',
      'facials-skin-treatments',
      'waxing',
      'manicure',
      'pedicure',
      'other-skin-services',
    ],
  },
  {
    id: 'makeup',
    title: 'Makeup',
    eyebrow: 'Glam · Occasion · Editorial',
    description:
      'Refined occasion and soft-glam makeup tailored to your skin tone, outfit, and lighting for timeless photographs.',
    image: '/images/service-makeup.webp',
    imageAlt: 'Radiant soft-glam Indian makeup portrait in warm studio light',
    featuredServices: ['Glam Makeup', 'Bridal Makeup', 'Eye Brows', 'Hair Curls', 'Wedding Glow Brightening'],
    linkedGroupIds: ['makeup-signature'],
  },
  {
    id: 'bridal-services',
    title: 'Bridal Services',
    eyebrow: 'Bridal Glow · Mehandi · Jewellery & Saree Look',
    description:
      'Complete South Indian bridal beauty preparation featuring pre-bridal radiance facials, bridal mehandi, and signature bridal makeovers.',
    image: '/images/bridal-hero-portrait.webp',
    imageAlt: 'South Indian bride in silk saree with temple jewellery and jasmine flowers',
    featuredServices: [
      'Bridal Makeup',
      'Bridal Mehandi',
      'Lotus Herbal Bridal Facial',
      'Wedding Glow Brightening',
      'Full Hand Mehandi',
    ],
    linkedGroupIds: ['bridal-signature', 'mehandi'],
  },
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'eyebrow-face-grooming',
    title: 'Eyebrow & Face Grooming',
    primaryCategory: 'skin-care',
    description: 'Clean, attentive facial grooming for everyday polish and neat definition.',
    services: [
      { name: 'Eye Brows' },
      { name: 'Upper Lip' },
      { name: 'Face Wax' },
    ],
  },
  {
    id: 'facials-skin-treatments',
    title: 'Facials & Skin Treatments',
    primaryCategory: 'skin-care',
    description:
      'Curated clean-ups, D-Tan treatments, fruit and botanical facials, hydration rituals, and bridal glow facials.',
    services: [
      { name: 'Raga D-Tan' },
      { name: 'Tan Pack' },
      { name: 'Clean Up' },
      { name: 'D-Tan Facial' },
      { name: 'Pimple Facial' },
      { name: 'Fair Whitening Facial' },
      { name: 'Fruit Facial' },
      { name: 'Red Wine Facial' },
      { name: 'Gold Facial' },
      { name: 'Korean Glass Skin Facial' },
      { name: 'Wedding Glow Brightening' },
      { name: 'Algae Balance Pure Brightening Facial' },
      { name: 'O3+ Brightening Facial' },
      { name: 'Lotus Herbal Bridal Facial' },
      { name: 'Hydra Skin Hydrating Facial' },
      { name: 'Hydra Facial' },
      { name: 'Diamond Facial' },
    ],
  },
  {
    id: 'other-skin-services',
    title: 'Other Listed Skin Services',
    primaryCategory: 'skin-care',
    description:
      'Special-request grooming services offered with personal studio consultation.',
    disclaimer:
      'Enquire directly via WhatsApp or at the studio for service details and personal consultation prior to booking.',
    services: [
      { name: 'Warts Remove' },
      { name: 'Mole Remove' },
      { name: 'Ear Piercing (Gunshot)' },
    ],
  },
  {
    id: 'waxing',
    title: 'Waxing & Threading',
    primaryCategory: 'skin-care',
    description: 'Smooth skin care using gentle wax options and classic threading.',
    services: [
      { name: 'Face Wax Normal' },
      { name: 'Bean Wax' },
      { name: 'Threading' },
      { name: 'Under Arms Wax' },
      { name: 'Full Hand Wax' },
      { name: 'Leg Wax' },
      { name: 'Tan Remove Wax' },
    ],
  },
  {
    id: 'henna-hair-treatments',
    title: 'Henna & Hair Treatments',
    primaryCategory: 'hair-care',
    description: 'Herbal henna conditioning, hair fall spas, and targeted scalp treatments.',
    services: [
      { name: 'Oil Henna' },
      { name: 'Black Henna' },
      { name: 'Red Henna' },
      { name: 'Hair Spa' },
      { name: 'Hair Fall Control Spa' },
      { name: 'Dandruff Spa' },
      { name: 'Dandruff Scrub' },
      { name: 'Dandruff Treatment High Frequency' },
    ],
  },
  {
    id: 'haircuts',
    title: 'Haircuts',
    primaryCategory: 'hair-care',
    description: 'Classic and layered cuts shaped for natural movement and easy daily styling.',
    services: [
      { name: 'Straight Cut' },
      { name: 'U Cut' },
      { name: 'Deep U Cut' },
      { name: 'Layer Cut' },
      { name: 'Step Cut' },
      { name: 'Multi Layer Cut' },
      { name: 'Feather Cut' },
    ],
  },
  {
    id: 'hair-services',
    title: 'Hair Services',
    primaryCategory: 'hair-care',
    description: 'Specialty cuts and heat styling for polished everyday and festive looks.',
    services: [
      { name: 'Baby Cut' },
      { name: 'Fork Front' },
      { name: 'Hair Straightening' },
      { name: 'Hair Curls' },
    ],
  },
  {
    id: 'pedicure',
    title: 'Pedicure',
    primaryCategory: 'skin-care',
    description: 'Soothing foot care, cuticle grooming, and relaxing spa pedicure sessions.',
    services: [
      { name: 'Normal Pedicure' },
      { name: 'Gel Pedicure with Para' },
      { name: 'Spa Pedicure' },
    ],
  },
  {
    id: 'manicure',
    title: 'Manicure',
    primaryCategory: 'skin-care',
    description: 'Neat nail shaping, hand care, and tan removal treatments.',
    services: [
      { name: 'Hands Manicure' },
      { name: 'Hands Tan Remove' },
    ],
  },
  {
    id: 'head-massage',
    title: 'Head Massage',
    primaryCategory: 'hair-care',
    description: 'Calming scalp and oil massages to ease tension and nourish hair roots.',
    services: [
      { name: 'Cool Oil Massage' },
      { name: 'Head Oil Massage (Hour)' },
      { name: 'Roller Massage' },
    ],
  },
  {
    id: 'mehandi',
    title: 'Mehandi',
    primaryCategory: 'bridal-services',
    description: 'Traditional henna artistry for festivals, celebrations, and weddings.',
    services: [
      { name: 'Half Hand Mehandi' },
      { name: 'Full Hand Mehandi' },
      { name: 'Bridal Mehandi' },
    ],
  },
  {
    id: 'makeup-signature',
    title: 'Makeup & Occasion Looks',
    primaryCategory: 'makeup',
    description: 'Soft-glam, festive, and special event makeup tailored in consultation.',
    services: [
      { name: 'Glam Makeup' },
      { name: 'Bridal Makeup' },
      { name: 'Party & Event Makeup Enquiry' },
    ],
  },
  {
    id: 'bridal-signature',
    title: 'Bridal Beauty Services',
    primaryCategory: 'bridal-services',
    description:
      'Dedicated bridal beauty appointments covering bridal makeup, glow facials, and traditional bridal mehandi.',
    services: [
      { name: 'Bridal Makeup' },
      { name: 'Lotus Herbal Bridal Facial' },
      { name: 'Wedding Glow Brightening' },
      { name: 'Bridal Mehandi' },
    ],
  },
];

export const ALL_SERVICE_NAMES_BY_CATEGORY: Record<string, string[]> = {
  'Hair Care': [
    'Oil Henna',
    'Black Henna',
    'Red Henna',
    'Hair Spa',
    'Hair Fall Control Spa',
    'Dandruff Spa',
    'Dandruff Scrub',
    'Dandruff Treatment High Frequency',
    'Straight Cut',
    'U Cut',
    'Deep U Cut',
    'Layer Cut',
    'Step Cut',
    'Multi Layer Cut',
    'Feather Cut',
    'Baby Cut',
    'Fork Front',
    'Hair Straightening',
    'Hair Curls',
    'Cool Oil Massage',
    'Head Oil Massage (Hour)',
    'Roller Massage',
  ],
  'Skin Care': [
    'Eye Brows',
    'Upper Lip',
    'Face Wax',
    'Raga D-Tan',
    'Tan Pack',
    'Clean Up',
    'D-Tan Facial',
    'Pimple Facial',
    'Fair Whitening Facial',
    'Fruit Facial',
    'Red Wine Facial',
    'Gold Facial',
    'Korean Glass Skin Facial',
    'Wedding Glow Brightening',
    'Algae Balance Pure Brightening Facial',
    'O3+ Brightening Facial',
    'Lotus Herbal Bridal Facial',
    'Hydra Skin Hydrating Facial',
    'Hydra Facial',
    'Diamond Facial',
    'Warts Remove',
    'Mole Remove',
    'Ear Piercing (Gunshot)',
    'Face Wax Normal',
    'Bean Wax',
    'Threading',
    'Under Arms Wax',
    'Full Hand Wax',
    'Leg Wax',
    'Tan Remove Wax',
    'Normal Pedicure',
    'Gel Pedicure with Para',
    'Spa Pedicure',
    'Hands Manicure',
    'Hands Tan Remove',
  ],
  Makeup: ['Bridal Makeup', 'Glam Makeup', 'Party & Event Makeup Enquiry'],
  'Bridal Services': [
    'Bridal Makeup',
    'Bridal Mehandi',
    'Full Hand Mehandi',
    'Half Hand Mehandi',
    'Lotus Herbal Bridal Facial',
    'Wedding Glow Brightening',
  ],
};
