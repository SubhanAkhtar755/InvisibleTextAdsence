// app/blog/what-is-unicode-invisible-character/page.jsx

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import { blogUpdatedDates } from "@/lib/blogUpdatedDates";

const slug = "what-is-unicode-invisible-character";

const updatedDate = blogUpdatedDates[slug];

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "What is a Unicode invisible character? — Complete Guide 2026",
  description:
    "Complete guide to Unicode invisible characters in 2026. Covers every major code point (U+200B, U+3164, U+2800, U+FEFF), how Unicode works, ASCII vs Unicode, platform support, and real-world uses across Discord, WhatsApp, PUBG, Instagram, and TikTok.",
  alternates: {
    canonical: "https://invisiblemsg.com/blog/what-is-unicode-invisible-character/",
  },
  openGraph: {
    title: "Unicode Invisible Characters 2026: Complete Guide — Every Code Point Explained",
    description:
      "Deep-dive guide to Unicode invisible characters. Learn what Unicode is, how invisible characters work, the full list of code points, platform-by-platform support, and advanced techniques for 2026.",
    url: "https://invisiblemsg.com/blog/what-is-unicode-invisible-character/",
    siteName: "InvisibleMsg",
    type: "article",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Unicode Invisible Characters 2026: Complete Guide — Every Code Point Explained",
    description:
      "Comprehensive reference covering what Unicode is, how invisible characters work technically, the complete list of useful code points, ASCII vs Unicode comparison, how browsers and apps handle invisible characters, platform support table, and advanced combination techniques.",
    url: "https://invisiblemsg.com/blog/what-is-unicode-invisible-character/",
    datePublished: "2026-03-12",
    dateModified: updatedDate,
    author: {
      "@type": "Person",
      name: "Subhan Akhtar",
      url: "https://invisiblemsg.com/about/"
    },
    publisher: {
      "@type": "Organization",
      name: "InvisibleMsg",
      url: "https://invisiblemsg.com",
      logo: {
        "@type": "ImageObject",
        url: "https://invisiblemsg.com/Logo.webp"
      }
    },
    isPartOf: {
      "@type": "Blog",
      name: "InvisibleMsg Blog",
      url: "https://invisiblemsg.com/blog/",
    },
    keywords:
      "unicode invisible characters, unicode invisible text, U+200B zero width space, U+3164 hangul filler, U+2800 braille blank, U+FEFF byte order mark, invisible character code point, blank character unicode, unicode whitespace characters, unicode vs ASCII invisible text, invisible character discord, invisible character whatsapp, unicode standard 2026",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://invisiblemsg.com/blog/" },
      {
        "@type": "ListItem",
        position: 3,
        name: "What is a Unicode invisible character?",
        item: "https://invisiblemsg.com/blog/what-is-unicode-invisible-character/",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a Unicode invisible character?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Unicode invisible character is a valid character in the Unicode standard that has an assigned code point but renders with no visible shape on screen. Systems treat it as real text — it passes input validation, counts toward character limits, and can be copied and pasted — but nothing is drawn when it is displayed.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Unicode and ASCII?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ASCII was created in 1963 and covers only 128 characters — basic English letters, numbers, and punctuation. Unicode, first released in 1991, currently covers over 149,000 characters across all the world's writing systems, symbols, emojis, and technical characters including invisible ones. Unicode is backward compatible with ASCII for the first 128 code points.",
        },
      },
      {
        "@type": "Question",
        name: "Which Unicode invisible character works on the most platforms in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "U+3164 (Hangul Filler) has the widest cross-platform support in 2026, working reliably on WhatsApp, TikTok, PUBG Mobile, BGMI, Free Fire, Discord, and most social media bio fields. U+2800 (Braille Pattern Blank) is the best backup, particularly for Instagram and PC platforms.",
        },
      },
      {
        "@type": "Question",
        name: "Why do invisible characters pass username validation but regular spaces do not?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Regular spaces (U+0020) are part of ASCII and are well-known to every platform's validator, which specifically strips them from the start and end of text fields. Unicode invisible characters like U+3164 and U+2800 fall outside the standard whitespace range and are classified as legitimate language characters (Korean typography and Braille respectively), so validators treat them as real text content and let them through.",
        },
      },
      {
        "@type": "Question",
        name: "Is using invisible Unicode characters safe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, for standard uses like blank usernames, empty messages, and bio formatting. These are standard Unicode characters — not executable code and not malware. The only practical risks are violating a specific platform's terms of service, or having the characters stripped by a future platform update.",
        },
      },
    ],
  },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────

const asciiVsUnicode = [
  { feature: "Year created", ascii: "1963", unicode: "1991" },
  { feature: "Total characters", ascii: "128", unicode: "149,000+" },
  { feature: "Language coverage", ascii: "English only", unicode: "All writing systems" },
  { feature: "Emoji support", ascii: "None", unicode: "Full (3,664+ emojis)" },
  { feature: "Invisible characters", ascii: "None", unicode: "10–15 useful ones" },
  { feature: "Code point format", ascii: "Decimal numbers", unicode: "U+XXXX hexadecimal" },
  { feature: "Storage per character", ascii: "7 bits", unicode: "Variable (UTF-8: 1–4 bytes)" },
  { feature: "Backward compatible", ascii: "Base standard", unicode: "Yes — first 128 are identical" },
];

const characterList = [
  {
    code: "U+200B",
    name: "Zero-Width Space",
    abbr: "ZWSP",
    category: "Format",
    renderWidth: "Zero (0px)",
    mobileSupport: "✅ Good",
    gamingSupport: "⚠️ Mixed",
    socialSupport: "✅ Good",
    recommended: false,
    origin: "Unicode 3.2 (2002) — Word-breaking control for Thai, Tibetan, and other scripts without spaces between words.",
    howItLooks: "Truly invisible — renders zero pixels in all standard fonts.",
    bestFor: "Text formatting, word-break control, social media spacing.",
    weakness: "Filtered by stricter validators. BGMI, Roblox, and some social platforms specifically block it.",
  },
  {
    code: "U+3164",
    name: "Hangul Filler",
    abbr: "—",
    category: "Letter",
    renderWidth: "Full-width (em-width)",
    mobileSupport: "✅ Excellent",
    gamingSupport: "✅ Excellent",
    socialSupport: "✅ Excellent",
    recommended: true,
    origin: "Unicode 1.1 (1993) — Placeholder character in the Korean Hangul syllabic block for incomplete syllable slots.",
    howItLooks: "Full-width blank — appears as an empty space roughly the width of one standard character.",
    bestFor: "Gaming usernames, WhatsApp messages, TikTok display names, general-purpose invisible text.",
    weakness: "Some advanced platform filters added in 2025 now check for this character specifically. U+2800 is the fallback.",
  },
  {
    code: "U+2800",
    name: "Braille Pattern Blank",
    abbr: "—",
    category: "Symbol",
    renderWidth: "Variable by font",
    mobileSupport: "✅ Good",
    gamingSupport: "✅ Good",
    socialSupport: "✅ Excellent",
    recommended: false,
    origin: "Unicode 3.0 (1999) — First character in the Braille Patterns block, representing a Braille cell with no raised dots.",
    howItLooks: "Empty space in most fonts. Some specialized Braille fonts may render a faint dot grid.",
    bestFor: "Instagram bios and highlight names (resists Instagram's whitespace collapse). Discord fallback.",
    weakness: "Some fonts render it with a faint Braille grid outline. Rare but worth testing on your target device.",
  },
  {
    code: "U+00A0",
    name: "No-Break Space",
    abbr: "NBSP",
    category: "Separator",
    renderWidth: "Same as normal space",
    mobileSupport: "✅ Good",
    gamingSupport: "⚠️ Mixed",
    socialSupport: "✅ Good",
    recommended: false,
    origin: "ISO 8859 / Unicode 1.0 — Prevents a line break between two words that should stay on the same line.",
    howItLooks: "Same visual width as a regular space. Not truly invisible — it takes up visible space.",
    bestFor: "HTML spacing, professional documents, preventing unwanted line wraps.",
    weakness: "Not zero-width — adds visible spacing. Does not appear 'blank' in the same way as U+3164.",
  },
  {
    code: "U+200C",
    name: "Zero-Width Non-Joiner",
    abbr: "ZWNJ",
    category: "Format",
    renderWidth: "Zero (0px)",
    mobileSupport: "✅ Good",
    gamingSupport: "⚠️ Mixed",
    socialSupport: "✅ Good",
    recommended: false,
    origin: "Unicode 1.1 (1993) — Prevents letters from forming ligatures or joining in scripts like Arabic, Persian, and Devanagari.",
    howItLooks: "Zero width. Completely invisible in Latin and most scripts.",
    bestFor: "Formatting control in multilingual text. Useful where ZWSP is filtered.",
    weakness: "Has the same filtering vulnerabilities as U+200B in stricter validators.",
  },
  {
    code: "U+200D",
    name: "Zero-Width Joiner",
    abbr: "ZWJ",
    category: "Format",
    renderWidth: "Zero (0px)",
    mobileSupport: "✅ Good",
    gamingSupport: "⚠️ Mixed",
    socialSupport: "✅ Good",
    recommended: false,
    origin: "Unicode 1.1 (1993) — Causes adjacent characters to join into a ligature. Used to construct multi-person and family emoji sequences.",
    howItLooks: "Zero width on its own. Becomes visible only when joining emoji (e.g. 👩‍💻 = woman + ZWJ + laptop).",
    bestFor: "Emoji combination sequences. Can be used alone as an invisible text spacer in some fields.",
    weakness: "Primarily known as the emoji joiner — some validators specifically watch for standalone ZWJ.",
  },
  {
    code: "U+FEFF",
    name: "Zero-Width No-Break Space / BOM",
    abbr: "BOM",
    category: "Format",
    renderWidth: "Zero (0px)",
    mobileSupport: "⚠️ Mixed",
    gamingSupport: "❌ Low",
    socialSupport: "⚠️ Mixed",
    recommended: false,
    origin: "Unicode 1.0 — Originally a Byte Order Mark placed at the start of Unicode text files to signal encoding byte order (big-endian vs little-endian).",
    howItLooks: "Zero width when used mid-text. At the start of a file, it may be stripped by editors.",
    bestFor: "Technical file encoding contexts. Rarely useful for social media or gaming.",
    weakness: "Recognized specifically as a BOM by many systems, which strip it automatically. Lowest success rate on games and apps.",
  },
  {
    code: "U+2060",
    name: "Word Joiner",
    abbr: "WJ",
    category: "Format",
    renderWidth: "Zero (0px)",
    mobileSupport: "✅ Good",
    gamingSupport: "⚠️ Mixed",
    socialSupport: "✅ Good",
    recommended: false,
    origin: "Unicode 3.2 (2002) — Introduced to replace the BOM (U+FEFF) as a line-break prevention character, without the byte-order ambiguity.",
    howItLooks: "Zero width. Invisible in all standard fonts.",
    bestFor: "Preventing line breaks in text editors and HTML. Useful alternative where U+200B is blocked.",
    weakness: "Less commonly tested as a blank character — limited community data on platform-specific success rates.",
  },
];

const platformSupport = [
  { platform: "WhatsApp", best: "U+3164", count: "1×", works: "✅ Reliable", note: "Works for blank messages and status. U+200B also works on most devices." },
  { platform: "Discord", best: "U+3164 / U+2800", count: "1×", works: "✅ Reliable", note: "Both pass for display names and server nicknames. U+2800 is the fallback after updates." },
  { platform: "Instagram", best: "U+2800", count: "1×", works: "✅ Reliable", note: "U+2800 specifically resists Instagram's whitespace collapse. Use for bio and highlight names." },
  { platform: "TikTok", best: "U+3164", count: "1×", works: "✅ Reliable", note: "Works for display name (above @username). The @username itself cannot be made invisible." },
  { platform: "PUBG Mobile", best: "U+3164", count: "1–2×", works: "✅ Reliable", note: "One or two copies pass global PUBG Mobile validation." },
  { platform: "BGMI", best: "U+3164", count: "2–3×", works: "✅ Reliable", note: "India servers enforce stricter minimums — always use 3 copies as default." },
  { platform: "Free Fire", best: "U+3164", count: "1–2×", works: "✅ Reliable", note: "Hangul Filler is currently the only reliably passing character in Free Fire." },
  { platform: "Roblox", best: "U+3164", count: "3×", works: "⚠️ Partial", note: "Requires minimum 3 characters. Stricter than most games. Test before committing." },
  { platform: "Fortnite", best: "U+2800", count: "1–2×", works: "⚠️ Partial", note: "Epic Games filters U+3164 more aggressively than other games. U+2800 has better results." },
  { platform: "Twitter / X", best: "U+3164", count: "1×", works: "⚠️ Partial", note: "Works in display name but Twitter backend sometimes strips on save. More reliable in tweet text." },
  { platform: "YouTube", best: "U+2800", count: "1×", works: "✅ Reliable", note: "Description and bio spacing. U+2800 preserves section breaks that regular spaces collapse." },
  { platform: "Telegram", best: "U+200B", count: "1×", works: "✅ Reliable", note: "ZWSP and Hangul Filler both work in Telegram bios and messages." },
];

const advancedTechniques = [
  {
    title: "Combining multiple code points for unique spacing",
    desc: "Using different invisible characters in sequence — for example U+200B followed by U+3164 — creates spacing patterns that differ from using either character alone. On some text rendering engines this produces subtly different visual gaps, useful for creating distinct section breaks in long bios.",
    code: "U+200B + U+3164 + U+200B",
    useCase: "Long Instagram captions with multiple sections",
  },
  {
    title: "Unicode normalization awareness",
    desc: "Some platforms run Unicode Normalization Form C (NFC) or NFC-COMPAT on submitted text before storing it. This can convert certain invisible characters into their normalized equivalents or strip them entirely. Characters like U+3164 are not subject to normalization (they are base characters, not combining marks), which is part of why they are more reliable.",
    code: "U+3164 is NFC-stable",
    useCase: "Any platform with backend text normalization (most major apps)",
  },
  {
    title: "OEM clipboard bypass via Notes app",
    desc: "Oppo, Vivo, and Realme devices running ColorOS or Funtouch OS have clipboard managers that automatically strip non-ASCII characters. The workaround: paste the invisible character into the built-in Notes app first, then re-copy from there. This forces the clipboard to register and preserve the character.",
    code: "Copy → Notes → Re-copy → Paste",
    useCase: "ColorOS, Funtouch OS, MIUI Android devices",
  },
  {
    title: "Arrow key verification method",
    desc: "To verify that an invisible character is present in a text field without any external tools: click just before where you pasted the character and press the right arrow key once. If your cursor moves one position before reaching the next visible character, the invisible character is confirmed present.",
    code: "→ cursor moves = character is there",
    useCase: "Verifying invisible characters in any text field",
  },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-black overflow-x-hidden w-full">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      <div className="w-[min(1120px,94%)] max-w-full mx-auto py-8 flex flex-col lg:flex-row gap-8 items-start overflow-x-hidden">

        <article className="flex-1 min-w-0 w-full max-w-full overflow-x-hidden">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-6">
            <ol className="flex items-center gap-1 flex-wrap">
              <li><Link href="/" className="hover:text-blue-500 transition">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/blog/" className="hover:text-blue-500 transition">Blog</Link></li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-600 font-medium">Unicode Invisible Characters Complete Guide 2026</li>
            </ol>
          </nav>

          {/* Category + Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">Unicode</span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">Complete Guide</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ Updated {updatedDate}</span>

            <span className="text-sm text-gray-400">· 14 min read</span>
            <span className="text-sm text-gray-400">· By <span className="text-gray-600 font-medium">Subhan Akhtar</span></span>
          </div>

          {/* H1 */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">
            Unicode Invisible Characters 2026:{" "}
            <span className="text-blue-600">Complete Guide — Every Code Point Explained</span>
          </h1>

          {/* Badge row */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              "✓ U+200B ZWSP",
              "✓ U+3164 Hangul Filler",
              "✓ U+2800 Braille Blank",
              "✓ U+FEFF BOM",
              "✓ ASCII vs Unicode",
              "✓ 12 Platform Support",
              "✓ Tested June 2026",
            ].map((b) => (
              <span key={b} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                {b}
              </span>
            ))}
          </div>

          {/* Intro */}
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
            A blank Discord username. An empty WhatsApp message bubble. A PUBG lobby
            entry with no visible name. These all exist because of a specific category
            of characters built into the Unicode standard — characters that are
            technically present in text but render nothing visible on screen.
          </p>
          <p className="text-base text-gray-700 leading-relaxed mb-4">
            This guide covers everything about Unicode invisible characters: what Unicode
            itself is, how the standard assigns code points, why invisible characters
            exist in the first place, what each major code point does differently, and
            exactly where each one works across the platforms people use in 2026.
          </p>
          <p className="text-base text-gray-700 leading-relaxed mb-8">
            If you have been copying invisible characters without understanding what they
            actually are — or if you want to know why one works on BGMI but fails on
            Fortnite — this is the reference.
          </p>

          {/* TABLE OF CONTENTS */}
          <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h2>
            <ol className="space-y-2 text-sm text-blue-600">
              {[
                ["#what-is-unicode", "What Is Unicode? The Standard Explained"],
                ["#how-code-points-work", "How Code Points Work — U+XXXX Format"],
                ["#ascii-vs-unicode", "ASCII vs Unicode: The Key Differences"],
                ["#why-invisible-chars-exist", "Why Invisible Characters Exist in Unicode"],
                ["#how-they-pass-validation", "How Invisible Characters Pass Input Validation"],
                ["#complete-list", "Complete List of Unicode Invisible Characters"],
                ["#character-deep-dives", "Deep Dive: The 3 Characters You Actually Need"],
                ["#platform-support", "Platform Support Table — 12 Platforms (June 2026)"],
                ["#how-browsers-handle", "How Browsers and Apps Handle Unicode"],
                ["#advanced-techniques", "Advanced Techniques"],
                ["#quick-reference", "Quick Reference: Best Character Per Use Case"],
                ["#faq", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}><a href={href} className="hover:underline">{label}</a></li>
              ))}
            </ol>
          </div>

          {/* ── SECTION 1: WHAT IS UNICODE ── */}
          <section id="what-is-unicode" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              What Is Unicode?{" "}
              <span className="text-blue-600">The Standard Explained</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Every character that appears on any screen anywhere in the world needs
              a number. Computers do not store letters — they store numbers, and then
              look up which shape to draw for each number. A text encoding standard is
              the master dictionary that defines those number-to-character mappings.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Unicode is the universal version of that dictionary. Developed in the late
              1980s and formally released in 1991 by the Unicode Consortium — a nonprofit
              organization that includes Apple, Google, Microsoft, Adobe, Meta, and others
              — Unicode assigns a unique number called a code point to every character
              used in every written language on Earth, plus symbols, mathematical notation,
              emojis, and technical characters.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The Unicode 15.1 standard, released in September 2023, covers 149,186
              characters across 161 scripts. Every time you send a message, load a webpage,
              or type in an app — regardless of whether you are using English, Arabic,
              Japanese, or emoji — Unicode is what makes it display correctly on the
              other end.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg mb-4">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Why this matters for invisible characters:</strong> Because Unicode
                covers every language and script on earth, it includes characters from
                writing systems that work completely differently from English — including
                characters that were designed to occupy a position in a text stream without
                displaying any visible shape. These are the characters we use for blank
                usernames and empty messages.
              </p>
            </div>
          </section>

          {/* ── SECTION 2: CODE POINTS ── */}
          <section id="how-code-points-work" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              How Code Points Work —{" "}
              <span className="text-blue-600">The U+XXXX Format</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Every character in Unicode is identified by a code point — a unique number
              written in hexadecimal format. The standard notation is{" "}
              <code className="bg-gray-100 px-1 rounded text-sm font-mono">U+XXXX</code>,
              where U+ signals "this is a Unicode code point" and XXXX is the hexadecimal
              number.
            </p>
            <div className="bg-gray-900 rounded-lg p-5 my-6 overflow-x-auto">
              <p className="text-green-400 text-xs sm:text-sm font-mono mb-3 whitespace-pre">// Examples of Unicode code points:</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Letter "A"          →  U+0041</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Letter "a"          →  U+0061</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Regular space       →  U+0020</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Heart emoji ❤️      →  U+2764</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Zero-Width Space    →  U+200B  ← invisible</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Hangul Filler       →  U+3164  ← invisible</p>
              <p className="text-green-400 text-xs sm:text-sm font-mono whitespace-pre">Braille Blank       →  U+2800  ← invisible</p>
            </div>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              When you type any character, your device converts your input to its Unicode
              code point and stores that number. When text is displayed, the device reads
              the stored code points and draws the corresponding shapes from the active
              font. For invisible characters, the font definition says "draw nothing" or
              "draw zero pixels" — so the code point is stored and recognized, but
              nothing appears on screen.
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>Key insight:</strong> The invisibility is a property of the font's
                glyph definition for that code point, not a property of the character
                itself. The character is fully real — stored, counted, and recognized as
                text. Only the rendering step produces nothing.
              </p>
            </div>
          </section>

          {/* ── SECTION 3: ASCII VS UNICODE ── */}
          <section id="ascii-vs-unicode" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              ASCII vs Unicode:{" "}
              <span className="text-blue-600">The Key Differences</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Before Unicode, the dominant standard was ASCII — the American Standard Code
              for Information Interchange, developed in 1963. Understanding the difference
              explains why Unicode invisible characters pass validation checks that regular
              ASCII spaces do not.
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-xs sm:text-sm min-w-[480px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Feature</th>
                    <th className="text-left px-4 py-3 font-semibold">ASCII</th>
                    <th className="text-left px-4 py-3 font-semibold">Unicode</th>
                  </tr>
                </thead>
                <tbody>
                  {asciiVsUnicode.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.feature}</td>
                      <td className="px-4 py-3 text-gray-700">{row.ascii}</td>
                      <td className="px-4 py-3 text-gray-700">{row.unicode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The critical difference for invisible text: ASCII contains no invisible
              characters. The only whitespace ASCII has is the regular space (U+0020),
              the tab (U+0009), and line breaks. Every platform knows these characters
              and handles them explicitly — spaces get trimmed from field edges, tabs get
              converted, line breaks get processed. Nothing slips through.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              Unicode's invisible characters — Hangul Filler, Braille Pattern Blank,
              Zero-Width Space — exist outside the ASCII range and are classified as
              language characters rather than whitespace. Most platform validators were
              built to handle ASCII whitespace specifically. Unicode language characters
              from Korean or Braille blocks are treated as valid text content, which is
              exactly why they pass blank-field checks that a plain space would fail.
            </p>
          </section>
          {/* ================= UTF-8 ENCODING AND BYTE-LEVEL BEHAVIOR ================= */}
          <section id="utf8-encoding" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              UTF-8 Encoding — What Actually Happens at the Byte Level
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The ASCII vs Unicode table above notes that UTF-8 uses 1–4 bytes per
              character, but doesn't break down what that means for the specific
              invisible characters covered in this guide — worth doing, since it
              explains a failure mode that shows up occasionally when text is copied
              between systems with different encoding assumptions.
            </p>

            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-xs sm:text-sm min-w-[520px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Character</th>
                    <th className="text-left px-4 py-3 font-semibold">Code Point</th>
                    <th className="text-left px-4 py-3 font-semibold">UTF-8 Bytes</th>
                    <th className="text-left px-4 py-3 font-semibold">UTF-16 Bytes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { c: "Regular space", cp: "U+0020", u8: "1 byte", u16: "2 bytes" },
                    { c: "Zero-Width Space", cp: "U+200B", u8: "3 bytes", u16: "2 bytes" },
                    { c: "Hangul Filler", cp: "U+3164", u8: "3 bytes", u16: "2 bytes" },
                    { c: "Braille Pattern Blank", cp: "U+2800", u8: "3 bytes", u16: "2 bytes" },
                    { c: "No-Break Space", cp: "U+00A0", u8: "2 bytes", u16: "2 bytes" },
                  ].map((row, i) => (
                    <tr key={row.cp} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.c}</td>
                      <td className="px-4 py-3 font-mono text-blue-600">{row.cp}</td>
                      <td className="px-4 py-3 text-gray-700">{row.u8}</td>
                      <td className="px-4 py-3 text-gray-700">{row.u16}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              A practical consequence: Hangul Filler and Braille Pattern Blank take up
              three bytes each in UTF-8, compared to one byte for a regular space or
              English letter. On platforms that count storage size rather than
              character count for limits — rare, but it does happen in some legacy
              database fields — an invisible character can eat more of a byte-based
              limit than its single-character count would suggest.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              The more common real-world issue is encoding mismatch rather than byte
              count: if text passes through a system assuming an older encoding like
              Latin-1 or Windows-1252 instead of UTF-8 — something that still happens
              with older CMS platforms, some email systems, and legacy databases — a
              multi-byte character like U+3164 can get split and reassembled
              incorrectly, showing up as a string of garbled symbols (commonly called
              mojibake) instead of rendering blank or being preserved. This is a
              different failure mode from the platform-filtering issues covered
              elsewhere in this guide — the character isn't being rejected, it's being
              misinterpreted at the encoding layer before validation even happens.
            </p>
          </section>

          {/* ================= MISSING FROM THE LIST: BIDI CONTROL CHARACTERS ================= */}
          <section id="bidi-control-characters" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Bidirectional Control Characters (Not Covered Above)
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The eight-character list above covers the characters with the most
              general-purpose use, but leaves out a category referenced elsewhere on
              this site: bidirectional (bidi) control marks. These are worth adding to
              a complete reference, since they behave differently from the
              format/whitespace characters already covered.
            </p>

            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-xs sm:text-sm min-w-[560px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Code</th>
                    <th className="text-left px-4 py-3 font-semibold">Name</th>
                    <th className="text-left px-4 py-3 font-semibold">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { c: "U+200E", n: "Left-to-Right Mark (LRM)", p: "Forces surrounding text to be treated as left-to-right, without adding any visible character — used to keep Latin words readable inside Arabic or Hebrew sentences." },
                    { c: "U+200F", n: "Right-to-Left Mark (RLM)", p: "The mirror of LRM — forces right-to-left directional treatment for a span of otherwise ambiguous text (like a number) inside RTL content." },
                    { c: "U+202A–U+202E", n: "Embedding & Override controls", p: "A stronger set of directional controls that can force an entire span of text to render in the opposite direction — this is the mechanism behind the filename-spoofing technique used in some phishing attacks." },
                  ].map((row, i) => (
                    <tr key={row.c} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-mono text-blue-600 font-semibold whitespace-nowrap">{row.c}</td>
                      <td className="px-4 py-3 text-gray-900 font-medium whitespace-nowrap">{row.n}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs leading-relaxed">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Functionally, LRM and RLM behave like the other invisible characters in
              this guide for basic blank-text purposes — they pass validation the same
              way, and platforms generally treat them as legitimate language-support
              characters rather than filtering them. Where they differ is intent: using
              a Hangul Filler is purely cosmetic, while a bidi mark actually changes how
              surrounding characters are laid out, which matters if the invisible
              character is placed next to numbers, punctuation, or mixed-script text
              rather than used entirely on its own.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              The stronger embedding/override controls are worth knowing about mainly
              for security awareness rather than for blank-text formatting — they're
              the mechanism referenced in the detector tool's security section
              elsewhere on this site, where a filename or link can be made to display
              differently from its actual underlying text. They're not a recommended
              choice for the everyday blank-username and empty-message use cases this
              guide otherwise focuses on.
            </p>
          </section>
          {/* ── SECTION 4: WHY THEY EXIST ── */}
          <section id="why-invisible-chars-exist" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Why Invisible Characters{" "}
              <span className="text-blue-600">Exist in Unicode</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              None of the invisible characters in Unicode were designed for blank
              usernames. They all have legitimate technical and linguistic purposes.
              Understanding those purposes explains their behavior on different platforms.
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "Word-break control for scripts without spaces",
                  body: "Languages like Thai, Tibetan, and Khmer do not use visible spaces between words. When these scripts are displayed in digital text, software needs to know where words end for line-breaking purposes. Zero-Width Space (U+200B) provides that invisible word-boundary marker without adding any visible gap.",
                  chars: "U+200B, U+200C, U+200D",
                },
                {
                  title: "Typography placeholders in syllabic scripts",
                  body: "Korean Hangul is a syllabic script where each syllable is composed of multiple letters. When a syllable position has not yet been filled — for example, during live text input — the Hangul Filler (U+3164) holds the space. This is a normal part of Korean text processing, which is why U+3164 passes through validators that treat it as a legitimate language character.",
                  chars: "U+3164",
                },
                {
                  title: "Accessibility character encoding",
                  body: "Braille Pattern Blank (U+2800) is the first character in the Unicode Braille Patterns block. It represents a Braille cell with no raised dots — blank Braille. Because it is part of the Braille accessibility block, platforms avoid filtering it to remain accessible to screen reader and Braille display users.",
                  chars: "U+2800",
                },
                {
                  title: "File encoding markers",
                  body: "Zero-Width No-Break Space (U+FEFF), also known as the Byte Order Mark, appears at the beginning of Unicode text files to signal how the bytes in the file are ordered. It is invisible in text but essential for file processing systems to interpret encoding correctly.",
                  chars: "U+FEFF",
                },
                {
                  title: "Line-break prevention",
                  body: "Word Joiner (U+2060) and No-Break Space (U+00A0) prevent specific line-break positions. They let typographers and developers control exactly where text wraps without inserting a visible forced space. These are standard professional typography tools.",
                  chars: "U+2060, U+00A0",
                },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                    <code className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-mono">{item.chars}</code>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 5: VALIDATION ── */}
          <section id="how-they-pass-validation" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              How Invisible Characters{" "}
              <span className="text-blue-600">Pass Input Validation</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The most common question: why does pasting U+3164 into a username field
              work, while leaving the field completely empty or using a regular space does
              not?
            </p>
            <div className="bg-gray-900 rounded-lg p-5 my-6 overflow-x-auto">
              <p className="text-green-400 text-xs sm:text-sm font-mono mb-3 whitespace-pre">// What happens at each step:</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Empty field &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ length = 0 &nbsp;&nbsp;&nbsp;&nbsp;→ "Required field" → REJECTED ✕</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">Regular space &nbsp;&nbsp;→ trimmed &nbsp;&nbsp;&nbsp;&nbsp;→ length = 0 &nbsp;&nbsp;&nbsp;&nbsp;→ REJECTED ✕</p>
              <p className="text-white text-xs sm:text-sm font-mono mb-1 whitespace-pre">U+200B (ZWSP) &nbsp;&nbsp;→ length = 1 &nbsp;&nbsp;→ not whitespace → ACCEPTED ✓</p>
              <p className="text-green-400 text-xs sm:text-sm font-mono whitespace-pre">U+3164 (Hangul) → length = 1 &nbsp;&nbsp;→ Korean letter &nbsp;→ ACCEPTED ✓ (renders blank)</p>
            </div>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Validators check for character count, not visual output. An invisible
              Unicode character has a character count of 1. The validator sees a
              non-empty field and accepts it. The rendering engine then draws nothing for
              that character, so the result looks blank.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                <p className="font-bold text-red-800 text-sm mb-2">Why regular spaces fail</p>
                <p className="text-sm text-gray-700">
                  Platforms explicitly trim ASCII whitespace (U+0020) from the start and
                  end of text fields before checking length. It is a standard security and
                  UX practice. After trimming, a space-only field has length 0 and is
                  rejected.
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                <p className="font-bold text-green-800 text-sm mb-2">Why U+3164 passes</p>
                <p className="text-sm text-gray-700">
                  Hangul Filler is not in the ASCII whitespace category. Platforms that
                  trim ASCII spaces do not trim Korean language characters. U+3164 stays
                  in the field after processing, so the length check sees 1 character
                  and passes.
                </p>
              </div>
            </div>
          </section>

          {/* ── SECTION 6: COMPLETE LIST ── */}
          <section id="complete-list" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Complete List of{" "}
              <span className="text-blue-600">Unicode Invisible Characters</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The Unicode standard contains dozens of whitespace and format characters.
              These 8 are the ones with practical uses for blank usernames, empty messages,
              and text formatting. Tested across platforms in June 2026.
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6 -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-xs sm:text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Code</th>
                    <th className="text-left px-4 py-3 font-semibold">Name</th>
                    <th className="text-left px-4 py-3 font-semibold">Width</th>
                    <th className="text-left px-4 py-3 font-semibold">Mobile</th>
                    <th className="text-left px-4 py-3 font-semibold">Gaming</th>
                    <th className="text-left px-4 py-3 font-semibold">Social</th>
                  </tr>
                </thead>
                <tbody>
                  {characterList.map((char, i) => (
                    <tr key={char.code} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-mono text-blue-600 font-semibold whitespace-nowrap">
                        <span className="flex items-center gap-1">
                          {char.code}
                          {char.recommended && (
                            <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-bold">★</span>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-900 font-medium whitespace-nowrap">{char.name}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">{char.renderWidth}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{char.mobileSupport}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{char.gamingSupport}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{char.socialSupport}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400">★ = recommended starting point for general use</p>
          </section>

          {/* ── SECTION 7: DEEP DIVES ── */}
          <section id="character-deep-dives" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Deep Dive:{" "}
              <span className="text-blue-600">The 3 Characters You Actually Need</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Of the eight characters in the table above, three account for over 95% of
              real-world invisible character use in 2026. Here is everything you need to
              know about each one.
            </p>
            <div className="space-y-6">
              {characterList.filter(c => ["U+3164", "U+2800", "U+200B"].includes(c.code)).map((char) => (
                <div key={char.code} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <code className="font-mono text-blue-600 font-bold text-lg">{char.code}</code>
                    <span className="text-lg font-bold text-gray-900">{char.name}</span>
                    {char.recommended && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">Most Recommended</span>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700 mb-4">
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Origin</p>
                      <p className="leading-relaxed">{char.origin}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">How it looks</p>
                      <p className="leading-relaxed">{char.howItLooks}</p>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-green-50 rounded p-3">
                      <p className="text-xs font-bold text-green-700 uppercase mb-1">Best for</p>
                      <p className="text-gray-700">{char.bestFor}</p>
                    </div>
                    <div className="bg-red-50 rounded p-3">
                      <p className="text-xs font-bold text-red-700 uppercase mb-1">Weakness</p>
                      <p className="text-gray-700">{char.weakness}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 8: PLATFORM SUPPORT ── */}
          <section id="platform-support" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Platform Support Table —{" "}
              <span className="text-blue-600">12 Platforms (June 2026)</span>
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full text-xs sm:text-sm min-w-[680px]">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Platform</th>
                    <th className="text-left px-4 py-3 font-semibold">Best Character</th>
                    <th className="text-left px-4 py-3 font-semibold">Count</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                    <th className="text-left px-4 py-3 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {platformSupport.map((row, i) => (
                    <tr key={row.platform} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{row.platform}</td>
                      <td className="px-4 py-3 font-mono text-blue-600 text-xs whitespace-nowrap">{row.best}</td>
                      <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{row.count}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-xs font-semibold"
                        style={{ color: row.works.includes("Reliable") ? "#16a34a" : "#d97706" }}>
                        {row.works}
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs leading-relaxed">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700">
                <strong>How to use this table:</strong> Start with the recommended character
                for your platform. If it fails, switch between U+3164 and U+2800 and
                increase the count by one. If both fail after an update, wait 24–48 hours —
                filter changes on most platforms are reverted quickly after community reports.
              </p>
            </div>
          </section>

          {/* ── SECTION 9: HOW BROWSERS HANDLE ── */}
          <section id="how-browsers-handle" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              How Browsers and Apps{" "}
              <span className="text-blue-600">Handle Unicode</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The same invisible character can behave differently depending on whether you
              are using it in a desktop browser, a mobile app, or a PC game client.
              Here is why:
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "Desktop browsers (Chrome, Firefox, Safari, Edge)",
                  detail: "Modern desktop browsers implement full Unicode support with minimal filtering. They do not strip invisible characters from input fields — that is left to the server-side validation of the platform. This is why invisible characters often work more reliably when you access a platform through its web version on desktop rather than through a dedicated mobile app.",
                  status: "Highest compatibility",
                  statusColor: "bg-green-100 text-green-700",
                },
                {
                  title: "Mobile apps (iOS and Android)",
                  detail: "Mobile apps implement their own text validation layer, which is often stricter than the web version of the same platform. OEM Android skins add another layer — ColorOS (Oppo/Realme), Funtouch OS (Vivo), and MIUI (Xiaomi) all have clipboard managers that can strip invisible characters before they even reach the app. U+3164 survives these filters more often than other characters.",
                  status: "Moderate — use U+3164",
                  statusColor: "bg-yellow-100 text-yellow-700",
                },
                {
                  title: "Game clients (PUBG Mobile, BGMI, Free Fire, Roblox)",
                  detail: "Game clients have the most variable behavior. They apply custom validation on top of the OS text handling. BGMI's India-specific server validation is stricter than PUBG Mobile's global build — requiring more copies of the same character. Game clients also tend to tighten filters briefly after each major update, then relax within 48 hours. U+3164 is the most successful character across all major mobile game titles.",
                  status: "Variable — test after updates",
                  statusColor: "bg-orange-100 text-orange-700",
                },
                {
                  title: "PC game clients (Steam, Epic Games)",
                  detail: "PC games typically use the platform's display name system rather than in-game custom name systems. PUBG: Battlegrounds on Steam uses Steam profile names — set at steamcommunity.com. Steam's backend accepts most Unicode characters, but U+2800 and U+00A0 have better PC success rates than U+3164.",
                  status: "Use U+2800 for PC",
                  statusColor: "bg-blue-100 text-blue-700",
                },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.statusColor}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 10: ADVANCED TECHNIQUES ── */}
          <section id="advanced-techniques" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Advanced Techniques —{" "}
              <span className="text-blue-600">Beyond Basic Copy-Paste</span>
            </h2>
            <div className="space-y-4">
              {advancedTechniques.map((item, i) => (
                <div key={i} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <p className="font-semibold text-gray-900 text-sm mb-2">{item.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{item.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    <div className="bg-gray-100 rounded px-3 py-1.5">
                      <span className="text-xs font-bold text-gray-500 uppercase">Method: </span>
                      <code className="text-xs text-blue-600 font-mono">{item.code}</code>
                    </div>
                    <div className="bg-blue-50 rounded px-3 py-1.5">
                      <span className="text-xs font-bold text-gray-500 uppercase">Use case: </span>
                      <span className="text-xs text-gray-700">{item.useCase}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── QUICK REFERENCE ── */}
          <section id="quick-reference" className="mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Quick Reference:{" "}
              <span className="text-blue-600">Best Character Per Use Case</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { useCase: "WhatsApp blank message", char: "U+3164", count: "1×", note: "Activates the send button" },
                { useCase: "Discord invisible username", char: "U+3164 or U+2800", count: "1×", note: "Both reliable in 2026" },
                { useCase: "Instagram bio spacing", char: "U+2800", count: "1× per line", note: "Resists Instagram whitespace collapse" },
                { useCase: "Instagram highlight name blank", char: "U+2800", count: "1×", note: "Icon appears with no visible label" },
                { useCase: "TikTok blank display name", char: "U+3164", count: "1×", note: "@username still visible — only display name" },
                { useCase: "PUBG Mobile blank name", char: "U+3164", count: "1–2×", note: "Use 2 copies after seasonal updates" },
                { useCase: "BGMI blank name", char: "U+3164", count: "3×", note: "Always use 3 — India server minimum" },
                { useCase: "Free Fire invisible name", char: "U+3164", count: "1–2×", note: "Only character that reliably passes" },
                { useCase: "Roblox blank username", char: "U+3164", count: "3×", note: "3 minimum — test before committing" },
                { useCase: "HTML/web spacing", char: "U+00A0", count: "as needed", note: "Non-breaking space — standard web tool" },
                { useCase: "PC / Steam invisible name", char: "U+2800", count: "1–2×", note: "Better PC font support than U+3164" },
                { useCase: "General text formatting", char: "U+200B", count: "1×", note: "Zero-width — works in most editors" },
              ].map((item) => (
                <div key={item.useCase} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                  <p className="font-semibold text-gray-900 text-sm mb-1">{item.useCase}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <code className="font-mono text-blue-600 text-xs bg-blue-50 px-2 py-0.5 rounded">{item.char}</code>
                    <span className="text-xs text-gray-500">{item.count}</span>
                    <span className="text-xs text-gray-400">— {item.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── FAQ ── */}
          <section id="faq" className="bg-gray-50 rounded-xl py-10 px-6 border border-gray-200 mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
              {[
                {
                  q: "What is a Unicode invisible character?",
                  a: "A character with a valid Unicode code point that renders with no visible shape. Systems treat it as real text — it passes validation, counts toward character limits — but the font draws nothing for it. These characters were built for specific linguistic and typographic purposes, not for blank usernames.",
                },
                {
                  q: "What is the difference between Unicode and ASCII?",
                  a: "ASCII covers 128 characters (English only, created 1963). Unicode covers 149,000+ characters across all world scripts (released 1991). ASCII has no invisible characters. Unicode includes many — from Korean typography, Braille blocks, and text formatting tools — which is where blank characters come from.",
                },
                {
                  q: "Which Unicode invisible character works on the most platforms in 2026?",
                  a: "U+3164 (Hangul Filler) has the widest support in 2026 — WhatsApp, TikTok, PUBG, BGMI, Free Fire, Discord, and most social bios. U+2800 (Braille Pattern Blank) is the best backup, especially for Instagram and PC environments.",
                },
                {
                  q: "Why do invisible characters pass username validation but regular spaces do not?",
                  a: "Regular spaces (U+0020) are ASCII and are explicitly stripped by platform validators from field edges. Unicode invisible characters like U+3164 are classified as Korean language characters — not whitespace — so validators treat them as valid text content and let them through.",
                },
                {
                  q: "Is using Unicode invisible characters safe?",
                  a: "Yes for standard uses. They are plain text — not executable code. The only practical risks are violating a platform's specific terms of service, or having the characters stripped by a future update. Neither is dangerous to your device.",
                },
                {
                  q: "Will Unicode update and break invisible characters?",
                  a: "Very unlikely. Unicode is designed for strict backward compatibility — characters added decades ago still work. U+200B has been in the standard since 2002. U+3164 since 1993. The Unicode Consortium's core principle is that removing or changing existing code points would break existing text data worldwide.",
                },
                {
                  q: "Can invisible characters affect SEO or search rankings?",
                  a: "Using invisible characters to hide keywords from users but show them to search engines is against Google's webmaster guidelines and can result in manual penalties. Using them for legitimate formatting (bio spacing, blank usernames) has no SEO impact on search rankings.",
                },
                {
                  q: "Can I use invisible characters in code or programming?",
                  a: "Technically yes, but strongly inadvisable. Invisible characters in source code cause extremely difficult-to-debug issues — a variable name containing an invisible character looks identical to one without it but is treated as a different identifier. This has been used in supply-chain attacks on open-source packages. Never use invisible characters in code.",
                },
              ].map((item) => (
                <details key={item.q} className="group border-b border-slate-700 pb-4 last:border-b-0 last:pb-0">
                  <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                    <h3 className="text-sm pr-4">{item.q}</h3>
                    <span className="transition-transform group-open:rotate-180 ml-3 flex-shrink-0 text-slate-400">▼</span>
                  </summary>
                  <p className="mt-4 text-slate-400 border-t border-slate-700 pt-3 text-sm leading-relaxed">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
          {/* ── CTA ── */}
          <section className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Copy the Right Invisible Character for Your Platform
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Every use case in this guide comes down to the same first step: copy the
              right Unicode invisible character. Use our generator to get U+3164, U+2800,
              or any other code point instantly — one click, no setup.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              Start with <strong>U+3164 (Hangul Filler)</strong> for games and mobile
              social media. Switch to <strong>U+2800 (Braille Pattern Blank)</strong> for
              Instagram and PC platforms.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/"
                className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors">
                Copy Invisible Character →
              </Link>
              <Link href="/blog/"
                className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors">
                ← Back to Blog
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              All platform tests conducted June 2026. Platform behavior changes with app
              updates — return here for current fixes if a character stops working.
              · Last updated: June 2026
            </p>
          </section>

        </article>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="w-full lg:w-[280px] shrink-0">
          <RightSidebar />
        </div>

      </div>

      <InvisibleFooter />
    </main>
  );
}