#!/usr/bin/env node
/**
 * Build + HTTP smoke test of the standalone Node server (the same entry point
 * the Cloud Run container starts).
 *
 * Env:
 *   SMOKE_PORT  — default 4445
 *   SMOKE_PATHS — comma-separated paths (default "/")
 *   SMOKE_SKIP_BUILD=1 — test the existing dist/ without rebuilding
 */
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

const port = Number(process.env.SMOKE_PORT || 4445);
const paths = (process.env.SMOKE_PATHS || "/")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean)
  .map((p) => (p.startsWith("/") ? p : `/${p}`));

// Build with whichever package manager started this script.
const packageManager = (process.env.npm_config_user_agent || "").startsWith("bun") ? "bun" : "npm";

function run(command) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, { stdio: "inherit", shell: true });
    child.on("error", reject);
    child.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${command} → exit code ${code}`)),
    );
  });
}

async function waitForServer(base, server, attempts = 60) {
  for (let i = 0; i < attempts; i++) {
    if (server.exitCode !== null) {
      throw new Error(`Server exited early with code ${server.exitCode}`);
    }
    try {
      await fetch(`${base}/`, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      // not listening yet
    }
    await sleep(500);
  }
  throw new Error(`Server did not become ready on port ${port}`);
}

if (!process.env.SMOKE_SKIP_BUILD) {
  await run(`${packageManager} run build`);
}

const server = spawn(process.execPath, ["./dist/server/entry.mjs"], {
  stdio: "inherit",
  env: { ...process.env, HOST: "127.0.0.1", PORT: String(port) },
});

const base = `http://127.0.0.1:${port}`;
let failed = false;
try {
  await waitForServer(base, server);
  for (const path of paths) {
    const res = await fetch(`${base}${path}`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) {
      throw new Error(`GET ${path} → ${res.status}`);
    }
    console.log(`OK ${res.status} ${path}`);
  }
} catch (error) {
  failed = true;
  console.error(error instanceof Error ? error.message : error);
} finally {
  server.kill();
}
process.exit(failed ? 1 : 0);
