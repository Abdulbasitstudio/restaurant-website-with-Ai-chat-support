// Small RAG pipeline: chunk by heading, rank with BM25, add embeddings when a key is set.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { catalogue } from "./data.ts";
import { sites, type SiteId } from "./sites.ts";

export type Chunk = { doc: string; heading: string; text: string };

export function split(markdown: string, fallback: string): Chunk[] {
  const doc = markdown.match(/^# (.+)$/m)?.[1] ?? fallback;
  return markdown.replace(/^# .+$/m, "").split(/^## /m).map(s => s.trim()).filter(Boolean)
    .map(s => { const [heading, ...body] = s.split("\n"); return { doc, heading, text: body.join("\n").trim() }; });
}

export async function loadDocuments(site: SiteId) {
  const dir = path.join(process.cwd(), "content", site);
  const files = (await readdir(dir)).filter(f => f.endsWith(".md")).sort();
  const docs = await Promise.all(files.map(f => readFile(path.join(dir, f), "utf8")));
  return [`# ${sites[site].catalogueTitle}\n\n${catalogue(site)}`, ...docs];
}

export async function loadChunks(site: SiteId) {
  return (await loadDocuments(site)).flatMap(d => split(d, site));
}

const stop = new Set("a an and are at be can do does for from have how i in is it my of on or the to what when which with you your much many".split(" "));
const tokens = (s: string) => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
  .filter(t => !stop.has(t)).map(t => t.length > 3 ? t.replace(/s$/, "") : t);

export function bm25(query: string, chunks: Chunk[]): number[] {
  const docs = chunks.map(c => tokens(`${c.doc} ${c.heading} ${c.heading} ${c.text}`));
  const avg = docs.reduce((n, d) => n + d.length, 0) / docs.length;
  const q = [...new Set(tokens(query))];
  return docs.map(d => q.reduce((score, term) => {
    const tf = d.filter(t => t === term).length;
    if (!tf) return score;
    const df = docs.filter(x => x.includes(term)).length;
    return score + Math.log(1 + (docs.length - df + 0.5) / (df + 0.5)) * (tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * d.length / avg));
  }, 0));
}

export const cosine = (a: number[], b: number[]) => {
  let dot = 0, x = 0, y = 0;
  for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; }
  return dot / (Math.sqrt(x * y) || 1);
};

export function top(chunks: Chunk[], scores: number[], k = 5) {
  return chunks.map((c, i) => ({ ...c, score: scores[i] })).filter(c => c.score > 0)
    .sort((a, b) => b.score - a.score).slice(0, k);
}

// Greetings and thanks need no document search.
export function smallTalk(text: string, agent: string): string | null {
  const t = text.trim().toLowerCase().replace(/[!.?,]+$/, "");
  if (/^(hi+|hey|hello|hallo|salam|assalamu? ?alaikum|good (morning|afternoon|evening))( there)?$/.test(t))
    return `Hello! I'm the ${agent.toLowerCase()}. What would you like to know?`;
  if (/^(guten (tag|morgen|abend)|servus|moin|grüß gott)$/.test(t))
    return "Hallo! Wie kann ich helfen?";
  if (/^(danke|danke schön|vielen dank|tschüss)$/.test(t))
    return "Gern geschehen. Fragen Sie jederzeit wieder.";
  if (/^(thanks|thank you|thx|bye|goodbye)( so much| very much)?$/.test(t))
    return "You're welcome. Ask me anything else whenever you like.";
  return null;
}
