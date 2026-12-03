const DEFAULT_SITE_URL = "https://trosdesuru-design-system.vercel.app";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL =
  rawSiteUrl && rawSiteUrl.length > 0
    ? rawSiteUrl.replace(/\/+$/, "")
    : DEFAULT_SITE_URL;
