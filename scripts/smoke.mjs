#!/usr/bin/env bun
/**
 * Build + local preview HTTP smoke for Cloudflare Worker sites.
 *
 * Wrangler's public proxy port can accept TCP but never answer in some
 * sandboxes; the inner userWorker URL (from debug logs) remains healthy.
 * We prefer that URL when present, with short fetch timeouts so CI never hangs.
 *
 * Env:
 *   SMOKE_PORT — default 4321
 *   SMOKE_PATHS — comma-separated paths (default "/")
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";

const port = Number(process.env.SMOKE_PORT || 4321);
const paths = (process.env.SMOKE_PATHS || "/")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean)
  .map((p) => (p.startsWith("/") ? p : `/${p}`));

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const scripts = pkg.scripts ?? {};

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", shell: true });
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(" ")} → ${code}`)),
    );
  });
}

function killTree(child) {
  if (!child.pid) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    try {
      child.kill("SIGTERM");
    } catch {
      // already gone
    }
  }
}

async function fetchWithTimeout(url, headers = {}, ms = 5000) {
  return fetch(url, {
    headers,
    signal: AbortSignal.timeout(ms),
  });
}

/**
 * Start wrangler with debug logs and resolve the reachable base URL.
 * Prefers the inner userWorker port when the public proxy is stuck.
 */
function startWorkerPreview() {
  let log = "";
  const child = spawn(
    "bun",
    [
      "x",
      "wrangler",
      "dev",
      "--config",
      "dist/server/wrangler.json",
      "--ip",
      "127.0.0.1",
      "--port",
      String(port),
      "--log-level",
      "debug",
    ],
    {
      stdio: ["ignore", "pipe", "pipe"],
      shell: false,
      detached: true,
      env: { ...process.env },
    },
  );

  const onChunk = (buf) => {
    const text = buf.toString();
    log += text;
    process.stdout.write(text);
  };
  child.stdout?.on("data", onChunk);
  child.stderr?.on("data", onChunk);

  return { child, getLog: () => log };
}

function parseWorkerEndpoint(log) {
  const portMatch = log.match(/userWorkerUrl"\s*:\s*\{[^}]*"port"\s*:\s*"(\d+)"/);
  const secretMatch = log.match(/MF-Proxy-Shared-Secret"\s*:\s*"([^"]+)"/);
  if (portMatch) {
    return {
      base: `http://127.0.0.1:${portMatch[1]}`,
      headers: secretMatch ? { "MF-Proxy-Shared-Secret": secretMatch[1] } : {},
    };
  }
  if (/Ready on http:\/\/127\.0\.0\.1:\d+/.test(log)) {
    return { base: `http://127.0.0.1:${port}`, headers: {} };
  }
  return null;
}

async function waitForEndpoint(getLog, attempts = 120) {
  for (let i = 0; i < attempts; i++) {
    const endpoint = parseWorkerEndpoint(getLog());
    if (endpoint) {
      try {
        const res = await fetchWithTimeout(`${endpoint.base}/`, endpoint.headers);
        if (res.ok || (res.status >= 200 && res.status < 500)) {
          return endpoint;
        }
      } catch {
        // proxy/public port may hang; keep waiting for inner URL
      }
    }
    await Bun.sleep(500);
  }
  throw new Error(`Server did not become ready on port ${port}`);
}

await run("bun", ["run", "build"]);

if (!scripts.preview) {
  console.log("No preview script — build-only smoke OK");
  process.exit(0);
}

// Match preview's strip step before wrangler starts.
await run("bun", ["scripts/strip-wrangler-legacy-env.mjs"]);

const { child: preview, getLog } = startWorkerPreview();

try {
  const endpoint = await waitForEndpoint(getLog);
  for (const path of paths) {
    const url = `${endpoint.base}${path}`;
    const res = await fetchWithTimeout(url, endpoint.headers);
    if (!res.ok) {
      throw new Error(`GET ${url} → ${res.status}`);
    }
    console.log(`OK ${res.status} ${path}`);
  }
} finally {
  killTree(preview);
  await Bun.sleep(300);
  try {
    if (preview.pid) process.kill(-preview.pid, "SIGKILL");
  } catch {
    try {
      preview.kill("SIGKILL");
    } catch {
      // already gone
    }
  }
}
