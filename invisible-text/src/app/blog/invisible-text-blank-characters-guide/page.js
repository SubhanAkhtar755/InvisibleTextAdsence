// app/blog/invisible-text-blank-characters-guide-2026/page.jsx

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import { blogUpdatedDates } from "@/lib/blogUpdatedDates";

const slug = "invisible-text-blank-characters-guide";

const updatedDate = blogUpdatedDates[slug];

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Invisible Text & Blank Characters: Complete Guide 2026 (All Platforms)",
  description:
    "Everything you need to know about invisible text and blank Unicode characters in 2026. Which characters work where, how to copy them, platform-by-platform compatibility, and how to fix common problems.",
  alternates: {
    canonical: "https://invisiblemsg.com/blog/invisible-text-blank-characters-guide/",
  },
  openGraph: {
    title: "Invisible Text & Blank Characters: Complete Guide 2026 (All Platforms)",
    description:
      "Master invisible text in 2026. Covers all Unicode blank characters, how to copy and paste them, compatibility across gaming, social media, and messaging platforms, plus troubleshooting tips.",
    url: "https://invisiblemsg.com/blog/invisible-text-blank-characters-guide/",
    siteName: "InvisibleMsg",
    type: "article",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Invisible Text & Blank Characters: Complete Guide 2026 (All Platforms)",
    description:
      "Comprehensive guide to invisible Unicode characters in 2026. Covers character types, copy methods, platform compatibility across gaming, social media, and messaging apps, plus common fixes.",
    url: "https://invisiblemsg.com/blog/invisible-text-blank-characters-guide/",
    datePublished: "2026-05-15",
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
      "invisible text, blank characters, Unicode invisible character, blank space copy paste, invisible text generator, blank name PUBG, blank WhatsApp message, Discord invisible name, Hangul Filler U+3164, zero width space",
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
        name: "Invisible Text Complete Guide 2026",
        item: "https://invisiblemsg.com/blog/invisible-text-blank-characters-guide/",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is invisible text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Invisible text refers to Unicode characters that register as valid text input but render as blank space on screen. They differ from a regular spacebar press — platforms that strip empty spaces still accept these characters because they are technically non-empty Unicode code points.",
        },
      },
      {
        "@type": "Question",
        name: "Which invisible character works on the most platforms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Hangul Filler (U+3164) has the broadest compatibility across gaming platforms, social media, and messaging apps in 2026. Braille Pattern Blank (U+2800) is the best backup when U+3164 is blocked.",
        },
      },
      {
        "@type": "Question",
        name: "Is it safe to use invisible characters on social media?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes for formatting, profile aesthetics, and fun messaging. Avoid using invisible characters to hide spam links, deceive other users, or bypass platform rules — that can result in account restrictions.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my invisible character show as a box or question mark?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your device's fonts don't include a rendering for that specific Unicode code point. Switch to the Hangul Filler (U+3164) — it has the widest font support across Android, iOS, Windows, and macOS.",
        },
      },
      {
        "@type": "Question",
        name: "Do invisible characters count toward character limits?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the platform. Most social media apps count invisible characters as 0 or 1 character. Gaming name fields count them normally — which is why you need at least 1–2 characters to pass name validation.",
        },
      },
    ],
  },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const characterTypes = [
  {
    name: "Hangul Filler",
    code: "U+3164",
    width: "Normal",
    bestFor: "Gaming usernames, Discord, most platforms",
    compatibility: "★★★★★",
    recommended: true,
  },
  {
    name: "Braille Pattern Blank",
    code: "U+2800",
    width: "Normal",
    bestFor: "Social media bios, messaging apps",
    compatibility: "★★★★☆",
    recommended: false,
  },
  {
    name: "Zero Width Space",
    code: "U+200B",
    width: "Zero",
    bestFor: "Web formatting, developer use",
    compatibility: "★★★☆☆",
    recommended: false,
  },
  {
    name: "Non-Breaking Space",
    code: "U+00A0",
    width: "Normal",
    bestFor: "Documents, email clients",
    compatibility: "★★★★☆",
    recommended: false,
  },
  {
    name: "Em Space",
    code: "U+2003",
    width: "Wide",
    bestFor: "Typography, formatted documents",
    compatibility: "★★★☆☆",
    recommended: false,
  },
  {
    name: "Ideographic Space",
    code: "U+3000",
    width: "Wide",
    bestFor: "CJK platforms, some Asian apps",
    compatibility: "★★★☆☆",
    recommended: false,
  },
];

const platformCompat = [
  { platform: "WhatsApp", works: "✅ Yes", best: "U+3164 or U+2800", note: "Blank message trick works on all versions" },
  { platform: "Discord", works: "✅ Yes", best: "U+3164", note: "Some characters recently filtered — use U+3164" },
  { platform: "Instagram", works: "✅ Yes", best: "U+2800", note: "Bio line breaks and spacing" },
  { platform: "Twitter / X", works: "✅ Yes", best: "U+200B", note: "Often counts as 0 chars — preserves limit" },
  { platform: "Facebook", works: "✅ Yes", best: "U+3164", note: "Posts, comments, display names" },
  { platform: "TikTok", works: "✅ Yes", best: "U+3164", note: "Bio and username formatting" },
  { platform: "PUBG Mobile", works: "✅ Yes", best: "U+3164", note: "Paste 2× for best results" },
  { platform: "BGMI", works: "✅ Yes", best: "U+3164", note: "Paste 2–3× — stricter validation" },
  { platform: "Fortnite", works: "✅ Yes", best: "U+3164", note: "Via Epic account settings" },
  { platform: "Free Fire", works: "✅ Yes", best: "U+2800", note: "Braille Blank recommended" },
  { platform: "Roblox", works: "⚠️ Partial", best: "U+3164", note: "Display name only, not account name" },
  { platform: "Among Us", works: "✅ Yes", best: "U+3164", note: "Blank lobby name" },
  { platform: "COD Mobile", works: "⚠️ Limited", best: "U+2800", note: "Filters most characters — try U+2800" },
  { platform: "Steam", works: "✅ Yes", best: "U+00A0", note: "Profile name via steamcommunity.com" },
  { platform: "YouTube", works: "✅ Yes", best: "U+3164", note: "Channel name spacing" },
];

const copyMethods = [
  {
    n: "1",
    title: "One-click copy from our generator",
    desc: "Visit our invisible text generator, click Copy next to the character you need. The Hangul Filler is selected by default. Paste anywhere with Ctrl+V (PC) or long-press → Paste (mobile).",
    badge: "Fastest",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    n: "2",
    title: "Manual select and copy",
    desc: "Click inside the dashed character box on our generator, press Ctrl+A to select all, then Ctrl+C to copy. Works on every browser and device when automatic copy is blocked.",
    badge: "Most reliable",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    n: "3",
    title: "Bulk generate multiple characters",
    desc: "Enter the number of invisible characters you need (1–100), click Generate, then copy them all at once. Use this when you need multiple blank spaces or line breaks in a single paste.",
    badge: "For power users",
    badgeColor: "bg-purple-100 text-purple-700",
  },
];

const problems = [
  {
    problem: "Character shows as a box or ▯ symbol",
    cause: "Your device's font set doesn't include a glyph for that Unicode code point.",
    fix: "Switch to Hangul Filler (U+3164) — it has the widest font support across all major operating systems.",
  },
  {
    problem: "Platform rejects the invisible character",
    cause: "The platform's validation layer actively filters that specific Unicode range.",
    fix: "Try a different character — switch from U+3164 to U+2800, or increase the paste count from 1 to 2–3. If still rejected, the platform may have recently updated its filters.",
  },
  {
    problem: "Copy-paste produces nothing",
    cause: "Browser clipboard permissions are blocked, or a clipboard manager stripped the character.",
    fix: "Try the manual select method (Ctrl+A → Ctrl+C inside the character box). On mobile, paste into Notes first, re-copy from Notes, then paste at your destination.",
  },
  {
    problem: "Character works on your device but shows oddly for others",
    cause: "The other person's device or app version uses different font rendering.",
    fix: "Use U+3164 — it has the most consistent rendering across platforms. This is usually a display-only issue; the character functions correctly regardless.",
  },
  {
    problem: "Invisible character stopped working after an app update",
    cause: "The platform tightened Unicode validation in the new version.",
    fix: "Try alternative characters in order: U+2800 → U+00A0 → U+3000. Wait 24–48 hours — many platforms relax stricter filters after user feedback.",
  },
];

const useCases = [
  {
    title: "Blank WhatsApp messages",
    icon: "💬",
    body: "WhatsApp blocks the Send button when the message field is empty. Pasting one invisible character into the field activates the Send button — the recipient sees a completely blank message bubble.",
    link: "/blank-whatsapp-message/",
    linkLabel: "WhatsApp Blank Message Tool →",
  },
  {
    title: "Invisible gaming usernames",
    icon: "🎮",
    body: "In PUBG, Fortnite, Free Fire, and similar games, a blank display name means you don't appear in kill feeds and leaderboards the same way. Competitive players use this for lobby anonymity during ranked grind.",
    link: "/invisible-name-pubg/",
    linkLabel: "PUBG Blank Name Tool →",
  },
  {
    title: "Discord blank nicknames",
    icon: "🎧",
    body: "A blank Discord nickname makes your profile stand out visually. Combined with a custom avatar, it creates a clean, minimal look. Use U+3164 — Discord has started filtering some other invisible characters.",
    link: "/invisible-name-discord/",
    linkLabel: "Discord Invisible Text Tool →",
  },
  {
    title: "Instagram bio formatting",
    icon: "📸",
    body: "Instagram collapses blank lines in bios by default. Pasting invisible characters on otherwise-empty lines preserves the spacing — giving your bio the multi-line formatted look you see on professional accounts.",
    link: "/blank-space-instagram/",
    linkLabel: "Instagram Blank Space Tool →",
  },
  {
    title: "Facebook blank posts",
    icon: "👍",
    body: "Facebook requires text before you can post without an image. An invisible character in the text field satisfies that requirement — the post appears completely blank except for any photos or videos you attach.",
    link: "/facebook-invisible-name/",
    linkLabel: "Facebook Invisible Name Tool →",
  },
  {
    title: "Twitter / X formatting",
    icon: "𝕏",
    body: "Invisible characters create visual paragraph breaks in long tweets and thread posts. Most count as 0 characters toward Twitter's 280-character limit, giving you extra formatting room at no cost.",
    link: "/blank-name-twitter/",
    linkLabel: "Twitter Blank Name Tool →",
  },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BlogPost() {
  return (
<main className="min-h-screen bg-[#f7f9fc] text-black overflow-x-hidden w-full">      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



<div className="w-[min(1120px,94%)] max-w-full mx-auto py-8 flex flex-col lg:flex-row gap-8 items-start overflow-x-hidden">
        {/* ── MAIN CONTENT ── */}
<article className="flex-1 min-w-0 w-full max-w-full overflow-x-hidden">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-6">
            <ol className="flex items-center gap-1 flex-wrap">
              <li><Link href="/" className="hover:text-blue-500 transition">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/blog/" className="hover:text-blue-500 transition">Blog</Link></li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-600 font-medium">Invisible Text Complete Guide 2026</li>
            </ol>
          </nav>

          {/* Category + Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {["Guide", "Unicode", "Gaming", "Social Media"].map((tag) => (
              <span key={tag} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                {tag}
              </span>
            ))}
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ Updated {updatedDate}</span>

            <span className="text-sm text-gray-400">· 12 min read</span>
            <span className="text-sm text-gray-400">· By <span className="text-gray-600 font-medium">Subhan Akhtar</span></span>
          </div>

          {/* H1 */}
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">
            Invisible Text & Blank Characters:{" "}
            <span className="text-blue-600">Complete Guide for 2026</span>
          </h1>

          {/* Badge row */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              "✓ All Platforms",
              "✓ Gaming",
              "✓ Social Media",
              "✓ Messaging",
              "✓ Mobile & Desktop",
            ].map((b) => (
              <span
                key={b}
                className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full"
              >
                {b}
              </span>
            ))}
          </div>

          {/* Intro */}
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
            Blank usernames in PUBG. Empty messages on WhatsApp. Instagram bios with
            perfect line spacing. Invisible Discord nicknames. All of these use the same
            underlying idea — Unicode invisible characters — but they work differently
            depending on where you use them.
          </p>
          <p className="text-base text-gray-700 leading-relaxed mb-8">
            This guide covers everything: what invisible characters actually are, which
            ones work on which platforms in 2026, the three ways to copy them, and
            exactly how to fix the most common problems you'll run into.
          </p>

          {/* TABLE OF CONTENTS */}
          <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h2>
            <ol className="space-y-2 text-sm text-blue-600">
              {[
                ["#what-is-invisible-text", "What Is Invisible Text — And How Does It Actually Work?"],
                ["#character-types", "Types of Invisible Characters (And When to Use Each)"],
                ["#how-to-copy", "3 Ways to Copy Invisible Characters"],
                ["#platform-uses", "Where People Use Invisible Text — Platform by Platform"],
                ["#compatibility-table", "Full Platform Compatibility Table 2026"],
                ["#mobile-vs-desktop", "Mobile vs Desktop — What's Different?"],
                ["#common-problems", "Fixing the 5 Most Common Problems"],
                ["#safety-ethics", "Safe Use and Ethical Considerations"],
                ["#advanced-tips", "Advanced Tips"],
                ["#faq", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:underline">{label}</a>
                </li>
              ))}
            </ol>
          </div>

          {/* ── SECTION 1 ── */}
          <section id="what-is-invisible-text" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              What Is Invisible Text —{" "}
              <span className="text-blue-600">And How Does It Actually Work?</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Invisible text is not a trick or a hack. It refers to specific Unicode
              characters that have a valid code point — meaning your device recognises them
              as real characters — but render as blank space on screen because they carry
              no visual glyph.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The key difference from pressing the spacebar: when you hit the spacebar,
              you create a standard space character (U+0020). Most platforms and apps strip
              leading/trailing standard spaces or reject fields that contain only spaces.
              Invisible Unicode characters bypass this because the platform's validator
              sees a non-empty, non-space character — it just happens to be one that
              displays as nothing.
            </p>
            <div className="bg-gray-900 rounded-lg p-5 mb-6">
              <p className="text-green-400 text-sm font-mono mb-2">// What a platform validator sees:</p>
              <p className="text-white text-sm font-mono mb-1">Spacebar only &nbsp;&nbsp;&nbsp;→ U+0020 &nbsp;→ stripped as "empty" → REJECTED</p>
              <p className="text-white text-sm font-mono mb-1">Empty field &nbsp;&nbsp;&nbsp;&nbsp;→ "" &nbsp;&nbsp;&nbsp;&nbsp;→ length: 0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ REJECTED</p>
              <p className="text-green-400 text-sm font-mono">Hangul Filler &nbsp;&nbsp;→ U+3164 → valid character &nbsp;&nbsp;→ ACCEPTED ✓</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Unicode context:</strong> Unicode is the global standard that
                assigns a unique number to every character across every writing system on
                earth — over 140,000 characters. Every letter, symbol, and yes, every
                invisible character, has a code point. That's why a character copied on
                your Android phone pastes correctly on a Windows PC: both devices reference
                the same Unicode table.
              </p>
            </div>
          </section>

          {/* ── SECTION 2 ── */}
          <section id="character-types" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Types of Invisible Characters —{" "}
              <span className="text-blue-600">And When to Use Each</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              There are dozens of Unicode characters that appear blank. Most people only
              need to know three or four. Here's the complete breakdown:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Character</th>
                    <th className="text-left px-4 py-3 font-semibold">Code</th>
                    <th className="text-left px-4 py-3 font-semibold">Visual Width</th>
                    <th className="text-left px-4 py-3 font-semibold">Best For</th>
                    <th className="text-left px-4 py-3 font-semibold">Compatibility</th>
                  </tr>
                </thead>
                <tbody>
                  {characterTypes.map((row, i) => (
                    <tr key={row.code} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        <span className="flex items-center gap-2">
                          {row.name}
                          {row.recommended && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold whitespace-nowrap">
                              Best choice
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-600 whitespace-nowrap">{row.code}</td>
                      <td className="px-4 py-3 text-gray-600">{row.width}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{row.bestFor}</td>
                      <td className="px-4 py-3 text-yellow-500">{row.compatibility}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>Which to start with:</strong> Use{" "}
                <strong>Hangul Filler (U+3164)</strong> first on any platform. If it gets
                rejected, switch to <strong>Braille Pattern Blank (U+2800)</strong>. Those
                two cover 95% of use cases in 2026.
              </p>
            </div>
          </section>
          {/* ================= WHY THESE CHARACTERS EXIST ================= */}
          <section id="why-these-exist" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Why Hangul Filler Exists — It Wasn't Built for This
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Worth knowing, since it explains a lot about why compatibility varies so
              much between platforms: the Hangul Filler wasn't designed to be an
              invisible text trick. It's a technical artifact of how Korean Hangul
              input methods work at the operating-system level.
            </p>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Hangul syllables are built by combining multiple jamo (consonant and
              vowel components) into a single square block — a fundamentally different
              input model from typing individual Latin letters left to right. Older
              input method editors needed a placeholder character to occupy an
              incomplete syllable position while a user was still composing it —
              something that reserved space in the text buffer without displaying a
              visible symbol. U+3164 was standardized for exactly that internal
              bookkeeping role, not as a general-purpose blank character for
              formatting.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              This origin explains a pattern seen throughout the compatibility tables
              on this site: platforms with strong East Asian language support (Discord,
              most modern messaging apps) tend to handle U+3164 gracefully, since their
              text rendering stacks were already built to process Hangul composition
              correctly. Platforms with weaker or bolted-on Unicode support are more
              likely to either strip it or render it as an unexpected glyph, since it's
              an edge case their validation logic was never specifically designed
              around.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              The other characters in the table above have similar backstories — the
              Braille Pattern Blank comes from the Unicode Braille block built for
              assistive technology, not text spacing, and the Zero Width Space exists
              to mark word-break opportunities in languages like Thai that don't use
              spaces between words. None of them were purpose-built as a "blank text"
              feature; they're all borrowed from unrelated corners of the Unicode
              standard, which is exactly why no single character works everywhere.
            </p>
          </section>

          {/* ================= NATIVE OS METHODS WITHOUT A GENERATOR ================= */}
          <section id="native-os-methods" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Typing Invisible Characters Without a Generator (Native OS Methods)
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The copy-paste method above covers the fastest route for almost everyone,
              but every major operating system also has a built-in way to insert a
              specific Unicode character directly, without visiting any website — worth
              knowing if you're working offline or want to type a code point that isn't
              in the generator's default list.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                <p className="font-bold text-gray-900 text-sm mb-2">🪟 Windows</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">
                  Hold <code className="bg-gray-100 px-1 rounded">Alt</code>, type{" "}
                  <code className="bg-gray-100 px-1 rounded">12644</code> on the numeric
                  keypad, then release Alt — this inputs U+3164 directly in apps that
                  support Alt-code entry. Alternatively, Character Map (search "charmap"
                  in the Start menu) lets you search by Unicode name and copy from
                  there.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                <p className="font-bold text-gray-900 text-sm mb-2">🍎 macOS</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Open Character Viewer (Control+Command+Space in most text fields),
                  search for "Hangul Filler" or paste in the hex code, then double-click
                  the result to insert it at the cursor. This works system-wide, in any
                  app that accepts text input.
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5">
                <p className="font-bold text-gray-900 text-sm mb-2">🐧 Linux</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  With IBus or a Compose key configured, type{" "}
                  <code className="bg-gray-100 px-1 rounded">Ctrl+Shift+U</code>, then{" "}
                  <code className="bg-gray-100 px-1 rounded">3164</code>, then Enter —
                  this works in GTK and most modern Linux text fields without needing
                  any external tool.
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              These methods are considerably slower than copy-paste for everyday use,
              which is why the generator remains the practical default — but they're
              useful fallbacks in situations where clipboard access is restricted, such
              as certain remote desktop sessions or locked-down work computers where
              copying from an external website isn't possible.
            </p>
          </section>
          {/* ── SECTION 3 ── */}
          <section id="how-to-copy" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              3 Ways to Copy{" "}
              <span className="text-blue-600">Invisible Characters</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              You don't need any software or account. These three methods work on any
              device:
            </p>
            <div className="space-y-4 mb-6">
              {copyMethods.map((item) => (
                <div
                  key={item.n}
                  className="flex gap-4 bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {item.n}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>Testing before using:</strong> Paste the invisible character into
                our test box on the generator page. If the placeholder text disappears and
                the field is blank, the character copied correctly. Always test before using
                a rename card or making a permanent change.
              </p>
            </div>
          </section>

          {/* ── SECTION 4 — USE CASES ── */}
          <section id="platform-uses" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Where People Use Invisible Text —{" "}
              <span className="text-blue-600">Platform by Platform</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {useCases.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed flex-1 mb-4">{item.body}</p>
                  <Link
                    href={item.link}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 5 — FULL COMPAT TABLE ── */}
          <section id="compatibility-table" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Full Platform Compatibility Table —{" "}
              <span className="text-blue-600">2026</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Tested across all major platforms as of May 2026. Compatibility changes with
              app updates — bookmark this page and check back if something stops working.
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Platform</th>
                    <th className="text-left px-4 py-3 font-semibold">Works?</th>
                    <th className="text-left px-4 py-3 font-semibold">Best Character</th>
                    <th className="text-left px-4 py-3 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {platformCompat.map((row, i) => (
                    <tr key={row.platform} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                        {row.platform}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{row.works}</td>
                      <td className="px-4 py-3 font-mono text-gray-600 whitespace-nowrap">{row.best}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── SECTION 6 — MOBILE VS DESKTOP ── */}
          <section id="mobile-vs-desktop" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Mobile vs Desktop —{" "}
              <span className="text-blue-600">What's Different?</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <div className="bg-gray-800 text-white px-5 py-3 font-bold text-sm">📱 Mobile (iOS / Android)</div>
                <div className="p-5 space-y-3">
                  {[
                    { label: "Copy method", val: "One-click copy button — designed for touch" },
                    { label: "Paste", val: "Long-press field → tap Paste" },
                    { label: "Clipboard issue", val: "OEM clipboard managers (Realme, Vivo, Oppo) may strip characters — use Notes app workaround" },
                    { label: "iOS note", val: "Copy from Safari/Chrome browser for best clipboard results" },
                    { label: "Best for", val: "WhatsApp, Instagram, TikTok, BGMI, Free Fire" },
                  ].map((r) => (
                    <div key={r.label} className="flex gap-2 text-sm">
                      <span className="font-semibold text-gray-900 flex-shrink-0 w-28">{r.label}:</span>
                      <span className="text-gray-600">{r.val}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <div className="bg-blue-700 text-white px-5 py-3 font-bold text-sm">🖥 Desktop (Windows / Mac)</div>
                <div className="p-5 space-y-3">
                  {[
                    { label: "Copy method", val: "Ctrl+C / Cmd+C keyboard shortcut" },
                    { label: "Paste", val: "Ctrl+V / Cmd+V" },
                    { label: "Browser", val: "Chrome and Firefox handle clipboard best; Safari may need manual select" },
                    { label: "Bulk use", val: "Keyboard shortcuts make bulk generation much faster than on mobile" },
                    { label: "Best for", val: "Epic account changes (Fortnite), Steam names, Discord, Twitter" },
                  ].map((r) => (
                    <div key={r.label} className="flex gap-2 text-sm">
                      <span className="font-semibold text-gray-900 flex-shrink-0 w-28">{r.label}:</span>
                      <span className="text-gray-600">{r.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700">
                <strong>Cross-device consistency:</strong> An invisible character copied on
                Android pastes correctly on Windows, and vice versa. The Unicode standard
                guarantees this. The only variation is how the character visually renders —
                and U+3164 renders consistently blank on every major OS.
              </p>
            </div>
          </section>

          {/* ── SECTION 7 — PROBLEMS ── */}
          <section id="common-problems" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Fixing the 5 Most Common{" "}
              <span className="text-blue-600">Invisible Text Problems</span>
            </h2>
            <div className="space-y-4">
              {problems.map((item, i) => (
                <div
                  key={item.problem}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-red-100 text-red-600 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="font-bold text-gray-900 text-sm">{item.problem}</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-2 pl-10">
                    <strong>Why:</strong> {item.cause}
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded p-3 ml-10">
                    <p className="text-sm text-gray-700">
                      <strong>Fix:</strong> {item.fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 8 — SAFETY ── */}
          <section id="safety-ethics" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Safe Use and{" "}
              <span className="text-blue-600">Ethical Considerations</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Invisible characters are a legitimate Unicode feature. How you use them
              determines whether it's fine or problematic.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                <p className="font-bold text-green-800 text-sm mb-3">✓ Completely acceptable</p>
                <ul className="space-y-2">
                  {[
                    "Formatting your own bio or profile",
                    "Gaming blank usernames for aesthetics or privacy",
                    "Sending blank messages to friends",
                    "Creating visual spacing in creative content",
                    "Developer and web formatting work",
                  ].map((item) => (
                    <li key={item} className="text-sm text-green-700 flex gap-2">
                      <span>→</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                <p className="font-bold text-red-800 text-sm mb-3">✗ Avoid these uses</p>
                <ul className="space-y-2">
                  {[
                    "Hiding spam or malicious links in text",
                    "Impersonating other users with a blank name",
                    "Using invisible characters for black-hat SEO",
                    "Bypassing platform bans or identity rules",
                    "Deceiving others in harmful ways",
                  ].map((item) => (
                    <li key={item} className="text-sm text-red-700 flex gap-2">
                      <span>→</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>SEO note:</strong> Search engines penalise hidden text used to
                manipulate rankings. Don't add invisible characters to page content with
                the intention of hiding keywords — Google's crawlers read Unicode characters
                the same as visible text.
              </p>
            </div>
          </section>

          {/* ── SECTION 9 — ADVANCED ── */}
          <section id="advanced-tips" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Advanced Tips
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Mix character types for unique spacing patterns",
                  body: "Combining Em Space (U+2003) with Zero Width Space (U+200B) creates rhythm in text layouts that neither character produces alone. Useful for styled bios and creative profiles.",
                },
                {
                  title: "Notes app clipboard workaround for OEM Android",
                  body: "Realme UI, ColorOS (Oppo), and Funtouch OS (Vivo) all strip invisible characters from the clipboard silently. The fix: paste the character into your stock Notes app first, copy it from there, then paste into the target app. This bypasses the clipboard manager's filter.",
                },
                {
                  title: "Detecting invisible characters in text you receive",
                  body: "If you suspect text contains invisible characters, paste it into a Unicode analyzer tool. You'll see the hidden code points listed alongside the visible characters. Useful for debugging formatted content.",
                },
                {
                  title: "Removing invisible characters from a document",
                  body: "Paste the text into a plain text editor (Notepad on Windows, TextEdit in plain text mode on Mac). Most word processors can also reveal formatting marks — enabling that setting shows where invisible characters are placed.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
                >
                  <span className="text-blue-500 font-bold flex-shrink-0 text-lg leading-none mt-0.5">›</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── FAQ ── */}
          <section id="faq" className="bg-gray-50 rounded-xl py-10 px-6 border border-gray-200 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
              {[
                {
                  q: "What is invisible text?",
                  a: "Invisible text refers to Unicode characters that register as valid input but display as blank space. They differ from a standard spacebar press — platforms that strip empty spaces still accept these characters because they carry a non-empty Unicode code point.",
                },
                {
                  q: "Which invisible character works on the most platforms?",
                  a: "The Hangul Filler (U+3164) has the broadest compatibility across gaming platforms, social media, and messaging apps in 2026. Braille Pattern Blank (U+2800) is the best backup when U+3164 is blocked.",
                },
                {
                  q: "Is invisible text the same as pressing the spacebar?",
                  a: "No. The spacebar creates U+0020, a standard space that most validation systems strip out. Invisible characters use different Unicode code points that platforms treat as valid non-empty input.",
                },
                {
                  q: "Do invisible characters work on all devices?",
                  a: "Yes — Unicode is a universal standard. A character copied on Android renders correctly on iOS, Windows, and macOS. How it visually displays may vary slightly by font, but U+3164 displays consistently blank across all major operating systems.",
                },
                {
                  q: "Do invisible characters count toward character limits?",
                  a: "It depends on the platform. Most social media apps count them as 0 or 1 character. Gaming name fields count them as 1 character each — which is actually useful, since you need at least 1–2 to pass minimum length validation.",
                },
                {
                  q: "Why does my invisible character show as a box?",
                  a: "Your device's font set doesn't include a visual glyph for that Unicode code point. Switch to Hangul Filler (U+3164) — it has the widest font support across Android, iOS, Windows, and macOS.",
                },
                {
                  q: "Is it safe to use invisible characters on social media?",
                  a: "Yes, for formatting and aesthetics. Avoid using invisible characters to hide spam or mislead other users — that can trigger platform moderation regardless of which characters are involved.",
                },
                {
                  q: "Can invisible text affect my SEO?",
                  a: "Using invisible characters to hide keyword-stuffed text from users but not from crawlers is a black-hat SEO tactic that search engines penalise. For UI formatting purposes only, there's no SEO impact.",
                },
                {
                  q: "How do I remove invisible characters from text I received?",
                  a: "Paste the text into a plain text editor or Unicode analyzer. Most word processors can also display formatting marks that reveal invisible character positions. Select and delete them like any other character.",
                },
                {
                  q: "Can I use invisible text in emails?",
                  a: "Yes, but email client rendering varies widely. Test in the specific email client your recipient uses. Invisible characters in subject lines are generally fine; in the body they depend on how the client renders Unicode.",
                },
              ].map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-slate-700 pb-4 last:border-b-0 last:pb-0"
                >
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
              Copy Your First Invisible Character
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Everything in this guide starts with one step: copying the right invisible
              character. Our generator has all of them in one place — one click to copy,
              no account required, works on every device.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              Start with the Hangul Filler for the best results across gaming, social
              media, and messaging platforms. Switch to Braille Pattern Blank if you hit a
              compatibility issue.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                Open Invisible Text Generator →
              </Link>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Unicode characters referenced in this guide are standardised by the Unicode
              Consortium. Platform compatibility is subject to change with app updates. ·
              Last updated: May 2026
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