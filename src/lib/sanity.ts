import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import { toHTML } from '@portabletext/to-html';
import { fallbackSettings } from './site';
import type { Loc } from './content';

const projectId = import.meta.env.SANITY_PROJECT_ID;
export const cms = projectId
  ? createClient({ projectId, dataset: import.meta.env.SANITY_DATASET || 'production', apiVersion: import.meta.env.SANITY_API_VERSION || '2025-01-01', useCdn: !import.meta.env.SANITY_READ_TOKEN, token: import.meta.env.SANITY_READ_TOKEN })
  : null;
const builder = cms ? imageUrlBuilder(cms) : null;
export const imgUrl = (src: any, w = 1200) => (builder && src ? builder.image(src).width(w).auto('format').url() : null);
export const richText = (blocks: any) => (blocks ? toHTML(blocks, { components: { types: { image: ({ value }: any) => { const u = imgUrl(value, 900); return u ? `<img src="${u}" alt="${(value.alt || '').replace(/"/g, '&quot;')}" loading="lazy">` : ''; } } } }) : '');

// Every fetch fails soft: no project ID or a network error means the site builds from local content.
async function q<T>(query: string, params: Record<string, unknown> = {}, fallback: T): Promise<T> {
  if (!cms) return fallback;
  try { return (await cms.fetch<T>(query, params)) ?? fallback; } catch (e) { console.warn('[sanity] fetch failed:', (e as Error).message); return fallback; }
}
export const loc = (v: any, l: Loc, fb = ''): string => (v && typeof v === 'object' ? v[l] || v.en || fb : v || fb);

export async function getSettings() {
  const s: any = await q(`*[_type=="siteSettings"][0]`, {}, null);
  const f = fallbackSettings;
  return {
    phones: { whatsappPestCleaning: s?.whatsappNumber || f.phones.whatsappPestCleaning, general: s?.generalPhone || f.phones.general, housemaid: s?.housemaidPhone || f.phones.housemaid },
    social: { facebook: s?.facebookUrl || f.social.facebook, instagram: s?.instagramUrl || f.social.instagram },
    email: s?.email || f.email,
    address: { en: loc(s?.address, 'en') || f.address.en, ar: loc(s?.address, 'ar') || f.address.ar },
    hours: s?.workingHours ? { en: loc(s.workingHours, 'en'), ar: loc(s.workingHours, 'ar') } : null,
    logo: s?.logo ? imgUrl(s.logo, 600) : null,
  };
}
export type Settings = Awaited<ReturnType<typeof getSettings>>;

export const getHomeConfig = () => q<{ hidden?: string[] } | null>(`*[_type=="homePage"][0]{ "hidden": hiddenSections }`, {}, null);
export const getServiceOverrides = () => q<any[]>(`*[_type=="service" && defined(slug.current)]{ "slug": slug.current, name, shortDescription, heroImage, published }`, {}, []);
export const getTestimonials = () => q<any[]>(`*[_type=="testimonial" && permission==true && display==true]|order(_createdAt desc){ name, rating, source, service, text }`, {}, []);
export const getFaqs = () => q<any[]>(`*[_type=="faq"]|order(order asc){ question, answer, "services": services[]->slug.current }`, {}, []);
export const getPosts = (lang: Loc) => q<any[]>(`*[_type=="post" && published==true && language==$lang && defined(slug.current)]|order(date desc){ title, "slug": slug.current, excerpt, date, featured, category, tags, author, image, seoTitle, seoDescription, relatedServices, body }`, { lang }, []);
