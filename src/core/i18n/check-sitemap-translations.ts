/**
 * Validates that every URL in the sitemap has a translation entry in i18n routes.
 * Run after build with --dist ./dist, or against a running preview with --url <baseUrl>.
 */
import { routes } from "./routes";

type Locale = keyof typeof routes;

export interface CheckResult {
  ok: boolean;
  missing: { url: string; locale: Locale; segment: string }[];
  errors?: string[];
}

const LOC_RE = /<\s*loc\s*>([^<]+)<\/\s*loc\s*>/gi;

function extractLocs(xml: string): string[] {
  const out: string[] = [];
  let m: RegExpExecArray | null = LOC_RE.exec(xml);
  while (m !== null) {
    out.push(m[1].trim());
    m = LOC_RE.exec(xml);
  }
  return out;
}

function getLocaleAndSegment(pathname: string): { locale: Locale; segment: string } | null {
  const path = pathname.replace(/\/$/, "") || "/";
  if (path === "/" || path === "/en") return null;
  const parts = path.slice(1).split("/").filter(Boolean);
  if (parts[0] === "en") {
    if (parts.length < 2) return null;
    return { locale: "en", segment: parts[1] };
  }
  return { locale: "de", segment: parts[0] };
}

async function fetchSitemapUrls(baseUrl: string): Promise<string[]> {
  const indexUrl = new URL("/sitemap-index.xml", baseUrl).href;
  const indexRes = await fetch(indexUrl);
  if (!indexRes.ok) throw new Error(`Failed to fetch sitemap index: ${indexRes.status}`);
  const indexXml = await indexRes.text();
  const sitemapLocs = extractLocs(indexXml);
  const pageUrls: string[] = [];
  for (const loc of sitemapLocs) {
    const res = await fetch(loc);
    if (!res.ok) continue;
    const xml = await res.text();
    pageUrls.push(...extractLocs(xml));
  }
  return pageUrls;
}

async function readSitemapFromDist(distPath: string): Promise<string[]> {
  const path = await import("node:path");
  const fs = await import("node:fs/promises");
  const indexPath = path.join(distPath, "sitemap-index.xml");
  let indexXml: string;
  try {
    indexXml = await fs.readFile(indexPath, "utf-8");
  } catch {
    throw new Error(`Could not read ${indexPath}. Run 'astro build' first.`);
  }
  const sitemapLocs = extractLocs(indexXml);
  const pageUrls: string[] = [];
  for (const loc of sitemapLocs) {
    const u = new URL(loc);
    const name = u.pathname.split("/").pop() || "";
    const filePath = path.join(distPath, name);
    try {
      const xml = await fs.readFile(filePath, "utf-8");
      pageUrls.push(...extractLocs(xml));
    } catch {
      // skip missing sitemap part
    }
  }
  return pageUrls;
}

export async function checkSitemapTranslations(options: {
  baseUrl?: string;
  distPath?: string;
}): Promise<CheckResult> {
  const { baseUrl, distPath } = options;
  const errors: string[] = [];
  if (baseUrl && distPath) {
    errors.push("Provide exactly one of baseUrl or distPath.");
    return { ok: false, missing: [], errors };
  }
  if (!baseUrl && !distPath) {
    errors.push("Provide baseUrl (e.g. http://localhost:4445) or distPath (e.g. ./dist).");
    return { ok: false, missing: [], errors };
  }

  let pageUrls: string[];
  try {
    pageUrls = baseUrl
      ? await fetchSitemapUrls(baseUrl)
      : await readSitemapFromDist(distPath as string);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, missing: [], errors: [msg] };
  }

  // Allow canonical route segments plus redirect-only segments (same locale) so sitemap entries for redirects pass.
  const allowed: Record<Locale, Set<string>> = {
    de: new Set([...Object.values(routes.de), "privacy", "terms"]),
    en: new Set([...Object.values(routes.en), "impressum", "datenschutzerklaerung"]),
  };
  const missing: CheckResult["missing"] = [];

  for (const url of pageUrls) {
    const pathname = new URL(url).pathname;
    const parsed = getLocaleAndSegment(pathname);
    if (!parsed) continue;
    const { locale, segment } = parsed;
    if (!allowed[locale].has(segment)) {
      missing.push({ url, locale, segment });
    }
  }

  return {
    ok: missing.length === 0,
    missing,
    errors: errors.length ? errors : undefined,
  };
}

async function main() {
  const args = process.argv.slice(2);
  let baseUrl: string | undefined;
  let distPath: string | undefined;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--url" && args[i + 1]) {
      baseUrl = args[++i];
    } else if (args[i] === "--dist" && args[i + 1]) {
      distPath = args[++i];
    }
  }
  const result = await checkSitemapTranslations({ baseUrl, distPath });
  if (result.errors?.length) {
    console.error("Error:", result.errors.join(" "));
    process.exit(1);
  }
  if (!result.ok) {
    console.error("Sitemap URLs missing from i18n routes:");
    for (const m of result.missing) {
      console.error(`  ${m.url} (locale: ${m.locale}, segment: ${m.segment})`);
    }
    process.exit(1);
  }
  console.log("All sitemap routes have i18n entries.");
}

if (import.meta.main) {
  main();
}
