import { requireEnv } from "./env";

export const projectName = requireEnv("PROJECT_NAME");
export const siteUrl = requireEnv("SITE_URL");
