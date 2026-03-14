import { defineMiddleware } from "astro:middleware";

/**
 * Preview gate: when the worker has ASTRAL_PREVIEW binding (preview deployments only),
 * require the X-Astral-Preview header so only the Astral proxy can reach this worker.
 * Production workers and local dev have no binding → no gate.
 * Uses dynamic import so Node prerender (prerenderEnvironment: "node") can load this file without resolving cloudflare:workers.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  let secret: string | undefined;
  try {
    const { env } = await import("cloudflare:workers");
    secret = (env as Env).ASTRAL_PREVIEW;
  } catch {
    secret = undefined;
  }
  if (!secret) return next();

  const header = context.request.headers.get("X-Astral-Preview");
  if (header !== secret) {
    return new Response("Unauthorized", { status: 401 });
  }

  return next();
});
