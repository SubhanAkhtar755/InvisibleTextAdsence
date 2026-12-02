// app/blog/bafta-games-awards-2026-invisible-names/page.jsx
// ⚠️  CANONICAL FIX: URL must match folder name exactly
// Folder: bafta-games-awards-2026-invisible-names
// Canonical: https://invisiblemsg.com/blog/bafta-games-awards-2026-invisible-names/

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import { blogUpdatedDates } from "@/lib/blogUpdatedDates";

const slug = "bafta-games-awards-invisible-names";

const updatedDate = blogUpdatedDates[slug];

// ─── METADATA (INDEXING FIXES) ────────────────────────────────────────────────
export const metadata = {
  // FIX 1: Primary keyword "invisible name" in title first 3 words
  title: "Invisible Name Ideas for BAFTA Games 2026 — Every Nominated Game (Copy Paste)",
  description:
    "Best invisible name ideas for every BAFTA Games Awards 2026 nominated game. Copy-paste ready for PUBG, Discord, TikTok, Free Fire. Covers Clair Obscur, Ghost of Yōtei, Dispatch, Death Stranding 2, Indiana Jones, Arc Raiders, Blue Prince.",
  keywords: [
    "BAFTA games awards 2026 invisible name",
    "invisible name BAFTA game 2026",
    "Clair Obscur invisible name PUBG",
    "Ghost of Yotei invisible name Discord",
    "Dispatch game blank name",
    "Death Stranding 2 invisible name",
    "Indiana Jones invisible name PUBG",
    "Arc Raiders blank name Discord",
    "Blue Prince invisible name",
    "BAFTA 2026 gaming username ideas",
    "invisible name copy paste 2026",
    "blank name PUBG Discord TikTok",
    "BAFTA 2026 nominee blank username",
    "game name invisible character",
    "invisible gaming name copy paste",
  ],
  // FIX 2: Canonical MUST match actual folder URL exactly
  alternates: {
    canonical: "https://invisiblemsg.com/blog/bafta-games-awards-2026-invisible-names/",
  },
  // FIX 4: openGraph image added + correct field names
  openGraph: {
    title: "Invisible Name Ideas for BAFTA Games 2026 — Every Nominated Game (Copy Paste)",
    description:
      "Copy-paste invisible name ideas for every BAFTA 2026 nominated game. Works on PUBG, Discord, TikTok, Free Fire and more.",
    url: "https://invisiblemsg.com/blog/bafta-games-awards-2026-invisible-names/",
    siteName: "InvisibleMsg",
    type: "article",
    section: "Gaming",
    tags: ["invisible name", "BAFTA 2026", "PUBG", "Discord", "gaming username"],
    images: [
      {
        url: "https://invisiblemsg.com/og/bafta-2026-invisible-names.webp",
        width: 1200,
        height: 630,
        alt: "BAFTA Games Awards 2026 invisible name ideas for every nominated game",
      },
    ],
  },
  // FIX 5: Twitter card
  twitter: {
    card: "summary_large_image",
    title: "Invisible Name Ideas for BAFTA Games 2026 — Every Nominated Game",
    description:
      "Copy-paste invisible name ideas for every BAFTA 2026 nominated game. Works on PUBG, Discord, TikTok, Free Fire.",
    images: ["https://invisiblemsg.com/og/bafta-2026-invisible-names.webp"],
  },
};

// ─── SCHEMA (E-E-A-T + INDEXING FIXES) ───────────────────────────────────────
const SITE_URL = "https://invisiblemsg.com";
const PAGE_URL = `${SITE_URL}/blog/bafta-games-awards-2026-invisible-names/`;

const schemas = [
  // FIX 6: Organization schema with logo (E-E-A-T signal)
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "InvisibleMsg",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/Logo.webp`,
      width: 200,
      height: 60,
    },
    sameAs: [
      "https://twitter.com/invisiblemsg",
    ],
  },

  // FIX 8: Full BlogPosting schema with all E-E-A-T fields
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${PAGE_URL}#article`,
    headline: "Invisible Name Ideas for BAFTA Games 2026 — Every Nominated Game (Copy Paste)",
    description:
      "Copy-paste invisible name ideas for every major BAFTA Games Awards 2026 nominated game. Covers Clair Obscur, Ghost of Yōtei, Dispatch, Death Stranding 2, Indiana Jones, Arc Raiders, and Blue Prince. Works on PUBG, Discord, TikTok, Free Fire.",
    url: PAGE_URL,
    datePublished: "2026-03-06",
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
      "@id": `${SITE_URL}/blog/`,
      name: "InvisibleMsg Blog",
      url: `${SITE_URL}/blog/`,
    },
    // FIX 10: Image in article (required for Google News + Discover)
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og/bafta-2026-invisible-names.webp`,
      width: 1200,
      height: 630,
    },
    articleSection: "Gaming",
    // FIX 11: wordCount signal
    wordCount: 2800,
    inLanguage: "en-US",
    about: [
      { "@type": "VideoGame", name: "Clair Obscur: Expedition 33" },
      { "@type": "VideoGame", name: "Ghost of Yōtei" },
      { "@type": "VideoGame", name: "Dispatch" },
      { "@type": "VideoGame", name: "Death Stranding 2: On the Beach" },
      { "@type": "VideoGame", name: "Indiana Jones and the Great Circle" },
      { "@type": "VideoGame", name: "Arc Raiders" },
      { "@type": "VideoGame", name: "Blue Prince" },
    ],
    mentions: [
      { "@type": "Event", name: "BAFTA Games Awards 2026", startDate: "2026-04-17", location: { "@type": "Place", name: "Queen Elizabeth Hall, London" } },
    ],
  },
  // FIX 12: BreadcrumbList — correct URL
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
      { "@type": "ListItem", position: 3, name: "BAFTA Games Awards 2026 Invisible Names", item: PAGE_URL },
    ],
  },
  // FIX 13: FAQPage — full answers for AEO
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the best invisible name ideas for BAFTA Games 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The best invisible name ideas for BAFTA Games 2026 combine invisible Unicode spacers (U+3164 Hangul Filler) with game-specific references. For Clair Obscur: EXP33[ㅤ] or [ㅤ]LUMIERE[ㅤ]. For Ghost of Yōtei: 幽霊[ㅤ]YOTEI. For Death Stranding 2: KOJIMA[ㅤ]∞. For Dispatch: [ㅤ]DISPATCH[ㅤ]. All work on PUBG Mobile, Discord, and TikTok.",
        },
      },
      {
        "@type": "Question",
        name: "When were the BAFTA Games Awards 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The 22nd BAFTA Games Awards ceremony took place on April 17, 2026, at the Queen Elizabeth Hall in London, UK. The ceremony streamed live on BAFTA's official YouTube channel and was voted on by 1,700 games industry professionals across 17 categories.",
        },
      },
      {
        "@type": "Question",
        name: "Which game led BAFTA 2026 nominations?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Clair Obscur: Expedition 33 led the BAFTA Games Awards 2026 with 12 nominations including Best Game. Dispatch followed with 9 nominations, Ghost of Yōtei with 8, Death Stranding 2: On the Beach with 7, Indiana Jones and the Great Circle with 6, and Arc Raiders with 5.",
        },
      },
      {
        "@type": "Question",
        name: "Do invisible names with BAFTA game references work on Discord?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Discord supports the full Unicode character set including the Hangul Filler (U+3164) used as an invisible spacer. Any [ㅤ]NAME[ㅤ] symmetric format works on Discord desktop and mobile. Japanese kanji references for Ghost of Yōtei also render correctly on Discord.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use Japanese kanji in PUBG Mobile or Discord names?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Both PUBG Mobile and Discord support Japanese Unicode characters including kanji and katakana. They render correctly on most modern Android and iOS devices. For Ghost of Yōtei specifically, names like 幽霊[ㅤ]YOTEI and GHOST[ㅤ]羊蹄 work on both platforms.",
        },
      },
      {
        "@type": "Question",
        name: "Which BAFTA 2026 game names are the rarest in lobbies?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dispatch and Blue Prince names are the rarest in gaming lobbies and Discord servers as of 2026 — very few players use them. Dispatch references like ADHOC[ㅤ]HQ and Blue Prince references like ROOM[ㅤ]46 are deep lore signals that almost nobody else will have.",
        },
      },
      {
        "@type": "Question",
        name: "How many invisible characters should I use in a gaming name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "One invisible spacer between visible text blocks is the standard approach. Two invisible characters — one on each side of a word — creates the symmetric floating-word effect. Do not use more than 3 total invisible characters — they waste your character limit without adding any visual effect.",
        },
      },
      {
        "@type": "Question",
        name: "What is the character limit for invisible names on different platforms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Character limits vary by platform: PUBG Mobile is 20 characters max, Discord display name is 32 characters max, TikTok display name is 24 characters max, Free Fire is 20 characters max, and Instagram is 30 characters max. Invisible characters count toward the limit even though they are not visible.",
        },
      },
    ],
  },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const gameData = [
  {
    id: "clair-obscur",
    game: "Clair Obscur: Expedition 33",
    nominations: 12,
    genre: "RPG",
    badgeColor: "bg-purple-100 text-purple-700",
    label: "🏆 Favourite to Win",
    labelColor: "bg-yellow-100 text-yellow-700",
    intro:
      "Clair Obscur is the most nominated game at BAFTA 2026 and frontrunner for Best Game. The French art-deco RPG from Sandfall Interactive already won at The Game Awards, Golden Joystick Awards, and DICE Awards. If it wins BAFTA, it will be the talk of gaming for the next week.",
    tip: "Clair Obscur has one of the most active Discord communities post-BAFTA nominations. [ㅤ]LUMIERE[ㅤ] with a double invisible wrap looks like a floating single word — very distinctive in member lists.",
    names: [
      { name: "EXP33[ㅤ]", angle: "Expedition 33 — clean short reference", platform: "PUBG, Discord" },
      { name: "[ㅤ]LUMIERE[ㅤ]", angle: "French for 'light' — core game theme", platform: "Discord, TikTok" },
      { name: "OBSCUR[ㅤ]33", angle: "Game title split with invisible spacer", platform: "All platforms" },
      { name: "[ㅤ]SANDFALL[ㅤ]", angle: "Developer studio name — insider signal", platform: "Discord" },
      { name: "PEINTRE[ㅤ]", angle: "French for 'painter' — the Paintress mechanic", platform: "Discord" },
      { name: "33RD[ㅤ]EXP", angle: "Expedition 33 reversed structure", platform: "PUBG, BGMI" },
      { name: "CLAIR[ㅤ]∞", angle: "Title + infinity symbol (endless expedition)", platform: "All platforms" },
    ],
  },
  {
    id: "ghost-of-yotei",
    game: "Ghost of Yōtei",
    nominations: 8,
    genre: "Open-world action",
    badgeColor: "bg-indigo-100 text-indigo-700",
    label: "🎬 Most Cinematic",
    labelColor: "bg-indigo-100 text-indigo-700",
    intro:
      "Ghost of Yōtei is Sucker Punch's follow-up to Ghost of Tsushima, set in feudal Japan near Mount Yōtei. Eight BAFTA nominations including Best Game. The Japanese aesthetic makes kanji and katakana names a perfect match.",
    tip: "Japanese kanji render correctly on both Discord and PUBG Mobile on most modern devices. 幽霊[ㅤ]YOTEI (Ghost + Mountain) reads immediately to any JRock or anime fan.",
    names: [
      { name: "幽霊[ㅤ]YOTEI", angle: "Yurei (Ghost) + mountain name", platform: "Discord, PUBG" },
      { name: "[ㅤ]羊蹄[ㅤ]", angle: "Yōtei in kanji — pure Japanese floating word", platform: "Discord" },
      { name: "GHOST[ㅤ]羊蹄", angle: "English-Japanese hybrid", platform: "All platforms" },
      { name: "KATANA[ㅤ]幽", angle: "Katana + Ghost kanji", platform: "PUBG, BGMI" },
      { name: "[ㅤ]YOTEI[ㅤ]", angle: "Mountain name, symmetric blank wrap", platform: "All platforms" },
      { name: "忍[ㅤ]GHOST", angle: "Shinobi kanji + English", platform: "PUBG" },
      { name: "雪[ㅤ]YOTEI", angle: "Yuki (Snow) + Mountain — Hokkaido setting", platform: "Discord" },
    ],
  },
  {
    id: "dispatch",
    game: "Dispatch",
    nominations: 9,
    genre: "Superhero narrative",
    badgeColor: "bg-pink-100 text-pink-700",
    label: "🌟 Dark Horse",
    labelColor: "bg-pink-100 text-pink-700",
    intro:
      "Dispatch is BAFTA 2026's biggest surprise — a superhero workplace comedy from AdHoc Studio with 9 nominations. Very few players use Dispatch-inspired names yet. If it wins Best Game on April 17, early adopters instantly stand out.",
    tip: "ADHOC[ㅤ]HQ is an ultra-niche signal — only real Dispatch fans will understand the studio reference. That specificity is the whole point.",
    names: [
      { name: "[ㅤ]DISPATCH[ㅤ]", angle: "Clean symmetric name wrap", platform: "All platforms" },
      { name: "ADHOC[ㅤ]HQ", angle: "Developer studio name — ultra-niche signal", platform: "Discord" },
      { name: "HERO[ㅤ]DESK", angle: "Workplace superhero angle", platform: "Discord" },
      { name: "[ㅤ]SUPER[ㅤ]", angle: "Ironic minimal superhero reference", platform: "TikTok, Discord" },
      { name: "CAPE[ㅤ]9", angle: "9 nominations nod", platform: "Discord" },
      { name: "DISPATCH[ㅤ]∞", angle: "Game title + infinity symbol", platform: "All platforms" },
    ],
  },
  {
    id: "death-stranding-2",
    game: "Death Stranding 2: On the Beach",
    nominations: 7,
    genre: "Action-adventure",
    badgeColor: "bg-gray-100 text-gray-700",
    label: "🌊 Kojima Fans",
    labelColor: "bg-gray-100 text-gray-700",
    intro:
      "Kojima Productions' sequel to the legendary Death Stranding. Seven BAFTA nominations. The DS2 community is fiercely dedicated and immediately spots references to the Strand system, Bridge Baby, and Chiral network.",
    tip: "KOJIMA[ㅤ]∞ is the strongest insider signal — real DS fans know exactly what it means without explanation. CHIRAL[ㅤ]∞ is a close second.",
    names: [
      { name: "[ㅤ]STRAND[ㅤ]", angle: "Core game mechanic — the Strand system", platform: "Discord" },
      { name: "BEACH[ㅤ]DS2", angle: "On the Beach subtitle reference", platform: "All platforms" },
      { name: "KOJIMA[ㅤ]∞", angle: "Director name — strongest fan signal", platform: "Discord" },
      { name: "BB[ㅤ]STRAND", angle: "Bridge Baby reference", platform: "Discord, PUBG" },
      { name: "[ㅤ]PORTER[ㅤ]", angle: "Sam's role — the Porter", platform: "All platforms" },
      { name: "CHIRAL[ㅤ]∞", angle: "Chiral network reference", platform: "Discord" },
      { name: "DOOMS[ㅤ]2", angle: "DOOMS ability reference", platform: "PUBG" },
    ],
  },
  {
    id: "indiana-jones",
    game: "Indiana Jones and the Great Circle",
    nominations: 6,
    genre: "Action-adventure",
    badgeColor: "bg-amber-100 text-amber-700",
    label: "🎩 Casual Favourite",
    labelColor: "bg-amber-100 text-amber-700",
    intro:
      "MachineGames' Indiana Jones game with 6 BAFTA nominations. Strong casual audience across Discord and social platforms — meaning high name search volume even from non-competitive players.",
    tip: "FEDORA[ㅤ]∞ is immediately recognisable even to people who haven't played the game. The hat is the character — one of the most iconic symbols in gaming and film.",
    names: [
      { name: "[ㅤ]INDY[ㅤ]", angle: "Classic nickname — symmetric blank wrap", platform: "Discord, TikTok" },
      { name: "GREAT[ㅤ]CIRCLE", angle: "Subtitle reference", platform: "Discord" },
      { name: "DR[ㅤ]JONES", angle: "Academic title + surname", platform: "All platforms" },
      { name: "FEDORA[ㅤ]∞", angle: "The hat — instantly recognisable symbol", platform: "Discord" },
      { name: "WHIP[ㅤ]INDY", angle: "His signature weapon", platform: "PUBG" },
      { name: "ARCHAEO[ㅤ]", angle: "Archaeologist shortform — his job title", platform: "Discord" },
    ],
  },
  {
    id: "arc-raiders",
    game: "Arc Raiders",
    nominations: 5,
    genre: "Extraction shooter",
    badgeColor: "bg-green-100 text-green-700",
    label: "⚡ Extraction Pick",
    labelColor: "bg-green-100 text-green-700",
    intro:
      "Arc Raiders is the extraction shooter from Embark Studios with 5 BAFTA nominations. The extraction genre community overlaps heavily with PUBG Mobile and BGMI players — both communities care about tactical play and unique lobby profiles.",
    tip: "EXTRACT[ㅤ]ARC signals you understand the genre mechanics, not just the game name. Strong in PUBG and BGMI tactical communities.",
    names: [
      { name: "[ㅤ]RAIDER[ㅤ]", angle: "Core identity — symmetric wrap", platform: "PUBG, Discord" },
      { name: "ARC[ㅤ]EXTRACTOR", angle: "Game title + genre reference", platform: "Discord" },
      { name: "EMBARK[ㅤ]∞", angle: "Developer studio name", platform: "Discord" },
      { name: "[ㅤ]ARC[ㅤ]", angle: "Ultra minimal — symmetric 3-char name", platform: "All platforms" },
      { name: "RAIDER[ㅤ]5", angle: "5 nominations reference", platform: "PUBG" },
      { name: "EXTRACT[ㅤ]ARC", angle: "Extraction mechanic reference", platform: "PUBG, BGMI" },
    ],
  },
  {
    id: "blue-prince",
    game: "Blue Prince",
    nominations: null,
    genre: "Puzzle-adventure",
    badgeColor: "bg-blue-100 text-blue-700",
    label: "🃏 Indie Wildcard",
    labelColor: "bg-blue-100 text-blue-700",
    intro:
      "Blue Prince is BAFTA 2026's indie contender for Best Game. Puzzle-adventure, critically loved, smaller audience — meaning Blue Prince invisible names are basically unclaimed territory on every platform right now.",
    tip: "ROOM[ㅤ]46 is a deep lore reference to the core room mechanic. Only genuine fans will understand it — which creates exactly the insider signal serious players want.",
    names: [
      { name: "[ㅤ]BLUE[ㅤ]", angle: "Colour + symmetric blank — minimal and clean", platform: "Discord, TikTok" },
      { name: "PRINCE[ㅤ]∞", angle: "Title reference + infinity", platform: "All platforms" },
      { name: "ROOM[ㅤ]46", angle: "Core puzzle room mechanic reference", platform: "Discord" },
      { name: "[ㅤ]HEIR[ㅤ]", angle: "Heir/prince theme — lore accurate", platform: "Discord" },
      { name: "PUZZLE[ㅤ]∞", angle: "Core mechanic signal", platform: "Discord" },
    ],
  },
];

const platformLimits = [
  { platform: "PUBG Mobile", limit: "20 chars max", tip: "Short combos only. One invisible spacer. Keep under 15 to leave room for clan tag." },
  { platform: "Discord", limit: "32 chars max", tip: "Most flexible. Symmetric wraps [ㅤ]NAME[ㅤ] look best in member lists." },
  { platform: "TikTok", limit: "24 chars max", tip: "Display name: unlimited changes. Username: max once per 30 days." },
  { platform: "Free Fire", limit: "20 chars max", tip: "Same Unicode method. Use Hangul Filler U+3164." },
  { platform: "Instagram", limit: "30 chars max", tip: "Use U+2800 Braille Pattern Blank for bio spacing — Instagram strips U+3164." },
  { platform: "BGMI", limit: "14 chars max", tip: "Stricter than PUBG. Paste invisible char 2–3 times to meet minimum length." },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-black">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



      <div className="w-[min(1120px,94%)] mx-auto py-8 flex flex-col lg:flex-row gap-8 items-start">
        <article className="flex-1 min-w-0">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-6">
            <ol className="flex items-center gap-1 flex-wrap">
              <li><Link href="/" className="hover:text-blue-500 transition">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/blog/" className="hover:text-blue-500 transition">Blog</Link></li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-600 font-medium">BAFTA Games Awards 2026 Invisible Names</li>
            </ol>
          </nav>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">Gaming</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ Updated {updatedDate}</span>

            <span className="text-sm text-gray-400">· 10 min read</span>
            <span className="text-sm text-gray-400">· By <span className="text-gray-600 font-medium">Subhan Akhtar</span></span>
          </div>

          {/* H1 — primary keyword first */}
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">
            Invisible Name Ideas for{" "}
            <span className="text-blue-600">BAFTA Games Awards 2026</span>{" "}
            — Every Nominated Game (Copy Paste)
          </h1>

          {/* Event badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              "📅 April 17, 2026",
              "📍 Queen Elizabeth Hall, London",
              "🎮 42 Games · 17 Categories",
              "🏛️ 1,700 Industry Voters",
              "✓ PUBG · Discord · TikTok · Free Fire",
            ].map((b) => (
              <span key={b} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{b}</span>
            ))}
          </div>

          {/* Intro */}
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
            The BAFTA Games Awards 2026 are one of the biggest nights in gaming. And every
            time a major gaming event drops, players flood into those games, Discord servers
            gain thousands of new members, and everyone wants an invisible name that fits
            the vibe.
          </p>
          <p className="text-base text-gray-700 leading-relaxed mb-8">
            This guide has copy-paste invisible name ideas for every major BAFTA 2026
            nominated game — built with Japanese kanji, game-specific lore references,
            and Unicode invisible spacers (U+3164 Hangul Filler). All work on PUBG Mobile,
            Discord, TikTok, and Free Fire.
          </p>

          {/* TABLE OF CONTENTS */}
          <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h2>
            <ol className="space-y-2 text-sm text-blue-600 list-decimal list-inside">
              {[
                ["#nominations-overview", "2026 BAFTA Nominations Overview"],
                ["#why-bafta-night", "Why BAFTA Night Is Peak Time for New Names"],
                ["#clair-obscur", "Clair Obscur: Expedition 33 — 12 Nominations"],
                ["#ghost-of-yotei", "Ghost of Yōtei — 8 Nominations"],
                ["#dispatch", "Dispatch — 9 Nominations"],
                ["#death-stranding-2", "Death Stranding 2 — 7 Nominations"],
                ["#indiana-jones", "Indiana Jones and the Great Circle — 6 Nominations"],
                ["#arc-raiders", "Arc Raiders — 5 Nominations"],
                ["#blue-prince", "Blue Prince — The Indie Wildcard"],
                ["#platform-guide", "Platform Guide & Character Limits"],
                ["#how-to-build", "How to Build Your Name — Step by Step"],
                ["#timing", "Timing Strategy — BAFTA Name Window"],
                ["#faq", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}><a href={href} className="hover:underline">{label}</a></li>
              ))}
            </ol>
          </div>

          {/* ── NOMINATIONS TABLE ── */}
          <section id="nominations-overview" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              2026 BAFTA <span className="text-blue-600">Nominations Overview</span>
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-5">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Game</th>
                    <th className="text-left px-4 py-3 font-semibold">Nominations</th>
                    <th className="text-left px-4 py-3 font-semibold">Genre</th>
                    <th className="text-left px-4 py-3 font-semibold">Best Name Style</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { game: "Clair Obscur: Expedition 33", noms: "12", genre: "RPG", style: "French lore + numbers" },
                    { game: "Dispatch", noms: "9", genre: "Superhero narrative", style: "Symmetric + infinity" },
                    { game: "Ghost of Yōtei", noms: "8", genre: "Open-world action", style: "Japanese kanji" },
                    { game: "Death Stranding 2", noms: "7", genre: "Action-adventure", style: "Lore terms + ∞" },
                    { game: "Indiana Jones: Great Circle", noms: "6", genre: "Action-adventure", style: "Title + iconic symbols" },
                    { game: "Arc Raiders", noms: "5", genre: "Extraction shooter", style: "Genre terms" },
                    { game: "Blue Prince", noms: "—", genre: "Puzzle-adventure", style: "Colour + minimal" },
                  ].map((row, i) => (
                    <tr key={row.game} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.game}</td>
                      <td className="px-4 py-3 text-blue-600 font-bold">{row.noms}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.genre}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.style}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600">
              Best Game nominees: Arc Raiders, Blue Prince, Clair Obscur: Expedition 33,
              Dispatch, Ghost of Yōtei, and Indiana Jones and the Great Circle.
            </p>
          </section>

          {/* ── WHY BAFTA NIGHT ── */}
          <section id="why-bafta-night" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Why BAFTA Night Is <span className="text-blue-600">Peak Time for New Names</span>
            </h2>
            <div className="space-y-4 mb-6">
              {[
                { phase: "Before the ceremony", desc: "Hype builds, fans debate who'll win, communities grow. Early adopters claim the best invisible names before the rush." },
                { phase: "During the ceremony", desc: "Streams peak, viewers jump into nominated games. Discord servers see their highest member activity of the year." },
                { phase: "After winners announced", desc: "Massive traffic spike to winning games for 2–3 weeks. Every new Discord member flooding in sees your name first." },
              ].map((item, i) => (
                <div key={item.phase} className="flex gap-4 bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">{item.phase}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700">
                <strong>The invisible name advantage:</strong> A game-specific reference
                combined with an invisible Unicode spacer signals you're a genuine fan —
                not a newcomer. You stand out from the thousands of default names flooding
                in after a BAFTA win.
              </p>
            </div>
          </section>
          {/* ================= WHO ACTUALLY WON ================= */}
          <section id="who-won" className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Who Actually Won —{" "}
              <span className="text-blue-600">2026 BAFTA Games Awards Results</span>
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The ceremony has since taken place, so the naming strategy below can now
              be built around confirmed winners rather than nomination odds.{" "}
              <strong>Clair Obscur: Expedition 33</strong> took home Best Game, along
              with Debut Game and a Performer in a Leading Role win for Jennifer
              English as Maelle — a clean sweep of its three biggest categories.{" "}
              <strong>Dispatch</strong> matched it with three wins of its own —
              Animation, Audio Achievement, and a Supporting Role win for Jeffrey
              Wright as Chase — making the two of them the night's biggest winners by
              trophy count.
            </p>

            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-left px-4 py-3 font-semibold">Winner</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { cat: "Best Game", win: "Clair Obscur: Expedition 33" },
                    { cat: "Debut Game", win: "Clair Obscur: Expedition 33" },
                    { cat: "Performer in a Leading Role", win: "Jennifer English — Clair Obscur: Expedition 33" },
                    { cat: "Animation", win: "Dispatch" },
                    { cat: "Audio Achievement", win: "Dispatch" },
                    { cat: "Performer in a Supporting Role", win: "Jeffrey Wright — Dispatch" },
                    { cat: "Music", win: "Ghost of Yōtei" },
                    { cat: "Technical Achievement", win: "Ghost of Yōtei" },
                    { cat: "Artistic Achievement", win: "Death Stranding 2: On the Beach" },
                    { cat: "Narrative", win: "Kingdom Come: Deliverance II" },
                    { cat: "Design", win: "Blue Prince" },
                    { cat: "Evolving Game", win: "No Man's Sky" },
                    { cat: "Family", win: "Lego Party!" },
                    { cat: "British Game", win: "Atomfall" },
                    { cat: "New Intellectual Property", win: "South of Midnight" },
                    { cat: "Game Beyond Entertainment", win: "Despelote" },
                  ].map((row, i) => (
                    <tr key={row.cat} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.cat}</td>
                      <td className="px-4 py-3 text-blue-600 font-semibold">{row.win}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg mb-4">
              <p className="text-sm text-gray-700">
                <strong>What this means for naming strategy:</strong> Clair Obscur and
                Dispatch references (EXP33[ㅤ], [ㅤ]LUMIERE[ㅤ], [ㅤ]DISPATCH[ㅤ],
                ADHOC[ㅤ]HQ) now carry the strongest "actually won" signal rather than
                just a nomination signal — worth prioritizing over the other tables
                above if recognizability matters more to you than rarity. Ghost of
                Yōtei's win in Music makes the kanji-based names (幽霊[ㅤ]YOTEI,
                雪[ㅤ]YOTEI) a stronger reference too, since its soundtrack was singled
                out as one of the night's standout moments, beating the Clair Obscur
                score that many expected to win.
              </p>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              One surprise worth noting: despite entering with the most nominations by
              a wide margin, Clair Obscur didn't dominate the full ceremony the way its
              12 nominations might have suggested — it tied with Dispatch at three wins
              each, with the remaining categories spread across Ghost of Yōtei, Death
              Stranding 2, Blue Prince, Kingdom Come: Deliverance II, and several
              others. If you're going for a name that signals "the actual big winner"
              rather than "the most-nominated game," a Clair Obscur or Dispatch
              reference is the more accurate choice now that the results are in.
            </p>
          </section>

          {/* ================= KANJI / UNICODE NOT RENDERING ================= */}
          <section id="rendering-troubleshooting" className="mb-14">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Troubleshooting: Kanji and Unicode Not Rendering Correctly
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The Ghost of Yōtei names above rely on Japanese kanji (幽霊, 羊蹄, 雪) mixed
              with Latin text and an invisible spacer — three different character sets
              in one name, which is more likely to hit a rendering snag than a purely
              Latin name with one invisible character.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">
                  Kanji shows as a box or "?" symbol
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  This means the device's system font doesn't include Japanese
                  character glyphs — common on some older Android skins and budget
                  phones that ship without CJK font support pre-installed. The
                  character data itself is correct and other players on devices with
                  proper font support will still see it rendered normally; it's a
                  display gap on that specific device, not a broken name.
                </p>
              </div>

              <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                <h3 className="font-bold text-gray-900 text-sm mb-2">
                  Name gets rejected when saving on PUBG/BGMI
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Some mobile game name validators are stricter about mixed-script
                  names than Discord is. If a kanji + Latin + invisible-character combo
                  gets rejected, try the pure-kanji version alone first (羊蹄 without
                  the Latin half), then add the invisible spacer and Latin portion back
                  in as a second edit once the base name is accepted.
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              If a kanji-based name isn't working on a particular platform, the Latin
              + invisible-spacer names from the Clair Obscur, Dispatch, or Death
              Stranding 2 tables above use only one character set and are considerably
              less likely to run into rendering or validation issues — a safer default
              if you want a guaranteed clean result on your first attempt rather than
              troubleshooting a mixed-script name.
            </p>
          </section>
          {/* ── GAME SECTIONS ── */}
          {gameData.map((g) => (
            <section key={g.id} id={g.id} className="mb-14">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{g.game}</h2>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${g.badgeColor}`}>{g.genre}</span>
                {g.nominations && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">{g.nominations} Nominations</span>
                )}
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${g.labelColor}`}>{g.label}</span>
              </div>
              <p className="text-base text-gray-700 leading-relaxed mb-6">{g.intro}</p>
              <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-5">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="text-left px-4 py-3 font-semibold">Invisible Name</th>
                      <th className="text-left px-4 py-3 font-semibold">Lore Reference</th>
                      <th className="text-left px-4 py-3 font-semibold">Best Platform</th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.names.map((row, i) => (
                      <tr key={row.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="px-4 py-3 font-mono text-blue-600 font-bold whitespace-nowrap text-base">{row.name}</td>
                        <td className="px-4 py-3 text-gray-700 text-xs leading-relaxed">{row.angle}</td>
                        <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">{row.platform}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                <p className="text-sm text-gray-700"><strong>Pro tip:</strong> {g.tip}</p>
              </div>
            </section>
          ))}

          {/* ── PLATFORM GUIDE ── */}
          <section id="platform-guide" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Platform Guide <span className="text-blue-600">&amp; Character Limits</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {platformLimits.map((p) => (
                <div key={p.platform} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900 text-sm">{p.platform}</p>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono">{p.limit}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{p.tip}</p>
                </div>
              ))}
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Character counting:</strong> Invisible characters count toward your
                limit. One Hangul Filler (U+3164) = 1 character. Maximum 3 total invisible
                characters per name — more than that wastes your limit without adding effect.
              </p>
            </div>
          </section>

          {/* ── HOW TO BUILD ── */}
          <section id="how-to-build" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              How to Build Your BAFTA Invisible Name —{" "}
              <span className="text-blue-600">Step by Step</span>
            </h2>
            <ol className="space-y-4">
              {[
                { step: "1", title: "Pick your game and name combo", desc: "Choose from the tables above. Pick a reference that's specific to the game mechanic or lore — not just the game title." },
                { step: "2", title: "Copy the invisible character", desc: (<>Go to our <Link href="/" className="text-blue-600 underline hover:text-blue-500">invisible text generator</Link> and copy the Hangul Filler (U+3164). One click, ready to paste.</>) },
                { step: "3", title: "Build in Notes app first", desc: "Type visible characters in Notes. Paste the invisible character where [ㅤ] appears in the examples. This prevents iOS from stripping the character." },
                { step: "4", title: "Paste into your platform", desc: "Go to Discord, PUBG, TikTok, or Free Fire. Paste the complete assembled name into the display name or username field." },
                { step: "5", title: "Save and confirm", desc: "Discord accepts immediately. PUBG may need a second attempt — try 2 invisible characters if the first attempt fails." },
              ].map((item) => (
                <li key={item.step} className="flex gap-4 bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">{item.step}</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* ── TIMING ── */}
          <section id="timing" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Timing Strategy —{" "}
              <span className="text-blue-600">BAFTA Invisible Name Window</span>
            </h2>
            <div className="space-y-4">
              {[
                { label: "🟢 Before April 17", desc: "Set a nominee-based name now. You are early — very few people have these names yet. Maximum exposure window before the ceremony." },
                { label: "🔴 April 17 ceremony", desc: "Peak impact window. As winners are announced live, people flood into those games. Your name is already set." },
                { label: "🟡 April 18–30", desc: "Winner games see a 2–3 week search and Discord traffic spike. Thousands of new members joining servers all see your name." },
                { label: "⚪ After April 30", desc: "Keep or change. Winners like Clair Obscur remain popular for months — these name references stay recognisable long-term." },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <div className="flex-shrink-0 text-xs font-bold bg-gray-100 text-gray-700 px-2 py-1 rounded h-fit whitespace-nowrap">{item.label}</div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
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
                { q: "What are the best invisible name ideas for BAFTA Games 2026?", a: "The best invisible names combine Unicode spacers (U+3164 Hangul Filler) with game lore. For Clair Obscur: EXP33[ㅤ] or [ㅤ]LUMIERE[ㅤ]. For Ghost of Yōtei: 幽霊[ㅤ]YOTEI. For Death Stranding 2: KOJIMA[ㅤ]∞. For Dispatch: [ㅤ]DISPATCH[ㅤ]. All work on PUBG Mobile, Discord, and TikTok." },
                { q: "When were the BAFTA Games Awards 2026?", a: "The 22nd BAFTA Games Awards took place on April 17, 2026, at the Queen Elizabeth Hall in London. The ceremony was voted on by 1,700 games industry professionals across 17 categories." },
                { q: "Which game led BAFTA 2026 nominations?", a: "Clair Obscur: Expedition 33 led with 12 nominations including Best Game. Dispatch followed with 9, Ghost of Yōtei with 8, Death Stranding 2 with 7, Indiana Jones with 6, and Arc Raiders with 5." },
                { q: "Do invisible names with game references work on Discord?", a: "Yes. Discord supports the full Unicode character set. Hangul Filler (U+3164) works reliably for display names and server nicknames. Japanese kanji references for Ghost of Yōtei also render correctly on Discord desktop and mobile." },
                { q: "Can I use Japanese kanji in PUBG Mobile or Discord?", a: "Yes. Both PUBG Mobile and Discord support Japanese Unicode including kanji and katakana. Names like 幽霊[ㅤ]YOTEI render correctly on most Android and iOS devices. If one device shows a box, the name still works on other devices." },
                { q: "Which BAFTA 2026 game names are rarest in lobbies?", a: "Dispatch and Blue Prince names are the rarest. References like ADHOC[ㅤ]HQ (Dispatch studio) and ROOM[ㅤ]46 (Blue Prince mechanic) are deep lore signals that almost no other player will have." },
                { q: "How many invisible characters should I use?", a: "One between visible text blocks is standard. Two creates the symmetric floating-word effect. Maximum 3 total — more wastes your character limit without adding visual effect." },
                { q: "What are the character limits on each platform?", a: "PUBG Mobile: 20 characters max. Discord: 32 characters max. TikTok: 24 characters max. Free Fire: 20 characters max. Instagram: 30 characters max. BGMI: 14 characters max. Invisible characters count toward the limit." },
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
              Get Your BAFTA Invisible Name Before the Community Floods In
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              Pick your game from the tables above. Copy the invisible character from our
              generator. Assemble in Notes app. Paste into Discord, PUBG, TikTok, or Free Fire.
              The best names go fast after a BAFTA win.
            </p>
            <div className="flex flex-wrap gap-3 mb-4">
              <Link href="/" className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors">
                Copy Invisible Character →
              </Link>
              <Link href="/blog/" className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors">
                ← Back to Blog
              </Link>
            </div>
            <p className="text-xs text-gray-400">
              BAFTA® is a registered trademark of the British Academy of Film and Television Arts.
              All game titles are trademarks of their respective owners. Not affiliated with
              or endorsed by BAFTA or any studio. · Last updated: April 2026
            </p>
          </section>

        </article>

        <div className="w-full lg:w-[280px] shrink-0">
          <RightSidebar />
        </div>
      </div>

      <InvisibleFooter />
    </main>
  );
}