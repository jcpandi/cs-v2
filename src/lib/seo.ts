/**
 * PLACEHOLDER: the live domain. Set NEXT_PUBLIC_SITE_URL (e.g. https://www.csseptic.com) before launch;
 * the canonical link, Open Graph URLs and the business schema all read it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** The site stays out of search results until NEXT_PUBLIC_SITE_INDEX is "true" (it is a preview for now). */
export const INDEXABLE = process.env.NEXT_PUBLIC_SITE_INDEX === "true";
