#!/usr/bin/env bun
/**
 * Simple static-site smoke: build, start `preview` (or PORT), GET key pages.
 * Used by CI and agents — keep identical across customer sites.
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

async function waitForServer(url, attempts = 120) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok || (res.status >= 200 && res.status < 500)) return;
    } catch {
      // not up yet
    }
    await Bun.sleep(500);
  }
  throw new Error(`Server did not become ready at ${url}`);
}

await run("bun", ["run", "build"]);

if (!scripts.preview) {
  console.log("No preview script — build-only smoke OK");
  process.exit(0);
}

const preview = spawn("bun", ["run", "preview"], {
  stdio: "inherit",
  shell: true,
  env: { ...process.env },
});

const base = `http://127.0.0.1:${port}`;
try {
  await waitForServer(base);
  for (const path of paths) {
    const url = `${base}${path}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`GET ${url} → ${res.status}`);
    }
    console.log(`OK ${res.status} ${path}`);
  }
} finally {
  preview.kill("SIGTERM");
  await Bun.sleep(300);
  try {
    preview.kill("SIGKILL");
  } catch {
    // already gone
  }
}
