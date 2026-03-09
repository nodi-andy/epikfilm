export function buildRobotsTxtBody(siteUrl: string): string {
  const sitemapUrl = new URL("/sitemap-index.xml", siteUrl).href;
  return `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`;
}
