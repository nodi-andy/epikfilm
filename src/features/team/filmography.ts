/**
 * Parse filmography string: blocks separated by "----" (safe delimiter; "---" would end frontmatter),
 * each block is 3 lines (year, title, details) or 1–2 lines (section header).
 */
type FilmographyBlock =
  | { type: "entry"; year: string; title: string; details: string }
  | { type: "header"; text: string };

export function parseFilmography(raw: string | undefined): FilmographyBlock[] {
  if (!raw || !raw.trim()) return [];
  const blocks = raw
    .split(/\n----\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  const result: FilmographyBlock[] = [];
  for (const block of blocks) {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length >= 3) {
      result.push({
        type: "entry",
        year: lines[0] ?? "",
        title: lines[1] ?? "",
        details: lines.slice(2).join(" "),
      });
    } else if (lines.length === 2) {
      result.push({
        type: "entry",
        year: lines[0] ?? "",
        title: lines[1] ?? "",
        details: "",
      });
    } else if (lines.length === 1) {
      result.push({ type: "header", text: lines[0] ?? "" });
    }
  }
  return result;
}
