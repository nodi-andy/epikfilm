/**
 * Extend Worker Env with preview gate secret.
 * Set by deploy script for preview workers only (wrangler secret put ASTRAL_PREVIEW).
 */
declare global {
  interface Env {
    ASTRAL_PREVIEW?: string;
  }
}

export {};
