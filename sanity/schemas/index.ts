import { defineField as f, defineType as t } from 'sanity';

// Field-level localization: every editable text has an English and an Arabic value.
const localeString = t({ name: 'localeString', title: 'Text (EN / AR)', type: 'object', fields: [f({ name: 'en', title: 'English', type: 'string' }), f({ name: 'ar', title: 'العربية', type: 'string' })] });
const localeText = t({ name: 'localeText', title: 'Long text (EN / AR)', type: 'object', fields: [f({ name: 'en', title: 'English', type: 'text', rows: 4 }), f({ name: 'ar', title: 'العربية', type: 'text', rows: 4 })] });
const seo = t({ name: 'seo', title: 'SEO', type: 'object', fields: [
  f({ name: 'title', type: 'localeString', title: 'SEO title' }), f({ name: 'description', type: 'localeText', title: 'Meta description' }),
  f({ name: 'canonical', type: 'url', title: 'Canonical URL' }), f({ name: 'ogTitle', type: 'localeString', title: 'Open Graph title' }),
  f({ name: 'ogDescription', type: 'localeText', title: 'Open Graph description' }), f({ name: 'ogImage', type: 'image', title: 'Open Graph image' }),
  f({ name: 'noindex', type: 'boolean', title: 'Hide from search engines' })] });
const body = [{ type: 'block' }, { type: 'image', fields: [f({ name: 'alt', type: 'string', title: 'Alt text' })] }];
const slugOf = (source: string) => ({ source, maxLength: 96 });

export const siteSettings = t({ name: 'siteSettings', title: 'Global settings', type: 'document', fields: [
  f({ name: 'companyName', type: 'localeString', title: 'Company name' }), f({ name: 'logo', type: 'image' }), f({ name: 'favicon', type: 'image' }),
  f({ name: 'tagline', type: 'localeString', title: 'Brand tagline' }), f({ name: 'description', type: 'localeText', title: 'Company description' }),
  f({ name: 'whatsappNumber', type: 'string', title: 'WhatsApp number (pest control & cleaning)', description: 'International format, e.g. +97466515586' }),
  f({ name: 'generalPhone', type: 'string', title: 'Main phone' }), f({ name: 'housemaidPhone', type: 'string', title: 'Housemaid phone' }),
  f({ name: 'email', type: 'string' }), f({ name: 'facebookUrl', type: 'url' }), f({ name: 'instagramUrl', type: 'url' }),
  f({ name: 'address', type: 'localeText' }), f({ name: 'workingHours', type: 'localeString', title: 'Working hours' }),
  f({ name: 'ctaLabels', type: 'localeString', title: 'Default CTA label' }), f({ name: 'footerNote', type: 'localeText', title: 'Footer information' })] });

export const homePage = t({ name: 'homePage', title: 'Homepage', type: 'document', fields: [
  f({ name: 'heroHeading', type: 'localeString' }), f({ name: 'heroDescription', type: 'localeText' }), f({ name: 'heroImages', type: 'array', of: [{ type: 'image' }] }),
  f({ name: 'heroCta', type: 'localeString', title: 'Hero CTA label' }),
  f({ name: 'trustItems', type: 'array', title: 'Trust bar items', of: [{ type: 'localeString' }] }),
  f({ name: 'hiddenSections', type: 'array', title: 'Hide sections', description: 'Tick the sections to hide from the homepage.', of: [{ type: 'string' }],
    options: { list: ['trust', 'intro', 'pest', 'drain', 'cleaning', 'care', 'why', 'reviews', 'journey', 'faq'].map((v) => ({ title: v, value: v })), layout: 'grid' } }),
  f({ name: 'seo', type: 'seo' })] });

export const service = t({ name: 'service', title: 'Service', type: 'document', fields: [
  f({ name: 'name', type: 'localeString', title: 'Service name (EN / AR)' }),
  f({ name: 'slug', type: 'slug', options: slugOf('name.en'), description: 'Must match the page path, e.g. pest-control/flying-insects. Changing it will not create new pages.' }),
  f({ name: 'parent', type: 'reference', to: [{ type: 'service' }], title: 'Parent category' }),
  f({ name: 'shortDescription', type: 'localeString' }), f({ name: 'description', type: 'localeText' }),
  f({ name: 'heroImage', type: 'image', options: { hotspot: true }, fields: [f({ name: 'alt', type: 'string' })] }),
  f({ name: 'gallery', type: 'array', of: [{ type: 'image' }] }),
  f({ name: 'benefits', type: 'array', of: [{ type: 'localeString' }] }), f({ name: 'scope', type: 'array', title: 'Service scope', of: [{ type: 'localeString' }] }),
  f({ name: 'cta', type: 'localeString', title: 'CTA label' }), f({ name: 'featured', type: 'boolean' }), f({ name: 'order', type: 'number', title: 'Display order' }),
  f({ name: 'published', type: 'boolean', title: 'Published', initialValue: true, description: 'Untick to remove the page at the next rebuild.' }),
  f({ name: 'seo', type: 'seo' })], preview: { select: { title: 'name.en', subtitle: 'slug.current' } } });

export const post = t({ name: 'post', title: 'Blog article', type: 'document', fields: [
  f({ name: 'language', type: 'string', options: { list: [{ title: 'English', value: 'en' }, { title: 'العربية', value: 'ar' }], layout: 'radio' }, initialValue: 'en', validation: (r) => r.required() }),
  f({ name: 'title', type: 'string', validation: (r) => r.required() }), f({ name: 'slug', type: 'slug', options: slugOf('title'), validation: (r) => r.required() }),
  f({ name: 'excerpt', type: 'text', rows: 3 }), f({ name: 'image', type: 'image', title: 'Featured image', options: { hotspot: true } }),
  f({ name: 'body', type: 'array', title: 'Article content', of: body }), f({ name: 'author', type: 'string' }), f({ name: 'date', type: 'datetime', title: 'Publication date', initialValue: () => new Date().toISOString() }),
  f({ name: 'category', type: 'string', options: { list: ['Pest Control', 'Cleaning', 'Home Care'] } }), f({ name: 'tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
  f({ name: 'relatedServices', type: 'array', of: [{ type: 'string' }], description: 'Service paths, e.g. pest-control/rodent-control' }),
  f({ name: 'featured', type: 'boolean' }), f({ name: 'published', type: 'boolean', title: 'Published (off = draft)', initialValue: false }),
  f({ name: 'seoTitle', type: 'string' }), f({ name: 'seoDescription', type: 'text', rows: 2 })], orderings: [{ title: 'Newest', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }], preview: { select: { title: 'title', subtitle: 'language', media: 'image' } } });

export const testimonial = t({ name: 'testimonial', title: 'Testimonial', type: 'document', fields: [
  f({ name: 'name', type: 'string', title: 'Customer name' }), f({ name: 'text', type: 'localeText', title: 'Review (EN / AR)' }),
  f({ name: 'service', type: 'string', title: 'Service category' }), f({ name: 'rating', type: 'number', validation: (r) => r.min(1).max(5) }), f({ name: 'source', type: 'string', description: 'Where the review came from (verifiable)' }),
  f({ name: 'permission', type: 'boolean', title: 'Customer permission to publish', initialValue: false }), f({ name: 'display', type: 'boolean', title: 'Show on website', initialValue: false })] });

export const faq = t({ name: 'faq', title: 'FAQ', type: 'document', fields: [
  f({ name: 'question', type: 'localeString' }), f({ name: 'answer', type: 'localeText' }),
  f({ name: 'services', type: 'array', title: 'Show on these services (empty = everywhere)', of: [{ type: 'reference', to: [{ type: 'service' }] }] }), f({ name: 'order', type: 'number' })] });

export const page = t({ name: 'page', title: 'Page', type: 'document', fields: [
  f({ name: 'title', type: 'localeString' }), f({ name: 'slug', type: 'slug', options: slugOf('title.en') }), f({ name: 'description', type: 'localeText' }),
  f({ name: 'image', type: 'image' }), f({ name: 'ctaText', type: 'localeString' }), f({ name: 'content', type: 'array', of: body }), f({ name: 'visible', type: 'boolean', initialValue: true }), f({ name: 'seo', type: 'seo' })] });

export const navigation = t({ name: 'navigation', title: 'Navigation', type: 'document', fields: [
  f({ name: 'menu', type: 'string', options: { list: ['header', 'footer'] } }),
  f({ name: 'items', type: 'array', of: [{ type: 'object', fields: [f({ name: 'label', type: 'localeString' }), f({ name: 'href', type: 'string', validation: (r) => r.regex(/^\/[a-z0-9\-/]*$/, { name: 'internal path' }) }), f({ name: 'visible', type: 'boolean', initialValue: true })] }] })] });

export const schemaTypes = [localeString, localeText, seo, siteSettings, homePage, service, post, testimonial, faq, page, navigation];
