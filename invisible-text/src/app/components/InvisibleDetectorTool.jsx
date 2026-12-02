"use client";

import { useMemo, useState } from "react";


const CHAR_INFO = {
  0x0020: ["Space", "Visible whitespace", "SP"],
  0x00a0: ["No-Break Space", "Whitespace", "NBSP"],
  0x00ad: ["Soft Hyphen", "Format", "SHY"],
  0x034f: ["Combining Grapheme Joiner", "Format", "CGJ"],
  0x061c: ["Arabic Letter Mark", "Bidi control", "ALM"],
  0x180e: ["Mongolian Vowel Separator", "Format", "MVS"],
  0x200b: ["Zero Width Space", "Zero-width", "ZWSP"],
  0x200c: ["Zero Width Non-Joiner", "Zero-width", "ZWNJ"],
  0x200d: ["Zero Width Joiner", "Zero-width", "ZWJ"],
  0x200e: ["Left-To-Right Mark", "Bidi control", "LRM"],
  0x200f: ["Right-To-Left Mark", "Bidi control", "RLM"],
  0x2028: ["Line Separator", "Separator", "LS"],
  0x2029: ["Paragraph Separator", "Separator", "PS"],
  0x202a: ["Left-To-Right Embedding", "Bidi control", "LRE"],
  0x202b: ["Right-To-Left Embedding", "Bidi control", "RLE"],
  0x202c: ["Pop Directional Formatting", "Bidi control", "PDF"],
  0x202d: ["Left-To-Right Override", "Bidi control", "LRO"],
  0x202e: ["Right-To-Left Override", "Bidi control", "RLO"],
  0x2060: ["Word Joiner", "Format", "WJ"],
  0x2061: ["Function Application", "Format", "FA"],
  0x2062: ["Invisible Times", "Format", "IT"],
  0x2063: ["Invisible Separator", "Format", "IS"],
  0x2064: ["Invisible Plus", "Format", "IP"],
  0x2066: ["Left-To-Right Isolate", "Bidi control", "LRI"],
  0x2067: ["Right-To-Left Isolate", "Bidi control", "RLI"],
  0x2068: ["First Strong Isolate", "Bidi control", "FSI"],
  0x2069: ["Pop Directional Isolate", "Bidi control", "PDI"],
  0x206a: ["Inhibit Symmetric Swapping", "Bidi control", "ISS"],
  0x206b: ["Activate Symmetric Swapping", "Bidi control", "ASS"],
  0x206c: ["Inhibit Arabic Form Shaping", "Bidi control", "IAFS"],
  0x206d: ["Activate Arabic Form Shaping", "Bidi control", "AAFS"],
  0x206e: ["National Digit Shapes", "Bidi control", "NADS"],
  0x206f: ["Nominal Digit Shapes", "Bidi control", "NODS"],
  0xfeff: ["Zero Width No-Break Space / BOM", "Format", "BOM"],
};

function unicodeLabel(code) {
  return `U+${code
    .toString(16)
    .toUpperCase()
    .padStart(code > 0xffff ? 6 : 4, "0")}`;
}

function getCharInfo(char, strictSpace) {
  const code = char.codePointAt(0);

  if (!strictSpace && code === 0x0020) return null;

  if (CHAR_INFO[code]) {
    const [name, category, tag] = CHAR_INFO[code];
    return { code, name, category, tag };
  }

  if (code >= 0x0000 && code <= 0x001f) {
    return {
      code,
      name: "C0 Control Character",
      category: "Control",
      tag: "CTRL",
    };
  }

  if (code >= 0x007f && code <= 0x009f) {
    return {
      code,
      name: "C1 Control Character",
      category: "Control",
      tag: "CTRL",
    };
  }

  if (code >= 0xfe00 && code <= 0xfe0f) {
    return {
      code,
      name: "Variation Selector",
      category: "Format",
      tag: "VS",
    };
  }

  if (code >= 0xe0100 && code <= 0xe01ef) {
    return {
      code,
      name: "Variation Selector Supplement",
      category: "Format",
      tag: "VSS",
    };
  }

  return null;
}

function detectCharacters(text, strictSpace) {
  const chars = Array.from(text);
  const detected = [];

  chars.forEach((char, index) => {
    const info = getCharInfo(char, strictSpace);

    if (info) {
      const before = chars.slice(Math.max(0, index - 6), index).join("");
      const after = chars.slice(index + 1, index + 7).join("");

      detected.push({
        id: `${index}-${info.code}`,
        position: index + 1,
        char,
        unicode: unicodeLabel(info.code),
        name: info.name,
        category: info.category,
        tag: info.tag,
        context: `${before}[${info.tag}]${after}` || `[${info.tag}]`,
      });
    }
  });

  return detected;
}

function cleanText(text, strictSpace, replaceWithSpace = false) {
  return Array.from(text)
    .map((char) => {
      const info = getCharInfo(char, strictSpace);
      if (!info) return char;
      return replaceWithSpace ? " " : "";
    })
    .join("");
}

export default function InvisibleDetectorTool() {
  const [text, setText] = useState("");
  const [strictSpace, setStrictSpace] = useState(false);
  const [highlightMode, setHighlightMode] = useState(true);
  const [copied, setCopied] = useState(false);

  const detected = useMemo(
    () => detectCharacters(text, strictSpace),
    [text, strictSpace],
  );

  const cleaned = useMemo(
    () => cleanText(text, strictSpace, false),
    [text, strictSpace],
  );

  const typeCount = useMemo(() => {
    return new Set(detected.map((item) => item.unicode)).size;
  }, [detected]);

  const copyClean = async () => {
    await navigator.clipboard.writeText(cleaned);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const removeInvisibles = () => {
    setText(cleanText(text, strictSpace, false));
  };

  const replaceInvisibles = () => {
    setText(cleanText(text, strictSpace, true));
  };

  const downloadText = () => {
    const blob = new Blob([cleaned], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "clean-text.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  const renderPreview = () => {
    if (!text) {
      return <span className="text-gray-400">–</span>;
    }

    return Array.from(text).map((char, index) => {
      const info = getCharInfo(char, strictSpace);

      if (!info || !highlightMode) {
        return (
          <span key={`${char}-${index}`} className="whitespace-pre-wrap">
            {char}
          </span>
        );
      }

      return (
        <span
          key={`${info.code}-${index}`}
          className="inline-flex items-center mx-0.5 px-1.5 py-0.5 rounded bg-sky-500/20 border border-sky-400 text-sky-100 text-xs font-bold"
          title={`${unicodeLabel(info.code)} ${info.name}`}
        >
          {info.tag}
        </span>
      );
    });
  };

  return (
    <section className="bg-[#0b1224] text-white rounded shadow-xl p-3 md:p-6">
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Input Side */}
        <div className="bg-[#101b31] border border-sky-900 rounded p-4">
          <label
            htmlFor="detectorInput"
            className="block text-lg font-bold mb-3"
          >
            Input Text
          </label>

          <textarea
            id="detectorInput"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste text here... usernames, bios, code, comments"
            className="w-full min-h-40 bg-[#0b1229] border border-sky-800 rounded p-4 text-sm text-white outline-none focus:border-sky-400 resize-y"
          />

          <div className="flex flex-wrap gap-2 mt-4">
            <button
              type="button"
              onClick={() => {
                setHighlightMode(false);

                if (typeof window !== "undefined" && window.gtag) {
                  window.gtag("event", "detect_click", {
                    text_length: text.length,
                  });
                }
              }}
              className="px-4 py-3 rounded bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 font-bold"
            >
              Detect
            </button>

            <button
              type="button"
              onClick={() => setHighlightMode(true)}
              className="px-4 py-3 rounded border border-sky-800 bg-[#0b1229] hover:bg-[#13213b] font-bold"
            >
              Highlight
            </button>

            <button
              type="button"
              onClick={removeInvisibles}
              disabled={!detected.length}
              className="px-4 py-3 rounded bg-red-500/70 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
            >
              Remove Invisibles
            </button>

            <button
              type="button"
              onClick={replaceInvisibles}
              disabled={!detected.length}
              className="px-4 py-3 rounded bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed font-bold"
            >
              Replace Invisibles → Space
            </button>

            <button
              type="button"
              onClick={copyClean}
              className="px-4 py-3 rounded bg-green-500 hover:bg-green-600 font-bold"
            >
              {copied ? "Copied ✓" : "Copy Clean"}
            </button>

            <button
              type="button"
              onClick={downloadText}
              className="px-4 py-3 rounded border border-sky-800 bg-[#0b1229] hover:bg-[#13213b] font-bold"
            >
              Download .txt
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked
                readOnly
                className="accent-green-500"
              />
              Live on Paste
            </label>

            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={strictSpace}
                onChange={(e) => setStrictSpace(e.target.checked)}
                className="accent-blue-500"
              />
              Strict: flag regular spaces
            </label>
          </div>

          <div className="flex flex-wrap gap-2 mt-4 text-xs">
            <span className="border border-sky-900 rounded px-3 py-2 text-sky-200">
              Chars: {Array.from(text).length}
            </span>
            <span className="border border-sky-900 rounded px-3 py-2 text-sky-200">
              Detected: {detected.length}
            </span>
            <span className="border border-sky-900 rounded px-3 py-2 text-sky-200">
              Types: {typeCount}
            </span>
          </div>

          <p className="text-xs text-sky-200 mt-4 leading-relaxed">
            ✅ Supports zero-width characters, NBSP, BOM, soft hyphen, bidi
            controls, word joiner, variation selectors, MVS, and C0/C1 control
            characters.
          </p>
        </div>
        
        {/* Preview Side */}
        <div className="bg-[#101b31] border border-sky-900 rounded p-4">
          <h4 className="text-lg font-bold mb-3">Preview (Tagged)</h4>

          <div className="min-h-12 bg-[#0b1229] border border-sky-800 rounded p-3 text-sm font-mono break-words whitespace-pre-wrap">
            {renderPreview()}
          </div>

          <div className="mt-6 overflow-x-auto rounded">
            <table className="w-full text-sm border-collapse ">
              <thead>
                <tr className="bg-[#0b1229] rounded">
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    #
                  </th>
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    Pos
                  </th>
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    U+
                  </th>
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    Name
                  </th>
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    Category
                  </th>
                  <th className="border border-sky-900 px-3 py-3 text-left">
                    Context
                  </th>
                </tr>
              </thead>

              <tbody>
                {detected.length ? (
                  detected.map((item, index) => (
                    <tr key={item.id} className="hover:bg-[#13213b]">
                      <td className="border border-sky-900 px-3 py-3">
                        {index + 1}
                      </td>
                      <td className="border border-sky-900 px-3 py-3">
                        {item.position}
                      </td>
                      <td className="border border-sky-900 px-3 py-3 font-mono text-sky-300">
                        {item.unicode}
                      </td>
                      <td className="border border-sky-900 px-3 py-3">
                        {item.name}
                      </td>
                      <td className="border border-sky-900 px-3 py-3">
                        {item.category}
                      </td>
                      <td className="border border-sky-900 px-3 py-3 font-mono text-xs">
                        {item.context}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="border border-sky-900 px-3 py-6 text-center text-gray-400"
                    >
                      No invisible or hidden Unicode characters detected.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <p className="text-xs text-sky-200 mt-5 leading-relaxed">
        Use this free Invisible Character Detector to view, decode, highlight,
        remove, and clean hidden Unicode text from usernames, bios, social
        posts, comments, copied text, and code snippets.
      </p>
      
    </section>
  );
}
