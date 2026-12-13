#!/usr/bin/env node
// Claude Wrapped: your year in Claude Code, from the session history already on your machine.
// Read-only. Sends nothing anywhere. No dependencies. Node 18+.
//
//   node wrapped.mjs [--year 2026 | --all] [--hide-projects] [--out <folder>]
//
// Writes claude-wrapped-<year>.html (the cards) and claude-wrapped-<year>.json (the numbers).

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };

const ALL = flag("--all");
const YEAR = ALL ? null : Number(opt("--year", new Date().getFullYear()));
const HIDE_PROJECTS = flag("--hide-projects");
const OUT_DIR = path.resolve(opt("--out", os.homedir()));
const CONFIG_DIR = process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude");
const PROJECTS_DIR = path.join(CONFIG_DIR, "projects");
const TEMP_DIRS = [os.tmpdir(), "/tmp", "/private/var/folders"].map((d) => d.toLowerCase().replace(/\\/g, "/"));
const isTempCwd = (cwd) => { const c = String(cwd || "").toLowerCase().replace(/\\/g, "/"); return TEMP_DIRS.some((d) => d && c.startsWith(d)); };

if (!fs.existsSync(PROJECTS_DIR)) {
  console.error(`No Claude Code history found at ${PROJECTS_DIR}`);
  process.exit(1);
}

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith(".jsonl")) yield p;
  }
}

const STOP = new Set(("a an the and or but if then so to of in on at for with from by as is are was were be been it its this that these those " +
  "i me my we our you your he she they them his her their what which who how when where why can could would should will just do does did " +
  "not no yes ok okay please thanks thank also into out up about all any some more most very really make made like get got let lets it's i'm " +
  "don't dont im there here have has had than too one two now new use using want need see look same other each only over still way back " +
  "go going sure one's want's").split(/\s+/));

const COUNT_WORDS = {
  please: /\bplease\b|\bpls\b/g,
  thanks: /\bthank(s| you)\b|\bthx\b|\bty\b/g,
  sorry: /\bsorry\b/g,
  why: /\bwhy\b/g,
  no: /\bno\b|\bnope\b/g,
  again: /\bagain\b/g,
  fix: /\bfix(es|ed|ing)?\b/g,
  wtf: /\bwtf\b|\bwth\b/g,
};

const TOOL_LABEL = {
  Bash: "Ran commands", PowerShell: "Ran commands", Read: "Read files", Edit: "Edited files", MultiEdit: "Edited files",
  Write: "Wrote files", Grep: "Searched code", Glob: "Found files", WebSearch: "Searched the web", WebFetch: "Read web pages",
  Agent: "Sent helper agents", Task: "Sent helper agents", TodoWrite: "Made to-do lists", Skill: "Used skills",
  NotebookEdit: "Edited notebooks", AskUserQuestion: "Asked you questions",
};
function toolLabel(name) {
  if (TOOL_LABEL[name]) return TOOL_LABEL[name];
  if (name.startsWith("mcp__")) {
    const server = name.split("__")[1] || "";
    if (/chrome|browser/i.test(server)) return "Used a browser";
    if (/^ccd_|^claude-artifacts/i.test(server)) return "Used app tools";
    return "Used connectors";
  }
  return name;
}

const seen = new Set();
const prompts = []; // {t: Date, cwd, text}
const sessionsTimes = new Map(); // sessionId -> [ms]
const tools = new Map();
const files = new Set();
let linesWritten = 0, interrupts = 0, agents = 0;
const usageSeen = new Set();
let outTok = 0, inTok = 0, cacheTok = 0;
const models = new Map();
let firstSeen = null, lastSeen = null;

const inRange = (d) => ALL || d.getFullYear() === YEAR;

function promptText(msg) {
  const c = msg?.content;
  if (typeof c === "string") return c;
  if (Array.isArray(c)) {
    if (c.some((b) => b?.type === "tool_result")) return null;
    return c.filter((b) => b?.type === "text").map((b) => b.text).join("\n");
  }
  return null;
}

for (const file of walk(PROJECTS_DIR)) {
  const rl = readline.createInterface({ input: fs.createReadStream(file, "utf8"), crlfDelay: Infinity });
  for await (const line of rl) {
    if (!line.startsWith("{")) continue;
    let d;
    try { d = JSON.parse(line); } catch { continue; }
    if (d.type !== "user" && d.type !== "assistant") continue;
    if (d.uuid) { if (seen.has(d.uuid)) continue; seen.add(d.uuid); } // resumed sessions repeat history
    if (!d.timestamp) continue;
    if (isTempCwd(d.cwd)) continue; // scripted and test runs in temp folders, not you
    const t = new Date(d.timestamp);
    if (isNaN(t) || !inRange(t)) continue;
    if (!firstSeen || t < firstSeen) firstSeen = t;
    if (!lastSeen || t > lastSeen) lastSeen = t;

    if (d.type === "user") {
      if (d.isSidechain || d.isMeta || d.isCompactSummary) continue;
      const text = promptText(d.message);
      if (text == null) continue;
      if (/\[Request interrupted by user/.test(text)) { interrupts++; continue; }
      const clean = text.trim();
      if (!clean || clean.startsWith("<")) continue; // command echoes, system notes
      if (clean.startsWith("This session is being continued from a previous conversation")) continue;
      prompts.push({ t, cwd: d.cwd || "", text: clean, session: d.sessionId });
      if (d.sessionId) {
        if (!sessionsTimes.has(d.sessionId)) sessionsTimes.set(d.sessionId, []);
        sessionsTimes.get(d.sessionId).push(t.getTime());
      }
    } else {
      const m = d.message || {};
      if (m.model && m.model !== "<synthetic>") {
        const key = m.id || d.uuid;
        if (!usageSeen.has(key)) {
          usageSeen.add(key);
          const u = m.usage || {};
          outTok += u.output_tokens || 0;
          inTok += u.input_tokens || 0;
          cacheTok += (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0);
          models.set(m.model, (models.get(m.model) || 0) + 1);
        }
      }
      for (const b of m.content || []) {
        if (b?.type !== "tool_use") continue;
        const label = toolLabel(b.name);
        tools.set(label, (tools.get(label) || 0) + 1);
        if (b.name === "Agent" || b.name === "Task") agents++;
        const inp = b.input || {};
        if (["Edit", "Write", "MultiEdit", "NotebookEdit"].includes(b.name) && inp.file_path) files.add(String(inp.file_path).toLowerCase());
        if (b.name === "Write" && typeof inp.content === "string") linesWritten += inp.content.split("\n").length;
        if (b.name === "Edit" && typeof inp.new_string === "string") linesWritten += inp.new_string.split("\n").length;
        if (b.name === "MultiEdit" && Array.isArray(inp.edits)) for (const e of inp.edits) linesWritten += String(e.new_string || "").split("\n").length;
      }
    }
  }
}

if (!prompts.length) {
  console.error(ALL ? "No prompts found in your history." : `No prompts found for ${YEAR}. Try --all.`);
  process.exit(1);
}

// ---- crunch ----
const dayKey = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
const byDay = new Map(), byHour = Array(24).fill(0), byWeekday = Array(7).fill(0);
for (const p of prompts) {
  byDay.set(dayKey(p.t), (byDay.get(dayKey(p.t)) || 0) + 1);
  byHour[p.t.getHours()]++;
  byWeekday[p.t.getDay()]++;
}
const days = [...byDay.keys()].sort();
const busiest = [...byDay.entries()].sort((a, b) => b[1] - a[1])[0];
let streak = 0, best = 0, prev = null;
for (const k of days) {
  const d = new Date(k + "T12:00:00");
  streak = prev && (d - prev) / 864e5 === 1 ? streak + 1 : 1;
  best = Math.max(best, streak); prev = d;
}
const peakHour = byHour.indexOf(Math.max(...byHour));
const night = prompts.filter((p) => p.t.getHours() < 5);
const latest = night.sort((a, b) => (b.t.getHours() * 60 + b.t.getMinutes()) - (a.t.getHours() * 60 + a.t.getMinutes()))[0];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const topWeekday = WEEKDAYS[byWeekday.indexOf(Math.max(...byWeekday))];

// active time per session: sum of gaps under 30 min between your prompts, +5 min per prompt burst
let activeMs = 0, longest = { ms: 0, day: null };
for (const ts of sessionsTimes.values()) {
  ts.sort((a, b) => a - b);
  let ms = 5 * 6e4;
  for (let i = 1; i < ts.length; i++) { const g = ts[i] - ts[i - 1]; ms += g < 30 * 6e4 ? g : 5 * 6e4; }
  activeMs += ms;
  if (ms > longest.ms) longest = { ms, day: dayKey(new Date(ts[0])) };
}

const words = new Map(), said = Object.fromEntries(Object.keys(COUNT_WORDS).map((k) => [k, 0]));
let totalWords = 0, shortest = 0;
for (const p of prompts) {
  const low = p.text.toLowerCase().replace(/```[\s\S]*?```/g, " ").replace(/https?:\/\/\S+/g, " ").replace(/\S*[\\/]\S*/g, " ");
  for (const [k, re] of Object.entries(COUNT_WORDS)) said[k] += (low.match(re) || []).length;
  const ws = low.match(/[a-z][a-z']{2,}/g) || [];
  totalWords += ws.length;
  if (ws.length <= 3) shortest++;
  for (const w of ws) if (!STOP.has(w) && w.length < 20) words.set(w, (words.get(w) || 0) + 1);
}
for (const [w, c] of [...words.entries()]) if (w.endsWith("s") && words.has(w.slice(0, -1))) { words.set(w.slice(0, -1), words.get(w.slice(0, -1)) + c); words.delete(w); } // "video" + "videos"
const topWords = [...words.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

const projects = new Map();
for (const p of prompts) { const n = p.cwd ? path.basename(p.cwd.replace(/[\\/]+$/, "")) : "(no folder)"; projects.set(n, (projects.get(n) || 0) + 1); }
const topProjects = [...projects.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
  .map(([n, c], i) => [HIDE_PROJECTS ? `Project ${String.fromCharCode(65 + i)}` : n, c]);
const topTools = [...tools.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
const toolCalls = [...tools.values()].reduce((a, b) => a + b, 0);
const topModel = [...models.entries()].sort((a, b) => b[1] - a[1])[0];
const modelShare = topModel ? Math.round((100 * topModel[1]) / [...models.values()].reduce((a, b) => a + b, 0)) : 0;
const clock = (t) => `${t.getHours() % 12 || 12}:${String(t.getMinutes()).padStart(2, "0")} ${t.getHours() < 12 ? "AM" : "PM"}`;
const prettyModel = (id) => (id || "").replace(/^claude-/, "").replace(/-(\d+)-(\d+).*$/, " $1.$2").replace(/^\w/, (c) => c.toUpperCase());

// ---- archetype ----
const n = prompts.length;
const rate = (x) => x / n;
const cands = [
  { name: "The Night Owl", why: `${night.length} prompts between midnight and 5 AM`, score: rate(night.length) * 3 },
  { name: "The Delegator", why: `${agents} helper agents sent off to work for you`, score: agents / n * 2 },
  { name: "The Polite One", why: `"please" ${said.please} times, "thanks" ${said.thanks} times`, score: rate(said.please + said.thanks) * 1.2 },
  { name: "The Interrupter", why: `you stopped Claude mid-answer ${interrupts} times`, score: rate(interrupts) * 2.5 },
  { name: "The Minimalist", why: `${Math.round(100 * rate(shortest))}% of your prompts were 3 words or less`, score: rate(shortest) * 0.9 },
  { name: "The Questioner", why: `you asked "why" ${said.why} times`, score: rate(said.why) * 2 },
  { name: "The Fixer", why: `you said "fix" ${said.fix} times`, score: rate(said.fix) * 1.5 },
];
const archetype = cands.sort((a, b) => b.score - a.score)[0];

const fmt = (x) => x.toLocaleString("en-US");
const big = (x) => x >= 1e9 ? (x / 1e9).toFixed(1) + "B" : x >= 1e6 ? (x / 1e6).toFixed(1) + "M" : x >= 1e4 ? Math.round(x / 1e3) + "K" : fmt(x);
const dateLabel = (k) => new Date(k + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric" });
const hourLabel = (h) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const novels = outTok * 0.75 / 90000; // ~0.75 words a token, ~90K words a novel

const stats = {
  label: ALL ? "All time" : String(YEAR),
  range: { from: dayKey(firstSeen), to: dayKey(lastSeen) },
  prompts: n, sessions: sessionsTimes.size, activeDays: days.length, longestStreak: best,
  activeHours: Math.round(activeMs / 36e5), longestSession: { hours: +(longest.ms / 36e5).toFixed(1), day: longest.day },
  busiestDay: { day: busiest[0], prompts: busiest[1] }, peakHour, byHour, topWeekday,
  night: { prompts: night.length, latest: latest ? clock(latest.t) : null },
  toolCalls, topTools, filesTouched: files.size, linesWritten, helperAgents: agents,
  tokens: { output: outTok, input: inTok, cache: cacheTok }, novels: +novels.toFixed(1),
  topModel: topModel ? { id: topModel[0], share: modelShare } : null,
  said, interrupts, wordsTyped: totalWords, shortPrompts: shortest, topWords, topProjects,
  projectsHidden: HIDE_PROJECTS, archetype: { name: archetype.name, why: archetype.why },
};

// ---- cards: the template draws them from the numbers, offline ----
const TEMPLATE = path.join(path.dirname(fileURLToPath(import.meta.url)), "template.html");
const html = fs.readFileSync(TEMPLATE, "utf8").replace("/*__DATA__*/", () => JSON.stringify(stats).replace(/</g, "\\u003c"));

fs.mkdirSync(OUT_DIR, { recursive: true });
const base = path.join(OUT_DIR, `claude-wrapped-${ALL ? "all" : YEAR}`);
fs.writeFileSync(base + ".html", html);
fs.writeFileSync(base + ".json", JSON.stringify(stats, null, 2));
console.log(JSON.stringify(stats, null, 2));
console.error(`\nCards: ${base}.html\nNumbers: ${base}.json`);
