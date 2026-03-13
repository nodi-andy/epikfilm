import { requireEnv } from "./env";

export const projectName = requireEnv("PUBLIC_PROJECT_NAME");
export const siteUrl = requireEnv("SITE_URL");
