/**
 * Build-time env helper. Reads from import.meta.env only (Vite inlines at build).
 * Use for required build-time vars (e.g. PUBLIC_PROJECT_NAME). Throw if missing.
 */
export function requireEnv(name: string): string {
  const value = (import.meta as unknown as { env: Record<string, string | undefined> }).env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
