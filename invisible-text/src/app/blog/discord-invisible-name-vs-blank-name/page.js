// app/blog/discord-invisible-name-vs-blank-name/page.jsx

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import { blogUpdatedDates } from "@/lib/blogUpdatedDates";

const slug = "discord-invisible-name-vs-blank-name";

const updatedDate = blogUpdatedDates[slug];
// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Discord Invisible Name vs Blank Name 2026 — Are They the Same Thing?",
  description:
    "Discord invisible name and blank name mean the same thing — but there are real differences in how you set them up. Global display name vs server nickname, which Unicode character to use, desktop vs mobile steps, and every FAQ answered.",
  alternates: {
    canonical: "https://invisiblemsg.com/blog/discord-invisible-name-vs-blank-name/",
  },
  openGraph: {
    title: "Discord Invisible Name vs Blank Name 2026 — Are They the Same Thing?",
    description:
      "Complete breakdown of Discord blank vs invisible names. Which characters work, global name vs server nickname, platform steps, and what to do when Discord filters your invisible character.",
    url: "https://invisiblemsg.com/blog/discord-invisible-name-vs-blank-name/",
    siteName: "InvisibleMsg",
    type: "article",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: "Discord Invisible Name vs Blank Name 2026 — Are They the Same Thing?",
    description:
      "Side-by-side comparison of Discord invisible name and blank name. Covers Unicode character options, global display name vs server nickname setup, desktop and mobile steps, and common problems.",
    url: "https://invisiblemsg.com/blog/discord-invisible-name-vs-blank-name/",
    datePublished: "2026-05-18",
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
      "Discord invisible name, Discord blank name, Discord no name, Discord blank nickname, invisible Discord name 2026, U+3164 Discord, Discord display name empty, how to get blank Discord name",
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
        name: "Discord Invisible Name vs Blank Name 2026",
        item: "https://invisiblemsg.com/blog/discord-invisible-name-vs-blank-name/",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Discord invisible name the same as blank name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — both terms describe the same result: a Discord display name that appears completely empty. Both use invisible Unicode characters, most commonly U+3164 (Hangul Filler). The only difference is which word the person uses to describe what they see.",
        },
      },
      {
        "@type": "Question",
        name: "Can I have a truly empty Discord name with no characters at all?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Discord requires at least one character in the display name field and rejects empty submissions. An invisible Unicode character like U+3164 satisfies this requirement while appearing completely blank on screen.",
        },
      },
      {
        "@type": "Question",
        name: "What is the best invisible character for Discord in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Hangul Filler (U+3164) is the most reliable option for Discord in 2026, with around a 90% success rate. Braille Pattern Blank (U+2800) is the best alternative if U+3164 is rejected.",
        },
      },
      {
        "@type": "Question",
        name: "Does a Discord blank name show in DMs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Your display name appears blank in DMs exactly the same way it appears in servers. The invisible character is part of your account's display name — it applies everywhere that name is shown.",
        },
      },
      {
        "@type": "Question",
        name: "Will Discord ban me for using an invisible name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No bans have been reported for invisible display names alone on Discord. Using Unicode characters in your username is not prohibited by Discord's community guidelines. The policy restricts harassment, spam, and impersonation — not Unicode character choices.",
        },
      },
    ],
  },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const characterTable = [
  {
    name: "Hangul Filler",
    code: "U+3164",
    result: "Fully invisible",
    rate: "90%",
    recommended: true,
  },
  {
    name: "Braille Pattern Blank",
    code: "U+2800",
    result: "Fully invisible",
    rate: "88%",
    recommended: false,
  },
  {
    name: "Ideographic Space",
    code: "U+3000",
    result: "Visible wide gap",
    rate: "92%",
    recommended: false,
  },
  {
    name: "Zero Width Space",
    code: "U+200B",
    result: "Invisible",
    rate: "65%",
    recommended: false,
  },
];

const termTable = [
  {
    term: "Invisible Discord name",
    meaning: "Display name that appears completely empty",
    method: "U+3164 or U+2800 in global display name",
  },
  {
    term: "Blank Discord name",
    meaning: "Same — display name appears completely empty",
    method: "U+3164 or U+2800 in global display name",
  },
  {
    term: "No name Discord",
    meaning: "Same — display name appears completely empty",
    method: "U+3164 or U+2800 in global display name",
  },
  {
    term: "Discord blank nickname",
    meaning: "Server-specific blank name (overrides global)",
    method: "U+3164 in per-server nickname field",
  },
];

const platformSteps = [
  {
    platform: "Desktop (Windows / Mac)",
    icon: "🖥",
    color: "border-blue-400",
    headerBg: "bg-blue-700",
    steps: [
      "Open Discord → click the ⚙ gear icon (bottom left)",
      "Go to My Account → click Edit next to your display name",
      "Clear your current display name completely",
      "Paste the invisible character — 1× U+3164",
      "Click Save Changes",
    ],
  },
  {
    platform: "Mobile (Android / iOS)",
    icon: "📱",
    color: "border-orange-400",
    headerBg: "bg-orange-500",
    steps: [
      "Open Discord → tap your profile icon (bottom right)",
      "Tap your display name at the top",
      "Tap Display Name to edit",
      "Clear the field completely",
      "Long-press → Paste the invisible character → Save",
    ],
  },
  {
    platform: "Web (discord.com)",
    icon: "🌐",
    color: "border-green-400",
    headerBg: "bg-green-600",
    steps: [
      "Go to discord.com and log in",
      "Click ⚙ User Settings → My Account",
      "Click the pencil icon next to your display name",
      "Clear the name field and paste U+3164",
      "Click Save Changes",
    ],
  },
];

const confusionScenarios = [
  {
    label: "Scenario A",
    badgeColor: "bg-red-100 text-red-700",
    title: 'Your name is "invisible" — but others see a box symbol (□)',
    cause:
      "The character U+3164 renders as blank on your device but another user's device doesn't have the font glyph for that Unicode point, so they see a placeholder box instead.",
    fix: "Switch to U+2800 (Braille Pattern Blank). It has broader font support across older Android and iOS versions where U+3164 may not render.",
  },
  {
    label: "Scenario B",
    badgeColor: "bg-yellow-100 text-yellow-700",
    title: 'Your "blank" name shows as the Korean character ㅤ on some platforms',
    cause:
      "You copied U+3164 from a source that added visible text encoding. The character that pasted is not the clean Hangul Filler — it's a formatted version that renders as visible on some systems.",
    fix: "Re-copy the character fresh from our Discord invisible text tool. The copy button ensures a clean, unformatted Unicode code point.",
  },
  {
    label: "Scenario C",
    badgeColor: "bg-blue-100 text-blue-700",
    title: "Name saves but Discord immediately reverts it",
    cause:
      "Discord's validation layer filtered the character you used. This happens most often with U+200B (Zero Width Space), which Discord has partially blocked.",
    fix: "Use U+3164 or U+2800 instead. These pass Discord's current name validation. If still rejected, try pasting two U+3164 characters — some Discord builds require a minimum character count.",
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
              <li className="text-gray-600 font-medium">Discord Invisible Name vs Blank Name 2026</li>
            </ol>
          </nav>

          {/* Category + Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">Discord</span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">Messaging</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ Updated {updatedDate}</span>

            <span className="text-sm text-gray-400">· 7 min read</span>
            <span className="text-sm text-gray-400">· By <span className="text-gray-600 font-medium">Subhan Akhtar</span></span>
          </div>

          {/* H1 */}
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">
            Discord Invisible Name vs Blank Name —{" "}
            <span className="text-blue-600">Are They Actually the Same Thing?</span>
          </h1>

          {/* Badge row */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              "✓ Desktop",
              "✓ Mobile",
              "✓ Web",
              "✓ Server Nicknames",
              "✓ No ban risk",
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
            You search for "Discord invisible name" and find one guide. Someone else
            searches "Discord blank name" and lands on a different one. Are they looking
            for the same thing?
          </p>
          <img src="/Discord-Invisible-Name-vs-Blank-Name.webp" alt="Discord invisible name vs blank name" className="w-full rounded-lg shadow-md mb-6" />
          <p className="text-base text-gray-700 leading-relaxed mb-8">
            Almost entirely yes — but there are two specific situations where the
            difference actually matters. This guide covers both, plus the exact setup
            steps for every platform.
          </p>

          {/* Quick answer box */}
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6 mb-10">
            <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">Quick Answer</p>
            <p className="text-base font-semibold text-gray-900 leading-relaxed">
              Discord invisible name and blank name are the same result achieved the same
              way — Unicode invisible characters in your display name field. The word
              someone uses depends on whether they're describing the{" "}
              <span className="text-indigo-600">method</span> (invisible characters) or
              the <span className="text-indigo-600">outcome</span> (blank-looking name).
              Both use U+3164 or U+2800. Both look identical.
            </p>
          </div>

          {/* TABLE OF CONTENTS */}
          <div className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-3">Table of Contents</h2>
            <ol className="space-y-2 text-sm text-blue-600">
              {[
                ["#definition", "The Actual Difference Between the Two Terms"],
                ["#one-real-difference", "One Real Practical Difference — Character Count"],
                ["#which-character", "Which Character to Use on Discord in 2026"],
                ["#global-vs-nickname", "Global Display Name vs Server Nickname"],
                ["#setup-steps", "Setup Steps — Desktop, Mobile, and Web"],
                ["#confusion-scenarios", "3 Situations Where People Get Confused"],
                ["#ban-risk", "Will Discord Ban You for an Invisible Name?"],
                ["#other-platforms", "Same Method on Other Messaging Platforms"],
                ["#term-summary", "All Terms — Quick Reference Table"],
                ["#faq", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:underline">{label}</a>
                </li>
              ))}
            </ol>
          </div>

          {/* ── SECTION 1 ── */}
          <section id="definition" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              The Actual Difference Between{" "}
              <span className="text-blue-600">the Two Terms</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Here's the full breakdown of how people use these terms — and what they
              actually mean technically:
            </p>
            <div className="space-y-4 mb-6">
              {[
                {
                  term: "Invisible name",
                  color: "border-indigo-400",
                  badgeBg: "bg-indigo-100 text-indigo-700",
                  body: "Describes the method. The name is made of invisible Unicode characters — characters that exist in the code and pass validation, but have no visible glyph. People who understand the Unicode trick use this term.",
                },
                {
                  term: "Blank name",
                  color: "border-blue-400",
                  badgeBg: "bg-blue-100 text-blue-700",
                  body: "Describes the visual result. When someone looks at the name and sees nothing, they call it blank. People who discovered the trick and want to copy it use this term — they don't necessarily know about Unicode.",
                },
                {
                  term: "No name / Empty name",
                  color: "border-gray-300",
                  badgeBg: "bg-gray-100 text-gray-600",
                  body: "A casual description of the same outcome. Often used in questions: 'how do I get no name on Discord?' All three phrases lead to the same method and the same result.",
                },
              ].map((item) => (
                <div
                  key={item.term}
                  className={`bg-white border-l-4 ${item.color} rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-5`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.badgeBg}`}>
                      {item.term}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="bg-gray-900 rounded-lg p-5">
              <p className="text-green-400 text-sm font-mono mb-2">// What Discord actually stores:</p>
              <p className="text-white text-sm font-mono mb-1">True empty field &nbsp;&nbsp;&nbsp;→ "" &nbsp;&nbsp;&nbsp;&nbsp;→ rejected by Discord</p>
              <p className="text-white text-sm font-mono mb-1">Spaces only &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ "   " &nbsp;&nbsp;→ stripped, rejected</p>
              <p className="text-green-400 text-sm font-mono">Invisible char &nbsp;&nbsp;&nbsp;→ "ㅤ" &nbsp;&nbsp;→ valid ✓ → renders as blank</p>
            </div>
          </section>

          {/* ── SECTION 2 ── */}
          <section id="one-real-difference" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              One Real Practical Difference —{" "}
              <span className="text-blue-600">Character Count</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Conceptually identical, but there is one situation where you need to think
              about how many invisible characters to use:
            </p>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              {[
                {
                  title: "Single character (1×)",
                  badge: "Most common",
                  badgeColor: "bg-green-100 text-green-700",
                  desc: "One U+3164 character. Works on the majority of Discord setups. This is what most guides mean when they say 'invisible name'.",
                  border: "border-green-300",
                },
                {
                  title: "Multi-character (2–3×)",
                  badge: "Sometimes needed",
                  badgeColor: "bg-yellow-100 text-yellow-700",
                  desc: "Some Discord server configurations or older client builds enforce a minimum character count. Two or three invisible characters still look blank but satisfy the minimum.",
                  border: "border-yellow-300",
                },
                {
                  title: "Wide-space variant",
                  badge: "Not truly invisible",
                  badgeColor: "bg-red-100 text-red-700",
                  desc: "U+3000 (Ideographic Space) creates a slightly visible wide gap rather than true invisibility. Higher acceptance rate, but perceptible on some screens — technically 'blank-ish' rather than invisible.",
                  border: "border-red-300",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`bg-white border ${item.border} rounded-lg p-5`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
              <p className="text-sm text-gray-700">
                <strong>Safe default:</strong> Start with one U+3164. If Discord rejects
                it, paste two copies. Both appear identical from the outside — completely
                blank.
              </p>
            </div>
          </section>

          {/* ── SECTION 3 ── */}
          <section id="which-character" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Which Character to Use on Discord —{" "}
              <span className="text-blue-600">2026 Compatibility</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              Discord's name validation has evolved over time. Here's how each invisible
              character performs on current Discord builds:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Character</th>
                    <th className="text-left px-4 py-3 font-semibold">Code</th>
                    <th className="text-left px-4 py-3 font-semibold">Visual Result</th>
                    <th className="text-left px-4 py-3 font-semibold">Discord Success Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {characterTable.map((row, i) => (
                    <tr key={row.code} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900">
                        <span className="flex items-center gap-2">
                          {row.name}
                          {row.recommended && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                              Recommended
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-gray-600">{row.code}</td>
                      <td className="px-4 py-3 text-gray-700">{row.result}</td>
                      <td className="px-4 py-3 font-semibold text-gray-800">{row.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>Note on U+3000:</strong> Ideographic Space has the highest
                acceptance rate but isn't truly invisible — it creates a noticeable wide
                gap on some screens. Use it only if U+3164 and U+2800 both fail after a
                Discord update.
              </p>
            </div>
          </section>

          {/* ── SECTION 4 ── */}
          <section id="global-vs-nickname" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Global Display Name vs Server Nickname —{" "}
              <span className="text-blue-600">The Real Distinction</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              This is the one area where "invisible name" and "blank name" can actually
              refer to different things — not because the characters differ, but because
              the placement differs.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-white border border-indigo-300 rounded-lg shadow-sm overflow-hidden">
                <div className="bg-indigo-600 text-white px-5 py-3 font-bold text-sm">
                  Global Display Name — "Invisible Name"
                </div>
                <div className="p-5 space-y-3 text-sm text-gray-600">
                  <p>Set in: <strong className="text-gray-900">User Settings → My Account → Display Name</strong></p>
                  <p>Scope: <strong className="text-gray-900">Shows across ALL Discord servers by default</strong></p>
                  <p>When servers call it: People say "invisible name" because it applies globally to your identity.</p>
                  <p>Override: A server nickname overrides this on that specific server.</p>
                </div>
              </div>
              <div className="bg-white border border-blue-300 rounded-lg shadow-sm overflow-hidden">
                <div className="bg-blue-600 text-white px-5 py-3 font-bold text-sm">
                  Server Nickname — "Blank Name"
                </div>
                <div className="p-5 space-y-3 text-sm text-gray-600">
                  <p>Set in: <strong className="text-gray-900">Right-click name → Edit Server Profile → Nickname</strong></p>
                  <p>Scope: <strong className="text-gray-900">Only on that specific server</strong></p>
                  <p>When people call it: "Blank nickname" — because you see the blank result on a per-server basis.</p>
                  <p>Override: This overrides your global display name on that server only.</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-lg p-5">
              <p className="text-green-400 text-sm font-mono mb-3">// Example setup:</p>
              <p className="text-white text-sm font-mono mb-1">Global display name &nbsp;&nbsp;→ U+3164 (invisible on every server)</p>
              <p className="text-white text-sm font-mono mb-1">Server A nickname &nbsp;&nbsp;&nbsp;→ "MyActualName" (overrides global on Server A)</p>
              <p className="text-green-400 text-sm font-mono">Server B nickname &nbsp;&nbsp;&nbsp;→ U+3164 (blank on Server B too)</p>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mt-4">
              You can mix these freely — visible on some servers, blank on others, using
              the same global account.
            </p>
          </section>
          {/* ================= CUSTOM STATUS — A THIRD FIELD ================= */}
          <section id="custom-status" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              A Third Field Nobody Mentions: Custom Status
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The Global Display Name vs Server Nickname comparison above covers the
              two fields most people mean by "invisible name," but Discord has a third,
              separate text field that can be made blank the same way: Custom Status —
              the short line of text that appears under your name in the member list
              and friends sidebar, set via your profile picture → Set Custom Status.
            </p>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              This field behaves independently from both the display name and server
              nickname. It's global like the display name (not per-server like a
              nickname), but it's optional in a way neither of the other two fields
              are — Discord allows a genuinely empty Custom Status by default, since
              clearing it just removes the status line entirely rather than requiring
              a placeholder character.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              Where an invisible character becomes relevant here is a specific edge
              case: some emoji-only or minimal-status setups use U+3164 alongside a
              single emoji so the status shows just the emoji with no trailing text
              space — pasting the invisible character after the emoji keeps the field
              "filled" for apps that check status length, while visually showing only
              the emoji. This is a different use case from making a name disappear;
              it's closer to the invisible-spacer technique covered in some of the
              creative-uses guides on this site.
            </p>
          </section>

          {/* ================= FINDING A BLANK-NAMED USER VIA SEARCH ================= */}
          <section id="search-discoverability" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Can You Search For Someone With a Blank Name?
            </h2>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              A question that comes up once someone actually sets an invisible name:
              can other people still find them? Discord's member search (the search
              icon inside a server's member list, or Ctrl/Cmd+K for the global quick
              switcher) matches against the account's username handle first, not the
              display name — so searching for someone's exact @handle finds them
              normally regardless of what their display name looks like.
            </p>

            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Where it gets harder is searching by display name specifically, which
              some people do when they only remember how a name looked rather than the
              handle behind it. An invisible display name obviously can't be typed into
              a search box, so anyone trying to find that person by typing what they
              saw — nothing — has no useful search term to work with. The quick
              switcher's fuzzy matching also relies on visible characters, so it has
              nothing to match against for a purely invisible name.
            </p>

            <p className="text-sm text-gray-600 leading-relaxed">
              In practice, this means a blank name makes you effectively unsearchable
              by name while remaining fully findable by handle — the same split
              covered in the mentions and search sections of other invisible-name
              guides on this site. If you want to stay reachable by name-based search
              while still keeping a mostly blank look, pairing one visible character
              with an invisible one (rather than going fully blank) keeps a minimal
              search anchor intact.
            </p>
          </section>
          {/* ── SECTION 5 — SETUP STEPS ── */}
          <section id="setup-steps" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Setup Steps —{" "}
              <span className="text-blue-600">Desktop, Mobile, and Web</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-6">
              The invisible character method works identically across all Discord platforms.
              Only the interface layout differs:
            </p>
            <div className="space-y-5 mb-6">
              {platformSteps.map((platform) => (
                <div
                  key={platform.platform}
                  className={`bg-white border ${platform.color} rounded-lg shadow-sm overflow-hidden`}
                >
                  <div className={`${platform.headerBg} text-white px-5 py-3 font-bold text-sm flex items-center gap-2`}>
                    <span>{platform.icon}</span>
                    {platform.platform}
                  </div>
                  <ol className="p-5 space-y-3">
                    {platform.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <p className="text-sm text-gray-700">
                <strong>For blank server nickname</strong> (not global name): Right-click
                your username in any server's member list → Edit Server Profile → clear the
                Nickname field → paste U+3164 → Save. This only affects that server.
              </p>
            </div>
          </section>

          {/* ── SECTION 6 — CONFUSION ── */}
          <section id="confusion-scenarios" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              3 Situations Where{" "}
              <span className="text-blue-600">People Get Confused</span>
            </h2>
            <div className="space-y-5">
              {confusionScenarios.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-gray-200 rounded-lg shadow-sm p-5"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                      {item.label}
                    </span>
                    <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">
                    <strong>Why it happens:</strong> {item.cause}
                  </p>
                  <div className="bg-green-50 border border-green-200 rounded p-3">
                    <p className="text-sm text-gray-700">
                      <strong>Fix:</strong> {item.fix}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 7 — BAN RISK ── */}
          <section id="ban-risk" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Will Discord Ban You for{" "}
              <span className="text-blue-600">an Invisible Name?</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              No bans have been reported for invisible display names alone. Discord's
              Community Guidelines restrict harmful, offensive, and deceptive content —
              not Unicode character choices.
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                <p className="font-bold text-green-800 text-sm mb-2">✓ Safe to use</p>
                <ul className="space-y-1.5">
                  {[
                    "Blank global display name",
                    "Blank server nickname",
                    "Multiple invisible characters stacked",
                    "Using for aesthetic or privacy reasons",
                  ].map((i) => (
                    <li key={i} className="text-sm text-green-700 flex gap-2"><span>→</span>{i}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                <p className="font-bold text-red-800 text-sm mb-2">✗ Potential policy issue</p>
                <ul className="space-y-1.5">
                  {[
                    "Using a blank name to impersonate a specific user",
                    "Blank name + misleading avatar to deceive others",
                    "Evading a server ban via name changes",
                  ].map((i) => (
                    <li key={i} className="text-sm text-red-700 flex gap-2"><span>→</span>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-sm text-gray-700">
                Server admins can always see your account's username handle (@yourhandle)
                and user ID regardless of your display name. An invisible display name
                affects visual presentation only — it doesn't hide your account from
                moderation tools.
              </p>
            </div>
          </section>

          {/* ── SECTION 8 — OTHER PLATFORMS ── */}
          <section id="other-platforms" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Same Method on{" "}
              <span className="text-blue-600">Other Messaging Platforms</span>
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-5">
              The invisible vs blank name distinction applies the same way across other
              platforms. The characters are identical everywhere:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  platform: "WhatsApp",
                  icon: "💬",
                  char: "U+3164 or U+2800",
                  use: "Blank message and profile name",
                  href: "/blank-whatsapp-message/",
                },
                {
                  platform: "Telegram",
                  icon: "✈️",
                  char: "U+3164",
                  use: "Blank display name and messages",
                  href: "/",
                },
                {
                  platform: "Instagram",
                  icon: "📸",
                  char: "U+2800",
                  use: "Bio spacing and blank comments",
                  href: "/blank-space-instagram/",
                },
              ].map((item) => (
                <div
                  key={item.platform}
                  className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xl">{item.icon}</span>
                    <p className="font-bold text-gray-900 text-sm">{item.platform}</p>
                  </div>
                  <p className="text-xs text-gray-500 mb-1"><strong>Best char:</strong> {item.char}</p>
                  <p className="text-xs text-gray-500 mb-3">{item.use}</p>
                  <Link href={item.href} className="text-xs text-blue-600 font-semibold hover:underline">
                    View tool →
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 9 — TERM TABLE ── */}
          <section id="term-summary" className="mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              All Terms —{" "}
              <span className="text-blue-600">Quick Reference Table</span>
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-white">
                    <th className="text-left px-4 py-3 font-semibold">Term People Use</th>
                    <th className="text-left px-4 py-3 font-semibold">What It Means</th>
                    <th className="text-left px-4 py-3 font-semibold">Method</th>
                  </tr>
                </thead>
                <tbody>
                  {termTable.map((row, i) => (
                    <tr key={row.term} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{row.term}</td>
                      <td className="px-4 py-3 text-gray-700 text-xs">{row.meaning}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{row.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                  q: "Is Discord invisible name the same as blank name?",
                  a: "Yes — both describe a display name that appears completely empty. Both use invisible Unicode characters. The difference is only in the word people choose: 'invisible' describes the method, 'blank' describes what you see.",
                },
                {
                  q: "Can I have a truly empty Discord name with no characters at all?",
                  a: "No. Discord requires at least one character in the display name field. An invisible Unicode character like U+3164 satisfies this while looking completely blank to everyone viewing it.",
                },
                {
                  q: "What is the best invisible character for Discord in 2026?",
                  a: "Hangul Filler (U+3164) is the most reliable in 2026, with around a 90% acceptance rate. Braille Pattern Blank (U+2800) is the best backup at 88%.",
                },
                {
                  q: "Does a blank Discord name show in DMs?",
                  a: "Yes. Your display name is global to your account — it appears blank in DMs, servers, and anywhere else your name is shown.",
                },
                {
                  q: "Can Discord server admins see my invisible name characters?",
                  a: "Admins can see your username handle (@yourhandle) and user ID regardless of your display name. They cannot see the specific Unicode characters in your display name unless they copy it and inspect it in a Unicode tool.",
                },
                {
                  q: "Can I have a blank server nickname on every server?",
                  a: "Yes. Server nicknames are set individually per server via right-click → Edit Server Profile → Nickname. Set U+3164 in as many servers as you want — each is independent.",
                },
                {
                  q: "Does an invisible Discord name affect my roles or permissions?",
                  a: "No. Roles and permissions are tied to your account ID, not your display name. An invisible name has zero effect on server access or what you can do.",
                },
                {
                  q: "Will Discord ban me for having an invisible name?",
                  a: "No bans have been reported for invisible display names alone. Discord's policy restricts harmful content and impersonation — not Unicode character choices in display names.",
                },
                {
                  q: "What do I do if my invisible name shows as a box symbol to others?",
                  a: "Switch from U+3164 to U+2800 (Braille Pattern Blank). The box symbol means the viewer's device font doesn't support U+3164's rendering — U+2800 has broader font compatibility.",
                },
                {
                  q: "How is a blank server nickname different from an invisible global name?",
                  a: "Same character, different scope. A blank server nickname only affects how you appear on that specific server. An invisible global display name is your default across all servers that haven't given you a nickname.",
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
                  <p className="mt-4 text-slate-400 border-t border-slate-700 pt-3 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* ── CTA ── */}
          <section className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Get Your Discord Invisible Character
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-3">
              Whether you call it invisible or blank — the setup takes under a minute. Copy
              the Hangul Filler from our Discord tool, paste it into your display name field,
              save. Done.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              The same character works for{" "}
              <Link href="/blank-whatsapp-message/" className="text-blue-600 underline hover:text-blue-500">
                WhatsApp blank messages
              </Link>
              {" "}and{" "}
              <Link href="/invisible-name-pubg/" className="text-blue-600 underline hover:text-blue-500">
                PUBG blank names
              </Link>
              {" "}too.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/invisible-name-discord/"
                className="inline-flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752c4] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                Discord Invisible Name Tool →
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-2 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                All Invisible Characters →
              </Link>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 border border-gray-300 text-gray-600 hover:bg-gray-50 px-5 py-3 rounded-xl font-bold text-sm transition-colors"
              >
                ← Back to Blog
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              Not affiliated with or endorsed by Discord Inc. "Discord" is a trademark of
              Discord Inc. · Last updated: May 2026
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