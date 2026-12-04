// Fallbacks used until the Sanity "siteSettings" document is filled in (all editable in the CMS).
// Only details supplied by the owner appear here.
export const fallbackSettings = {
  name: { en: 'AL RAYA', ar: 'الراية' },
  tagline: { en: 'Cleaner Spaces. Safer Living.', ar: 'بيئات أنظف. حياة أكثر أمانًا.' },
  phones: { whatsappPestCleaning: '+97466515586', general: '+97474777140', housemaid: '+97466887685' },
  social: { facebook: 'https://www.facebook.com/ALRAYAQR/', instagram: 'https://www.instagram.com/alrayaqr/' },
  email: 'alrayacleaningpestcontrol@gmail.com',
  address: {
    en: 'Al Aziziyah, Street 431, Zone 55, Building 32, Doha, Qatar',
    ar: 'العزيزية، شارع 431، منطقة 55، مبنى 32، الدوحة، قطر',
  },
};

export type ServiceArea = 'pest' | 'cleaning' | 'housemaid';

export function contactFor(area: ServiceArea) {
  const p = fallbackSettings.phones;
  return area === 'housemaid' ? p.housemaid : p.whatsappPestCleaning;
}
export function whatsappLink(number: string, message?: string) {
  const n = number.replace(/[^\d]/g, '');
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
export const telLink = (number: string) => `tel:${number.replace(/[^\d+]/g, '')}`;
