/**
 * Shared helper for required env. Other env/config files per feature use this to parse their vars.
 */
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
