export const SITE_URL = 'https://perfume-seven-rosy.vercel.app';

export const SEO_DEFAULTS = {
  siteName: 'Kundaroma',
  title: 'Kundaroma – Luxury Perfumes & Attars | Sushmitha Saligrama',
  description:
    'We capture emotions in a bottle, transforming the soul of the coast into fragrances that linger beyond the senses. Shop Kadal Eau De Perfum 50ml by Sushmitha Saligrama.',
  defaultOgImage: `${SITE_URL}/assets/og-image.jpg`,
  founderOgImage: `${SITE_URL}/assets/og-founder.jpg`,
  bottleImage: `${SITE_URL}/assets/bottle-kadal.png`,
  locale: 'en_IN',
};

export function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}
