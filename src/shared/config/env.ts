export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://suruestudio.com";

export const SITE_CONFIG = {
  name: "designsystemcn",
  domain: "suruestudio.com",
  url: SITE_URL,
  brandLogoPath: "/brand/logo.svg",
  description:
    "Sistema de diseño modular gobernado por tokens CSS y distribuido mediante shadcn registry.",
  author: {
    name: "Eduard Hernández",
    linkedinUrl: "https://www.linkedin.com/in/eduard-hernandez-ventos/",
  },
} as const;
