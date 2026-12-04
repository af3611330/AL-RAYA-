import type { StructureResolver } from 'sanity/structure';
const single = (S: any, id: string, title: string) => S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id));
export const structure: StructureResolver = (S) => S.list().title('Website').items([
  single(S, 'siteSettings', 'Global settings'), single(S, 'homePage', 'Homepage'), S.divider(),
  S.documentTypeListItem('service').title('Services'), S.documentTypeListItem('post').title('Blog articles'),
  S.documentTypeListItem('testimonial').title('Testimonials'), S.documentTypeListItem('faq').title('FAQ'),
  S.documentTypeListItem('page').title('Pages'), S.documentTypeListItem('navigation').title('Navigation'),
]);
