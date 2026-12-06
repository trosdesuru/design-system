export const SITE_CONFIG = {
  name: "designsystemcn",
  domain: "designsystemcn.vercel.app",
  defaultUrl: "https://designsystemcn.vercel.app",
  brandLogoPath: "/brand/logo.svg",
} as const;

const stripTrailingSlashes = (value: string) => {
  let end = value.length;
  while (end > 0 && value[end - 1] === "/") end--;
  return value.slice(0, end);
};

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL
    ? stripTrailingSlashes(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined) || SITE_CONFIG.defaultUrl;
