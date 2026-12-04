import { services, sectors, type Loc } from './content';
import { getServiceOverrides } from './sanity';

/** Neutral (language-free) slugs for every static page. Both languages share the same slugs. */
export const staticSlugs = ['about', 'contact', 'blog', ...Object.keys(sectors)];

export async function serviceSlugs(): Promise<string[]> {
  const ov = await getServiceOverrides();
  const hidden = new Set(ov.filter((o) => o.published === false).map((o) => o.slug));
  return services.map((s) => s.slug).filter((s) => !hidden.has(s));
}
export async function allSlugs() { return [...staticSlugs, ...(await serviceSlugs())]; }
export const canon = (p: string, l: Loc) => (l === 'ar' ? (p === '/' ? '/ar' : `/ar${p}`) : p);
