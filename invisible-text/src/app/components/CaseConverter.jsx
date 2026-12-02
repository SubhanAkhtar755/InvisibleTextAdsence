"use client";
import { useState, useMemo } from "react";


export const dynamic = "force-static";
export const revalidate = false;

// ── Conversion functions ──
const toUpper = (t) => t.toUpperCase();
const toLower = (t) => t.toLowerCase();

const toSentence = (t) =>
  t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());

const toTitle = (t) =>
  t.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());

const toRandom = (t) =>
  t
    .split("")
    .map((c) => (Math.random() > 0.5 ? c.toUpperCase() : c.toLowerCase()))
    .join("");

const toAlternating = (t) => {
  let i = 0;
  return t
    .split("")
    .map((c) => {
      if (!/[a-zA-Z]/.test(c)) return c;
      const out = i % 2 === 0 ? c.toUpperCase() : c.toLowerCase();
      i++;
      return out;
    })
    .join("");
};

const toSlug = (t) =>
  t.trim().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

const toKebab = toSlug; // same output, different name recognition (kebab-case)

const toSnake = (t) =>
  t.trim().toLowerCase().replace(/[^\w\s]/g, "").replace(/\s+/g, "_").replace(/_+/g, "_");

const toInverse = (t) =>
  t
    .split("")
    .map((c) => {
      if (c === c.toUpperCase() && c !== c.toLowerCase()) return c.toLowerCase();
      if (c === c.toLowerCase() && c !== c.toUpperCase()) return c.toUpperCase();
      return c;
    })
    .join("");

const toCamel = (t) => {
  const words = t
    .trim()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
  return words
    .map((w, i) =>
      i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    )
    .join("");
};

const toPascal = (t) => {
  const words = t
    .trim()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
};

const toUrlEscaped = (t) => encodeURIComponent(t);

const toBase64 = (t) => {
  try {
    return btoa(unescape(encodeURIComponent(t)));
  } catch {
    return "Could not encode — check your input";
  }
};

const fromBase64 = (t) => {
  try {
    return decodeURIComponent(escape(atob(t.trim())));
  } catch {
    return "Not valid Base64 — check your input";
  }
};

// Strips zero-width / formatting Unicode characters sometimes used as
// invisible "AI watermarks" or hidden tracking marks inside pasted text.
const removeAiWatermarks = (t) =>
  t.replace(/[\u200B-\u200F\u2060-\u206F\uFEFF\u00A0\u2800\u3164]/g, "");

const removeExtraSpaces = (t) => t.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
const removeLineBreaks = (t) => t.replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();

// The page's headline tool — always front and center.
const MAIN_ACTION = {
  key: "alternating",
  label: "AlTeRnAtE CaSe",
  desc: "The signature style — flips every other letter",
  fn: toAlternating,
};

const OTHER_CONVERSIONS = [
  { key: "random", label: "RAndoM cASe", fn: toRandom },
  { key: "upper", label: "UPPER CASE", fn: toUpper },
  { key: "lower", label: "lower case", fn: toLower },
  { key: "sentence", label: "Sentence case", fn: toSentence },
  { key: "title", label: "Title Case", fn: toTitle },
  { key: "inverse", label: "InVeRsE CaSe", fn: toInverse },
  { key: "camel", label: "camelCase", fn: toCamel },
  { key: "pascal", label: "PascalCase", fn: toPascal },
  { key: "kebab", label: "kebab-case", fn: toKebab },
  { key: "slug", label: "slug-case", fn: toSlug },
  { key: "snake", label: "snake_case", fn: toSnake },
  { key: "url", label: "URL%20Escaped", fn: toUrlEscaped },
  { key: "b64enc", label: "Text → Base64", fn: toBase64 },
  { key: "b64dec", label: "Base64 → Text", fn: fromBase64 },
];

const REFINEMENTS = [
  { key: "nospaces", label: "Remove extra spaces", fn: removeExtraSpaces },
  { key: "nolines", label: "Remove line breaks", fn: removeLineBreaks },
  { key: "nowatermark", label: "Remove AI watermarks", fn: removeAiWatermarks },
];

function countStats(t) {
  const chars = t.length;
  const noSpace = t.replace(/\s/g, "").length;
  const words = t.trim() ? t.trim().split(/\s+/).length : 0;
  const sentences = t.trim() ? (t.match(/[^.!?]+[.!?]+/g) || [t]).length : 0;
  return { chars, noSpace, words, sentences };
}

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([]);
  const [lastApplied, setLastApplied] = useState(null);
  const [copied, setCopied] = useState(false);
  const [flash, setFlash] = useState(false);

  const stats = useMemo(() => countStats(text), [text]);
  const canUndo = history.length > 0;

  const track = (key) => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "convert_click", { style: key, length: text.length, section: "case_converter" });
    }
  };

  const apply = (opt) => {
    setHistory((h) => [...h, text]);
    setText(opt.fn(text));
    setLastApplied(opt.key);
    setFlash(true);
    setTimeout(() => setFlash(false), 350);
    track(opt.key);
  };

  const undo = () => {
    if (!canUndo) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setText(prev);
    setLastApplied(null);
  };

  const resetAll = () => {
    if (history.length > 0) setText(history[0]);
    setHistory([]);
    setLastApplied(null);
  };

  const copy = () => {
    navigator.clipboard.writeText(text);
    track("copy");
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const pill =
    "px-3 py-1.5 rounded text-xs font-mono font-semibold border transition whitespace-nowrap cursor-pointer";
  const pillIdle = "bg-gray-800 border-gray-700 text-gray-200 hover:border-sky-500 hover:text-white";
  const pillActive = "bg-sky-600 border-sky-500 text-white";

  return (
    <main className="min-h-screen bg-white">
      <section aria-label="Alternating Case Converter" className="mx-auto">
        <div className="bg-gray-900 border border-gray-700 rounded shadow-md overflow-hidden">
          
          {/* ── Window chrome ── */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-gray-950 border-b border-gray-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded bg-green-500/70" />
              <span className="ml-3 text-xs text-gray-500 font-mono hidden sm:inline">case-converter.txt</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-mono hidden sm:inline">{stats.chars} chars</span>
              <button
                onClick={copy}
                className={`px-4 py-1.5 rounded text-xs font-semibold transition cursor-pointer ${
                  copied ? "bg-green-400 text-gray-900" : "bg-gray-800 border border-gray-700 text-white hover:border-sky-500"
                }`}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
 
          {/* ── Editable text surface — result updates here directly ── */}
          <div className="p-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or paste your text here… then hit AlTeRnAtE CaSe below."
              rows={6}
              className={`w-full bg-gray-800 border rounded px-4 py-3 text-white font-mono text-base leading-relaxed resize-y transition-colors ${
                flash ? "border-sky-400" : "border-gray-700"
              }`}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs text-gray-500 font-mono">
              <span>
                {stats.words} words · {stats.sentences} sentences · {stats.noSpace} chars without spaces
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={undo}
                  disabled={!canUndo}
                  className="underline decoration-dotted disabled:opacity-30 disabled:no-underline hover:text-sky-400 cursor-pointer disabled:cursor-not-allowed"
                >
                  ↶ Undo
                </button>
                <button
                  onClick={resetAll}
                  disabled={!canUndo}
                  className="underline decoration-dotted disabled:opacity-30 disabled:no-underline hover:text-sky-400 cursor-pointer disabled:cursor-not-allowed"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* ── Hero action: the page's main tool ── */}
          <div className="px-4 pb-4 text-center">
            <button
              onClick={() => apply(MAIN_ACTION)}
              className="font-mono font-extrabold tracking-wide text-white text-3xl sm:text-5xl py-3 px-8 rounded border-2 border-sky-500 bg-transparent transition hover:scale-[1.03] hover:bg-sky-500/10 hover:border-sky-400 active:scale-95 cursor-pointer"
            >
              {MAIN_ACTION.label}
            </button>
            <p className="text-gray-500 text-xs mt-2">{MAIN_ACTION.desc} — tap to convert</p>
          </div>

          {/* ── Every other conversion, as one row of pills ── */}
          <div className="px-4 pb-3">
            <p className="text-[11px] uppercase tracking-wider text-gray-500 font-mono mb-2">
              Or convert to
            </p>
            <div className="flex flex-wrap gap-2">
              {OTHER_CONVERSIONS.map((o) => (
                <button
                  key={o.key}
                  onClick={() => apply(o)}
                  className={`${pill} ${lastApplied === o.key ? pillActive : pillIdle}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
              
          {/* ── Refinements, as a second row of pills ── */}
          <div className="px-4 pb-4">
            <p className="text-[11px] uppercase tracking-wider text-gray-500 font-mono mb-2">
              Clean up
            </p>
            <div className="flex flex-wrap gap-2">
              {REFINEMENTS.map((o) => (
                <button
                  key={o.key}
                  onClick={() => apply(o)}
                  className={`${pill} ${lastApplied === o.key ? pillActive : pillIdle}`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}