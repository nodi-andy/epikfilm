import { buildRobotsTxtBody } from "../features/robots/robots";

export const prerender = false;

export function GET({ request }: { request: Request }) {
  const siteUrl = new URL(request.url).origin;
  return new Response(buildRobotsTxtBody(siteUrl), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
