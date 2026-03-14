import { defineMiddleware } from "astro:middleware";
import { env } from "cloudflare:workers";

/**
 * Preview gate: when the worker has ASTRAL_PREVIEW binding (preview deployments only),
 * require the X-Astral-Preview header so only the Astral proxy can reach this worker.
 * Production workers and local dev have no binding → no gate.
 * Astro 6 + Cloudflare: use env from cloudflare:workers (no longer context.locals.runtime.env).
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const secret = env.ASTRAL_PREVIEW;
  if (!secret) return next();

  const header = context.request.headers.get("X-Astral-Preview");
  if (header !== secret) {
    return new Response("Unauthorized", { status: 401 });
  }

  return next();
});
