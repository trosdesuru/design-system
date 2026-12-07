export type EnvironmentId = "production" | "staging" | "preview";

export const DEFAULT_RELEASE_ID = "release-2026.12";

export const LATENCY_BY_ENV: Record<EnvironmentId, string> = {
  production: "18 ms",
  staging: "24 ms",
  preview: "31 ms",
};

export const SHOWCASE_STACK_SUMMARY =
  "Tabs · Select · StatCard · Input · Button · Badge · Dialog";
