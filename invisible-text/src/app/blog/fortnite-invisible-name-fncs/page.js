// app/blog/fortnite-invisible-name-fncs-2026/page.jsx

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import { blogUpdatedDates } from "@/lib/blogUpdatedDates";

const slug = "fortnite-invisible-name-fncs";

const updatedDate = blogUpdatedDates[slug];

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Fortnite Invisible Name FNCS 2026: How to Get a Blank Username Like the Pros",
  description:
    "You're watching FNCS and a duo wins with a completely blank name. No letters, no numbers — just empty space. Getting one takes less than 60 seconds. This guide shows you exactly how.",
  alternates: {
    canonical: "https://invisiblemsg.com/blog/fortnite-invisible-name-fncs/",
  },
  openGraph: {
    title: "Fortnite Invisible Name FNCS 2026: How to Get a Blank Username Like the Pros",
    description:
      "Learn how to get a blank Fortnite username using the Hangul Filler Unicode character. Works on PC, Mobile, Console. No bans, no hacks — 60 seconds to set up.",
    url: "https://invisiblemsg.com/blog/fortnite-invisible-name-fncs/",
    siteName: "InvisibleMsg",
    type: "article",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Fortnite Invisible Name FNCS 2026: How to Get a Blank Username Like the Pros",
    description:
      "Complete guide to getting a blank Fortnite display name using Unicode invisible characters. Works in FNCS, ranked, and all game modes.",
    url: "https://invisiblemsg.com/blog/fortnite-invisible-name-fncs/",
    datePublished: "2026-04-20",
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
        name: "Fortnite Invisible Name FNCS 2026",
        item: "https://invisiblemsg.com/blog/fortnite-invisible-name-fncs/",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does blank name work in FNCS 2026 competitive lobbies?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The invisible name is tied to your Epic Games account display name — it works identically in casual, ranked, and competitive FNCS lobbies.",
        },
      },
      {
        "@type": "Question",
        name: "Will I get banned for using a blank name in FNCS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No bans have been issued for invisible display names alone in Fortnite. Using Unicode characters in your username is not against Epic's community guidelines. Don't use blank names to impersonate specific players — that's where the policy violation begins.",
        },
      },
      {
        "@type": "Question",
        name: "What is the best invisible character for Fortnite in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Hangul Filler (U+3164) is the most reliable option in 2026. It passes Epic's username validation and renders as a clean blank on PC, mobile, and all consoles.",
        },
      },
    ],
  },
];

// ─── MODE TABLE DATA ──────────────────────────────────────────────────────────
const modes = [
  { mode: "Battle Royale (public)", works: "✅ Yes", notes: "Name appears blank to all players" },
  { mode: "FNCS / Ranked", works: "✅ Yes", notes: "Works in competitive lobbies" },
  { mode: "Arena (if active)", works: "✅ Yes", notes: "Leaderboard shows blank" },
  { mode: "Creative Mode", works: "✅ Yes", notes: "Blank in island member list" },
  { mode: "Party (with friends)", works: "✅ Yes", notes: "Friends see blank in party UI" },
  { mode: "Epic Friends List", works: "✅ Yes", notes: "Appears blank in friend list" },
  { mode: "Fortnite Mobile", works: "✅ Yes", notes: "Same Epic account, same name" },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      <div className="w-[min(1120px,94%)] mx-auto py-8 flex flex-col lg:flex-row gap-8 items-start">

        {/* ── MAIN CONTENT ── */}
        <article className="flex-1 min-w-0">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mb-6">
            <ol className="flex items-center gap-1 flex-wrap">
              <li><Link href="/" className="hover:text-blue-500 transition">Home</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/blog/" className="hover:text-blue-500 transition">Blog</Link></li>
              <li aria-hidden="true">›</li>
              <li className="text-gray-600 font-medium">Fortnite Invisible Name FNCS 2026</li>
            </ol>
          </nav>

          {/* Category + Meta row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">Gaming</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ Updated {updatedDate}</span>

            <span className="text-sm text-gray-400">· 8 min read</span>
            <span className="text-sm text-gray-400">· By <span className="text-gray-600 font-medium">Subhan Akhtar</span></span>
          </div>

          {/* H1 */}
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">
            Fortnite Invisible Name FNCS 2026:{" "}
            <span className="text-blue-600">How to Get a Blank Username Like the Pros</span>
          </h1>

          {/* Works on badge row */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["✓ Works on PC", "✓ Works on Mobile", "✓ Works on Console", "✓ No ban risk"].map((b) => (
              <span key={b} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{b}</span>
            ))}
          </div>

          {/* Intro */}
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-4">
            You're watching FNCS. A duo drops hot, plays clean, takes the win — and their
            name is completely blank. No letters. No numbers. Just empty space where their
            username should be.
          </p>
          <img src="/fortnite-invisible-name-fncs.webp" alt="Fortnite FNCS 2026 blank name" className="w-full rounded-lg mb-6 shadow-sm" />

          <p className="text-base text-gray-700 leading-relaxed mb-8">
            You're not imagining it. That blank name is real, it's intentional, and getting
            one takes less than 60 seconds. This guide shows you exactly how.
          </p>

          {/* TABLE OF CONTENTS */}
          <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h2>
            <ol className="space-y-2 text-sm text-blue-600">
              {[
                ["#why-pros-use-blank-names", "Why FNCS Pros Use Blank Names"],
                ["#what-it-actually-is", "What the Blank Name Actually Is (Not a Hack)"],
                ["#how-to-get-it", "How to Get Your Blank Name Right Now"],
                ["#what-it-looks-like", "What Blank Names Look Like in FNCS Lobbies"],
                ["#fncs-2026-format", "FNCS 2026 Format — Why Blank Names Are More Common"],
                ["#all-modes", "Does It Work in All Fortnite Modes?"],
                ["#ban-risk", "Will Epic Games Ban Blank Names?"],
                ["#troubleshooting", "Troubleshooting — When It Doesn't Work"],
                ["#faq", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}><a href={href} className="hover:underline">{label}</a></li>
              ))}
            </ol>
          </div>

          {/* ── SECTION 1 ── */}
          <section id="why-pros-use-blank-names" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Why FNCS Pros Use <span className="text-blue-600">Blank Names</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              FNCS 2026 is the most competitive Fortnite season yet. Epic brought back the
              Duo format, the FNCS Major 1 Summit has a $1.300,000 prize pool, and 50
              qualifying duos head to Düsseldorf, Germany on May 29–31.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              With that kind of stage comes a very specific player psychology — and blank
              names are part of it. Here's exactly why competitive players choose them:
            </p>
            <div className="space-y-4">
              {[
                {
                  title: "No kill feed identity",
                  body: "In a 50-duo lobby, your name shows up every time you get an elimination. A blank name means the kill feed shows nothing. Opponents can't instantly track which team is eliminating people or how active you are.",
                },
                {
                  title: "Mental disruption",
                  body: "When you're in a final circle and the leaderboard shows a blank name at the top, it reads differently than . The blank creates a fraction of a second of confusion. In competitive Fortnite, fractions of seconds matter.",
                },
                {
                  title: "Aesthetic intimidation",
                  body: "A clean blank name signals intentionality. It says: this player thought about this. The most dedicated competitive players spend time on their lobby look — a blank name is part of that.",
                },
                {
                  title: "Privacy during ranked grind",
                  body: "FNCS qualification happens through ranked grinding. Some players don't want opponents recognising them and adapting strategies mid-lobby before the game even starts.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <p className="font-bold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 2 ── */}
          <section id="what-it-actually-is" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              The Blank Name Is Not a Hack —{" "}
              <span className="text-blue-600">Here's What It Actually Is</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              No cheats. No third-party software. No account risk.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The blank name trick uses a special Unicode character — specifically the{" "}
              <strong>Hangul Filler (U+3164)</strong>. This character was originally created
              for Korean text rendering. It looks like empty space, but it is technically a
              valid character.
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Epic Games' name validation requires at least one character. The Hangul Filler
              passes that check — it exists as a character — but renders as nothing visible.
              So your name appears completely blank to anyone looking at it.
            </p>
            <div className="bg-gray-900 rounded-lg p-5 my-6">
              <p className="text-green-400 text-sm font-mono mb-2">// How Epic's validator sees it:</p>
              <p className="text-white text-sm font-mono mb-1">Empty field &nbsp;&nbsp;&nbsp;&nbsp;→ "" &nbsp;&nbsp;&nbsp;→ length: 0 → REJECTED</p>
              <p className="text-white text-sm font-mono mb-1">Spaces only &nbsp;&nbsp;&nbsp;→ "  " &nbsp;&nbsp;→ stripped → REJECTED</p>
              <p className="text-green-400 text-sm font-mono">Hangul Filler → "ㅤ" → length: 1 → ACCEPTED ✓ (renders blank)</p>
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>Unicode is a universal text standard.</strong> These characters are
                legal, supported, and have been used in Fortnite since at least 2022 without
                bans. No hacking, no modding — just a text trick.
              </p>
            </div>
          </section>

          {/* ── SECTION 3 ── */}
          <section id="how-to-get-it" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              How to Get Your Blank Name <span className="text-blue-600">Right Now</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The fastest method — under 60 seconds:
            </p>
            <ol className="space-y-4 mb-6">
              {[
                {
                  step: "1",
                  title: "Copy the invisible character",
                  desc: (
                    <>
                      Go to our{" "}
                      <Link href="/fortnite-invisible-character" className="text-blue-600 underline hover:text-blue-500">
                        Fortnite invisible character tool
                      </Link>{" "}
                      and click copy. The Hangul Filler (U+3164) is now in your clipboard.
                      You will not see anything — that is normal.
                    </>
                  ),
                },
                {
                  step: "2",
                  title: "Open Epic Games account settings",
                  desc: "Go to epicgames.com/account or open the Epic Games launcher. Navigate to Account → General → Display Name.",
                },
                {
                  step: "3",
                  title: "Clear your current name and paste",
                  desc: "Delete your existing display name completely. Paste the invisible character (Ctrl+V on PC, long press → Paste on mobile). The field will look empty — it is not.",
                },
                {
                  step: "4",
                  title: "Click Confirm",
                  desc: "Save the change. Open Fortnite — your lobby name is now blank.",
                },
              ].map((item) => (
                <li key={item.step} className="flex gap-4 bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>If it gets rejected on first try:</strong> Paste 2–3 invisible
                characters instead of one. Epic sometimes requires a minimum character
                length. Multiple Hangul Fillers still appear blank but satisfy the minimum
                length check.
              </p>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              <strong>Console players:</strong> Epic name changes must be done via the
              website, not in-game. Log into epicgames.com from a browser, make the change
              there, then relaunch Fortnite.
            </p>
          </section>

          {/* ── SECTION 4 ── */}
          <section id="what-it-looks-like" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              What Blank Names Look Like{" "}
              <span className="text-blue-600">in FNCS Lobbies</span>
            </h2>
            <div className="space-y-4">
              {[
                { title: "In the pre-game lobby", body: "Your name shows blank in the player list. 99 other players see an empty slot where your name should be." },
                { title: "In the kill feed", body: "When you eliminate someone, the feed shows [blank] eliminated [player]. Fast-scanning players often misread this as a display glitch." },
                { title: "On leaderboards", body: "During FNCS qualifiers, the live leaderboard updates in real time. A blank name at rank 1 stands out precisely because there is nothing there." },
                { title: "For your duo partner", body: "Your partner still sees your name normally in squad UI. The blank only affects how other players see you publicly." },
                { title: "In replay files", body: "FNCS replays are studied. Blank names make replay analysis slightly harder — opponents can't search your username to pull your stats mid-event." },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <span className="text-blue-500 font-bold flex-shrink-0 text-lg leading-none mt-0.5">›</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 5 ── */}
          <section id="fncs-2026-format" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              FNCS 2026 Format —{" "}
              <span className="text-blue-600">Why Blank Names Are More Common This Season</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Understanding the tournament structure explains why you are seeing more blank
              names right now.
            </p>
            <div className="space-y-4 mb-6">
              {[
                { title: "FNCS Major 1 Final", date: "April 25–26, 2026", body: "Regional grand finals determine which 50 duos go to the LAN Summit." },
                { title: "FNCS Major 1 Summit", date: "May 29–31, 2026", body: "Düsseldorf, Germany. $1.300,000 prize pool. Top 5 duos qualify for the Global Championship." },
                { title: "The qualification grind", date: "Weeks of play", body: "Getting to Major 1 requires Play-Ins → Heats → Last Chance → Finals across 7 regions. Thousands of duos grind this." },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">{item.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="text-base text-gray-700 leading-relaxed">
              During the qualification grind, lobby anonymity matters more than usual.
              Players actively want opponents to not recognise them, not study their stats,
              and not adapt to their playstyle before the match begins. Blank names solve
              all three. And when fans see pro players with blank names winning FNCS events
              on stream, they immediately search how to get one — that's the traffic
              pattern every season.
            </p>
          </section>
          {/* ================= WHAT ACTUALLY HAPPENED AT FNCS MAJOR 1 ================= */}
          <section id="what-happened" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Update: What Actually Happened at{" "}
              <span className="text-blue-600">FNCS Major 1 Summit</span>
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The Summit has since taken place, so this section fills in what the rest
              of the guide above was written ahead of. A couple of details differ
              slightly from the original plan — the event ran May 29–31 in Düsseldorf
              rather than starting May 30, the field expanded to 75 duos through a
              Second Chance Qualifier, and the total prize pool ended up at{" "}
              <strong>$1.3 million</strong> rather than the originally announced $1
              million.
            </p>

            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Result</th>
                    <th className="text-left px-4 py-3 font-semibold">Detail</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { r: "Summit Champions", d: "Malibuca & Vic0 (Vic0try0na) — $250,000 grand prize" },
                    { r: "EU Major 1 Finals winners", d: "Sky & Scroll — won by over 70 points" },
                    { r: "NA Central Finals winners", d: "Curve & Veno — 727 points" },
                    { r: "NA West Finals winners", d: "VicterV & Khanada — 160 points ahead of 2nd place" },
                    { r: "Peak viewership", d: "605,102 concurrent viewers — the most-watched Fortnite event of the year so far" },
                    { r: "Qualified for Global Championship", d: "Top 15 duos from the Summit" },
                  ].map((row, i) => (
                    <tr key={row.r} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">{row.r}</td>
                      <td className="px-4 py-3 text-gray-700">{row.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Notably, a couple of the highest-profile names heading into the Summit —
              including Peterbot's and Clix's duos — didn't finish in the top five
              despite the pre-event hype, a reminder that FNCS results rarely track
              fan expectations cleanly. Malibuca and Vic0 winning was a genuine
              breakout story rather than a predicted outcome.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700">
                <strong>What's next:</strong> The qualified duos now head toward the
                Fortnite Global Championship, scheduled for September 26–27, 2026 in
                Antwerp, Belgium, where the top 50 duos in the world compete across 12
                games. If you set up a blank name for the Major 1 season, it carries
                over automatically — there's no separate name system for the Global
                Championship qualification path.
              </p>
            </div>
          </section>
          {/* ── SECTION 6 — MODE TABLE ── */}
          <section id="all-modes" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Does It Work in <span className="text-blue-600">All Fortnite Modes</span>?
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The invisible name is tied to your Epic Games account — it works everywhere
              your account does, across all platforms.
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Mode</th>
                    <th className="text-left px-4 py-3 font-semibold">Blank Name Visible?</th>
                    <th className="text-left px-4 py-3 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {modes.map((row, i) => (
                    <tr key={row.mode} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{row.mode}</td>
                      <td className="px-4 py-3 text-green-600 font-semibold whitespace-nowrap">{row.works}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── SECTION 7 ── */}
          <section id="ban-risk" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Will Epic Games <span className="text-blue-600">Ban Blank Names</span>?
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              This question comes up every FNCS season. The short answer: <strong>no bans
                have been issued for invisible names alone.</strong>
            </p>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The characters are valid Unicode — they are not exploits, they do not alter
              game files, and they do not provide mechanical advantages. Epic's naming
              policies prohibit impersonation, harassment, offensive content, and misleading
              names. A blank name does none of these.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                <p className="font-bold text-green-800 text-sm mb-2">✓ Safe to use</p>
                <p className="text-sm text-green-700 leading-relaxed">Plain blank name using U+3164. No impersonation, no offensive content, no game file changes.</p>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                <p className="font-bold text-red-800 text-sm mb-2">✗ Policy violation</p>
                <p className="text-sm text-red-700 leading-relaxed">Using a blank name specifically to impersonate a known pro player's nameplate. That's impersonation — a genuine policy breach.</p>
              </div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <strong>Practical note:</strong> Epic limits display name changes to once
                every two weeks. Plan your change — don't waste it on testing.
              </p>
            </div>
          </section>

          {/* ── SECTION 8 ── */}
          <section id="troubleshooting" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Troubleshooting —{" "}
              <span className="text-blue-600">When the Blank Name Doesn't Work</span>
            </h2>
            <div className="space-y-4">
              {[
                {
                  problem: "Name gets rejected immediately",
                  fix: "Try pasting 2 Hangul Filler characters instead of 1. Epic's minimum character check sometimes requires more than one character.",
                },
                {
                  problem: "Name saves but shows a box or dot",
                  fix: "You're using a different invisible character that your device's font doesn't support. Switch specifically to Hangul Filler (U+3164) — it renders cleanly across all Fortnite-supported devices.",
                },
                {
                  problem: "Mobile paste not working",
                  fix: "Long-press the name field → tap Paste. If it doesn't work, paste the invisible character into your Notes app first, copy it again from Notes, then paste into the Epic account page.",
                },
                {
                  problem: "Name reverts after saving",
                  fix: "This sometimes happens if you try to change the name within the 2-week cooldown window. Check your last change date in Epic account settings.",
                },
                {
                  problem: "Blank name shows differently in different lobbies",
                  fix: "Some screen overlays or streaming software render Unicode characters differently. Your actual in-game name is correct — the discrepancy is in the streaming layer, not the game.",
                },
              ].map((item) => (
                <div key={item.problem} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                  <p className="font-bold text-gray-900 text-sm mb-2">⚠ {item.problem}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">→ {item.fix}</p>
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
                  q: "Does blank name work in FNCS 2026 competitive lobbies?",
                  a: "Yes. The invisible name is tied to your Epic Games account display name — it works identically in casual, ranked, and competitive FNCS lobbies. There is no separate name system for competitive play.",
                },
                {
                  q: "How do I copy the invisible character for Fortnite?",
                  a: "Go to our Fortnite invisible character tool and click the copy button. One click copies the Hangul Filler character to your clipboard. Then paste it into your Epic account display name.",
                },
                {
                  q: "Why do FNCS players use blank names specifically?",
                  a: "Competitive players use blank names for lobby anonymity — opponents can't recognise them from previous matches, can't look up their stats in real time, and experience a brief moment of confusion in the kill feed.",
                },
                {
                  q: "What's the best invisible character for Fortnite in 2026?",
                  a: "The Hangul Filler (U+3164) is the most reliable option in 2026. It passes Epic's username validation and renders as a clean blank on PC, mobile, and all consoles. Our tool uses this character by default.",
                },
                {
                  q: "Will I get banned for using a blank name in FNCS?",
                  a: "No bans have been issued for invisible display names alone in Fortnite. Don't use blank names to impersonate specific players — that's where the policy violation begins.",
                },
                {
                  q: "How long does a Fortnite name change last?",
                  a: "Your blank name stays until you change it. Epic allows display name changes once every two weeks. There is no expiry.",
                },
                {
                  q: "Can my duo partner see my name normally?",
                  a: "Yes. Your partner sees your name in squad UI. The blank only affects how other players and enemies see you in the lobby, kill feed, and leaderboards.",
                },
                {
                  q: "What's the FNCS Major 1 Summit prize pool?",
                  a: "$1.300,000 USD. 50 duos from all regions compete at the PSD Bank Dome in Düsseldorf, Germany on May C, 2026. The top 5 qualify directly for the Fortnite Global Championship.",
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

          {/* ── CTA / CONCLUSION ── */}
          <section className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Get Your Blank Name Before FNCS Major 1 Finals
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              FNCS Major 1 Finals run <strong>April 25–26, 2026</strong>. The Summit LAN is
              <strong> May 29–31</strong>. If you're grinding ranked to qualify — or just
              want the same aesthetic as the pros — the blank name takes under two minutes
              to set up.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              Copy the character → paste → confirm. Done. The same Unicode method also
              works for{" "}
              <Link href="/invisible-name-pubg/" className="text-blue-600 underline hover:text-blue-500">PUBG blank names</Link>
              {" "}and{" "}
              <Link href="/invisible-name-free-fire/" className="text-blue-600 underline hover:text-blue-500">Free Fire invisible space</Link>.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                Copy Invisible Character →
              </Link>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Not affiliated with or endorsed by Epic Games. "Fortnite" and "FNCS" are
              trademarks of Epic Games, Inc. · Last updated: April 2026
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