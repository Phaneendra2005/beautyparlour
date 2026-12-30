export const BUSINESS = {
  name: 'Latha Beauty Makeover',
  shortBrand: 'Latha',
  subBrand: 'Beauty Makeover',
  tagline: 'Your Beauty. Your Confidence. Your Signature.',
  phoneDisplay: '+91 8074 247 909',
  phoneHref: 'tel:+918074247909',
  whatsappNumber: '918074247909',
  whatsappBaseUrl: 'https://wa.me/918074247909',
  instagramHandle: '@lathareddy45',
  instagramUrl: 'https://www.instagram.com/lathareddy45/',
  address:
    "Main Road, opposite the Municipal High School, NGO's Colony, Lalitanagar, Nandyala, Andhra Pradesh 518502, India.",
  city: 'Nandyala',
  state: 'Andhra Pradesh',
  country: 'India',
  latitude: 15.4686612,
  longitude: 78.4865832,
  mapsQueryUrl:
    'https://www.google.com/maps/place/Latha+beauty+parlor+%26+Makeover/@15.4686612,78.4865832,17z/data=!3m1!4b1!4m6!3m5!1s0x3bb453affef7adaf:0xf2de0fce7549bc38!8m2!3d15.4686612!4d78.4865832!16s%2Fg%2F11z_z6ddb7?hl=en-IN&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildServiceEnquiryUrl(serviceName: string, categoryTitle?: string): string {
  const categoryLine = categoryTitle ? ` (${categoryTitle})` : '';
  const msg = `Hello Latha Beauty Makeover,\n\nI would like to enquire about "${serviceName}"${categoryLine}.\n\nPlease share available appointment slots and details.\n\nThank you.`;
  return buildWhatsAppUrl(msg);
}

export function buildGeneralEnquiryUrl(topic?: string): string {
  const subject = topic ? ` regarding ${topic}` : '';
  const msg = `Hello Latha Beauty Makeover,\n\nI would like to enquire about booking an appointment${subject}.\n\nPlease let me know your availability.\n\nThank you.`;
  return buildWhatsAppUrl(msg);
}

export interface BookingFormPayload {
  name: string;
  phone: string;
  category: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

export function buildAppointmentWhatsAppUrl(payload: BookingFormPayload): string {
  const lines = [
    'Hello Latha Beauty Makeover,',
    '',
    'I would like to enquire about an appointment.',
    '',
    `Name: ${payload.name.trim()}`,
    `Contact: ${payload.phone.trim()}`,
    `Category: ${payload.category}`,
    `Service: ${payload.service}`,
    `Preferred Date: ${payload.date}`,
    `Preferred Time: ${payload.time}`,
    `Message: ${payload.message.trim() || 'N/A'}`,
    '',
    'Please let me know the availability.',
    '',
    'Thank you.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
