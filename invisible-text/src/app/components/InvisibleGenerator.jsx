"use client";
import { useState, useMemo, useEffect } from "react";
import AdSlot from "./AdSlot";

export const dynamic = "force-static";
export const revalidate = false;

const CHARACTERS = {
  hangul: "\u3164",
  braille: "\u2800",
  thin: "\u2009",
  hair: "\u200A",
  space: "\u0020",
  nbsp: "\u00A0",
  en: "\u2002",
  em: "\u2003",
  ideographic: "\u3000",
  zwsp: "\u200B",
  zwnj: "\u200C",
  zwj: "\u200D",
  zwnbsp: "\uFEFF",
};

const UNICODE = {
  hangul: "U+3164 • Hangul Filler ⭐",
  braille: "U+2800 • Braille Blank (visible width)",
  thin: "U+2009",
  hair: "U+200A",
  space: "U+0020 (regular space)",
  nbsp: "U+00A0",
  en: "U+2002",
  em: "U+2003",
  ideographic: "U+3000",
  zwsp: "U+200B • invisible",
  zwnj: "U+200C • invisible",
  zwj: "U+200D • invisible",
  zwnbsp: "U+FEFF • invisible",
};

const INVISIBLE_LIST = [
  ["Hangul Filler ⭐", "hangul"],
  ["Braille Blank", "braille"],
  ["Zero-width space", "zwsp"],
  ["Zero-width Non-Joiner", "zwnj"],
  ["Zero-width Joiner", "zwj"],
  ["Zero-width no-break", "zwnbsp"],
];

const VISIBLE_LIST = [
  ["Narrow • THIN SPACE", "thin"],
  ["Ultra-narrow • HAIR SPACE", "hair"],
  ["Regular • SPACE", "space"],
  ["Non-breaking • NBSP", "nbsp"],
  ["Wide • EN SPACE", "en"],
  ["Extra-wide • EM SPACE", "em"],
  ["Ultra-wide • IDEOGRAPHIC", "ideographic"],
];

export default function InvisibleGenerator() {
  const [quickCount, setQuickCount] = useState(1);
  const [quickCopied, setQuickCopied] = useState(false);

  const [count, setCount] = useState(1);
  const [preview, setPreview] = useState("");
  const [selectedType, setSelectedType] = useState("hangul");
  const [copied, setCopied] = useState(null);

  const quickGenerated = useMemo(
    () => "\u3164".repeat(quickCount),
    [quickCount],
  );

  const generated = useMemo(
    () => CHARACTERS[selectedType].repeat(count),
    [selectedType, count],
  );

  const copyQuick = () => {
    navigator.clipboard.writeText(quickGenerated);

    // Google Analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "generate_click", {
        length: quickCount,
        character: "hangul",
        section: "quick_generator",
      });
    }

    setQuickCopied(true);
    setTimeout(() => setQuickCopied(false), 1200);
  };

  const copy = (text, key) => {
    navigator.clipboard.writeText(text);

    // Google Analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "copy_click", {
        character: key,
        length: text.length,
        section: key === "main" ? "full_generator" : "character_list",
      });
    }

    setCopied(key);
    setTimeout(() => setCopied(null), 1200);
  };

  const box =
    "bg-gray-900 border border-gray-700 rounded shadow-md p-4 text-white";

  const item =
    "flex items-center justify-between bg-gray-800 border border-gray-700 rounded px-3 py-3 mb-3";

  return (
    <main className="min-h-screen bg-white">
      <section aria-label="Blank Character Generator" className=" mx-auto">
        {/* // <section ...> ke foran baad, "Quick Generate Box" se pehle: */}
        <div className="mt-8 mb-16">
          <AdSlot slot="2974746064" />
        </div>

        {/* ── Quick Generate Box (Hangul Filler) ── */}
        <div className={`${box} mb-1`}>
          <p className="text-xl md:text-2xl font-bold mb-1">
            Quick Blank Generator
          </p>
          <p className="text-sky-400 text-sm mb-4">
            Hangul Filler (U+3164) ⭐ — most universal invisible character,
            works everywhere: Instagram bio, TikTok name, Discord, WhatsApp,
            empty messages
          </p>

          <div className="flex items-end gap-2 mb-3">
            <div className="flex-1 max-w-xs">
              <label className="text-sm text-gray-300 block mb-1">
                Length (1–200)
              </label>
              <input
                type="number"
                min="1"
                max="200"
                value={quickCount}
                onChange={(e) =>
                  setQuickCount(Math.min(200, Math.max(1, +e.target.value)))
                }
                className="w-full h-11 bg-gray-800 border border-gray-700 rounded px-3 text-white"
              />
            </div>
            <button
              onClick={copyQuick}
              className={`h-11 px-6 rounded font-semibold transition ${
                quickCopied ? "bg-green-400" : "bg-sky-600 hover:bg-sky-700"
              }`}
            >
              {quickCopied ? "Copied ✓" : "Generate & Copy"}
            </button>
          </div>

          <div className="border border-gray-700 bg-gray-800 rounded p-4 text-lg font-mono">
            <b className="text-green-400">[•</b>
            {quickGenerated}
            <b className="text-green-400">•]</b>
          </div>
        </div>

        {/* ── Full Generator ── */}
        <div className={`${box} mb-1`}>
          <p className="text-xl md:text-2xl font-bold mb-2">
            Blank Text Generator — Build Custom Strings
          </p>
          <p className="text-sky-400 text-sm mb-4">
            Works for Instagram, TikTok, Discord, WhatsApp, Facebook, Snapchat
            etc.
          </p>

          <div className="grid md:grid-cols-3 gap-1 mb-2">
            <div>
              <label className="text-sm text-gray-300">
                Choose Character Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full mt-1 h-11 bg-gray-800 border border-gray-700 rounded px-3 text-white"
              >
                {Object.keys(CHARACTERS).map((k) => (
                  <option key={k} value={k}>
                    {k.toUpperCase()} ({UNICODE[k]})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-300">
                Enter length (1–200)
              </label>
              <input
                type="number"
                min="1"
                max="200"
                value={count}
                onChange={(e) =>
                  setCount(Math.min(200, Math.max(1, +e.target.value)))
                }
                className="w-full mt-1 h-11 bg-gray-800 border border-gray-700 rounded px-3 text-white"
              />
            </div>

            <button
              onClick={() => copy(generated, "main")}
              className={`h-11 mt-auto rounded font-semibold transition ${
                copied === "main"
                  ? "bg-green-400"
                  : "bg-sky-600 hover:bg-sky-700"
              }`}
            >
              {copied === "main" ? "Copied ✓" : "Copy Character"}
            </button>
          </div>

          <div className="border border-gray-700 bg-gray-800 rounded p-4 text-lg font-mono">
            <b className="text-green-400">[•</b>
            {generated}
            <b className="text-green-400">•]</b>
          </div>
        </div>

        {/* ── Preview ── */}
        <div className={`${box} mb-1`}>
          <label
            htmlFor="previewInput"
            className="text-xl md:text-2xl font-bold mb-2 block"
          >
            Paste It{"\u3164"}& Preview
          </label>
          <p className="text-sky-400 text-sm mb-4">
            See the result in real time
          </p>

          <input
            id="previewInput"
            value={preview}
            onChange={(e) => setPreview(e.target.value)}
            placeholder="Paste what you copied here to preview…"
            className="w-full h-11 bg-gray-800 border border-gray-700 rounded px-3 text-white mb-2"
          />

          <div className="border border-gray-700 bg-gray-800 rounded p-4 text-lg font-mono">
            <b className="text-green-400">[•</b>
            {preview}
            <b className="text-green-400">•]</b>
          </div>
        </div>

        {/* ── Character Lists ── */}
        <div className="grid md:grid-cols-2 gap-1">
          {[
            ["Zero-Width Invisible Characters", INVISIBLE_LIST],
            ["Visible Common Whitespaces", VISIBLE_LIST],
          ].map(([title, list], i) => (
            <div key={i} className={box}>
              <p className="font-bold text-xl mb-4">{title}</p>

              {list.map(([label, key]) => (
                <div key={key} className={item}>
                  <div>
                    <p className="text-sm font-medium">{label}</p>
                    <p className="text-xs text-gray-400">{UNICODE[key]}</p>
                    <div className="mt-2 text-green-400 bg-gray-950 border border-gray-700 rounded px-3 py-1 text-sm font-mono w-44">
                      <b>[•</b>
                      {CHARACTERS[key]}
                      <b>•]</b>
                    </div>
                  </div>

                  <button
                    onClick={() => copy(CHARACTERS[key], key)}
                    className={`px-4 py-2 rounded text-sm font-semibold transition ${
                      copied === key
                        ? "bg-green-400"
                        : "bg-sky-600 hover:bg-sky-700"
                    }`}
                  >
                    {copied === key ? "Copied ✓" : "Copy"}
                  </button>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
