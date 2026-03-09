import { expect, test } from "bun:test";
import { buildRobotsTxtBody } from "./robots";

test("buildRobotsTxtBody includes User-agent and Allow", () => {
  const body = buildRobotsTxtBody("https://example.com");
  expect(body).toContain("User-agent: *");
  expect(body).toContain("Allow: /");
});

test("buildRobotsTxtBody includes Sitemap with correct origin", () => {
  const body = buildRobotsTxtBody("https://mysite.com");
  expect(body).toContain("Sitemap: https://mysite.com/sitemap-index.xml");
});
