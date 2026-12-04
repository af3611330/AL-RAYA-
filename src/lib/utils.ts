import type { Loc, Area } from './content';
import type { Settings } from './sanity';
import { whatsappLink } from './site';

export const numberFor = (s: Settings, area: Area) => (area === 'housemaid' ? s.phones.housemaid : s.phones.whatsappPestCleaning);
export function waHref(s: Settings, area: Area, l: Loc, serviceName?: string) {
  const base = l === 'ar' ? 'مرحبًا الراية، أود حجز خدمة' : "Hello AL RAYA, I'd like to book a service";
  return whatsappLink(numberFor(s, area), serviceName ? `${base}: ${serviceName}` : base);
}
export const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, '')}`;
export const display = (n: string) => n.replace(/^\+974(\d{4})(\d{4})$/, '+974 $1 $2');
