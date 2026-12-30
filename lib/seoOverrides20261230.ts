import type { SeoOverride } from './seoOverrides20261220';

// Shorter search titles for posts whose own titles ran past 60 characters.
// Posts already on page one keep their wording and only lose the site-name suffix.
const TITLES: Record<string, string> = {

};

export const SEO_OVERRIDES_20261230: Record<string, Partial<SeoOverride>> = {
  ...Object.fromEntries(Object.entries(TITLES).map(([slug, title]) => [slug, { title }])),
};
