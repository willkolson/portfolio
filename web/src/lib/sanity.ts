import { sanityClient } from 'sanity:client';

// ---------- Types ----------
export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface SiteSettings {
  name?: string;
  headline?: string;
  bio?: string;
  location?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  headshot?: { url?: string; alt?: string };
  resumeUrl?: string;
  seo?: SeoFields;
}

// ---------- Shared projections ----------
const seoProjection = `seo{ metaTitle, metaDescription, noIndex, "ogImage": ogImage.asset->url }`;

// ---------- Queries ----------
export const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  name, headline, bio, location, email, linkedin, github,
  "headshot": { "url": headshot.asset->url, "alt": headshot.alt },
  "resumeUrl": resume.asset->url,
  ${seoProjection}
}`;

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await sanityClient.fetch<SiteSettings | null>(siteSettingsQuery);
  return data ?? {};
}
