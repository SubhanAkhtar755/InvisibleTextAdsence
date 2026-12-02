// app/about/page.jsx
// ─────────────────────────────────────────────────────────────────────────────
// E-E-A-T OPTIMIZED — v4
// Updates vs v3:
//   • Rebalanced brand vs founder emphasis (target: brand 90% / founder 10%)
//   • Metadata description: brand-first, founder mentioned once at the end
//   • Opening paragraph: brand sentence first, founder credit as a closing line
//   • "Meet the Founder" section: reduced "Subhan Akhtar" repetition (~7 → ~3),
//     rewritten to lead with the product's story rather than the person's
//   • Contact section: "Subhan reads every message personally" → team/brand voice
//   • Person/Organization schema left untouched (invisible, SEO-only — no need
//     to change; search engines still get full E-E-A-T signals)
//   • GitHub/LinkedIn links kept on About page only, as before
// ─────────────────────────────────────────────────────────────────────────────

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";

import {
  FaFacebook, FaEnvelope, FaShieldAlt, FaTools,
  FaUsers, FaCheckCircle, FaWhatsapp, FaInstagram,
  FaTwitter, FaTiktok, FaTelegram, FaYoutube,
  FaReddit, FaLinkedin, FaSnapchat, FaDiscord,
  FaRocket, FaStar, FaGlobe, FaLock, FaSearch,
  FaBug, FaMagic, FaGamepad, FaCode, FaUser,
  FaGithub,
} from "react-icons/fa";
import Link from "next/link";

// ─── METADATA ─────────────────────────────────────────────────────────────────
export const metadata = {
  title: "About InvisibleMsg | Free Unicode & Invisible Text Tools",
  description:
    "InvisibleMsg.com is a free, browser-based toolkit for invisible characters, blank text, fancy text, and Unicode detection. No signup. No data collected. Founded in 2025 by Subhan Akhtar. Tested 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/about/",
  },
};

// ─── SCHEMA ───────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Subhan Akhtar",
    url: "https://invisiblemsg.com/about/",
    worksFor: {
      "@type": "Organization",
      name: "InvisibleMsg",
      url: "https://invisiblemsg.com",
    },
    jobTitle: "Founder & Developer",
    sameAs: [
      "https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo",
      "https://www.facebook.com/share/1NJsZnaoS8/",
    ],
    knowsAbout: [
      "Unicode characters",
      "Invisible text tools",
      "Zero-width space",
      "Hangul Filler",
      "Blank text generation",
      "Web development",
      "Platform compatibility testing",
      "Content writing",
      "Technical writing",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "InvisibleMsg",
    url: "https://invisiblemsg.com",
    logo: "https://invisiblemsg.com/Logo.webp",
    description:
      "InvisibleMsg.com provides browser-based tools to copy, generate, inspect, detect, and clean blank and invisible Unicode characters, along with fancy text generation and Unicode text utilities.",
    email: "info@invisiblemsg.com",
    founder: {
      "@type": "Person",
      name: "Subhan Akhtar",
    },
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
    foundingDate: "2025",
    sameAs: [
      "https://www.linkedin.com/in/subhan-akhtar-109246329/",
      "https://github.com/SubhanAkhtar755",
    ],

    knowsAbout: [
      "Unicode characters",
      "Invisible text",
      "Blank characters",
      "Zero-width space",
      "Fancy text generator",
      "Invisible character detector",
      "Text formatting tools",
      "Unicode whitespace",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "About Us – InvisibleMsg.com",
    url: "https://invisiblemsg.com/about/",
    description:
      "About InvisibleMsg.com — founded by Subhan Akhtar. Learn about our tools, mission, platform compatibility, methodology, and responsible use guidelines.",
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: "Subhan Akhtar",
    },
    publisher: {
      "@type": "Organization",
      name: "InvisibleMsg",
      url: "https://invisiblemsg.com",
      logo: {
        "@type": "ImageObject",
        url: "https://invisiblemsg.com/Logo.webp",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "InvisibleMsg.com — All Tools",
    description:
      "Complete list of Unicode and invisible text tools available on InvisibleMsg.com",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Invisible Character Copy", url: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Invisible Character Detector", url: "https://invisiblemsg.com/invisible-detector/" },
      { "@type": "ListItem", position: 3, name: "Fancy Text Generator", url: "https://invisiblemsg.com/fancy-text-generator/" },
      { "@type": "ListItem", position: 4, name: "Invisible Text Information", url: "https://invisiblemsg.com/invisible-text-information/" },
      { "@type": "ListItem", position: 5, name: "Blank Space for Instagram", url: "https://invisiblemsg.com/blank-space-instagram/" },
      { "@type": "ListItem", position: 6, name: "Invisible Ink for iPhone", url: "https://invisiblemsg.com/invisible-ink-for-iphone/" },
      { "@type": "ListItem", position: 7, name: "Invisible Name Discord", url: "https://invisiblemsg.com/invisible-name-discord/" },
      { "@type": "ListItem", position: 8, name: "Invisible Name TikTok", url: "https://invisiblemsg.com/invisible-name-tiktok/" },
      { "@type": "ListItem", position: 9, name: "Blank Name for PUBG", url: "https://invisiblemsg.com/invisible-name-pubg/" },
      { "@type": "ListItem", position: 10, name: "Invisible Name Free Fire", url: "https://invisiblemsg.com/invisible-name-free-fire/" },
      { "@type": "ListItem", position: 11, name: "Blank Chat Copy", url: "https://invisiblemsg.com/blank-chat-copy/" },
      { "@type": "ListItem", position: 12, name: "Blank Forms Invisible Words", url: "https://invisiblemsg.com/blank-forms-invisible-words/" },
      { "@type": "ListItem", position: 13, name: "Blank Message Telegram", url: "https://invisiblemsg.com/blank-message-telegram/" },
      { "@type": "ListItem", position: 14, name: "Blank Name Twitter", url: "https://invisiblemsg.com/blank-name-twitter/" },
      { "@type": "ListItem", position: 15, name: "Blank Space Character HTML", url: "https://invisiblemsg.com/blank-space-character-html/" },
      { "@type": "ListItem", position: 16, name: "Blank Space YouTube", url: "https://invisiblemsg.com/blank-space-youtube/" },
      { "@type": "ListItem", position: 17, name: "Blank Text Survey", url: "https://invisiblemsg.com/blank-text-survey/" },
      { "@type": "ListItem", position: 18, name: "Blank WhatsApp Message", url: "https://invisiblemsg.com/blank-whatsapp-message/" },
      { "@type": "ListItem", position: 19, name: "Facebook Invisible Name", url: "https://invisiblemsg.com/facebook-invisible-name/" },
      { "@type": "ListItem", position: 20, name: "Fortnite Invisible Character", url: "https://invisiblemsg.com/fortnite-invisible-character/" },
      { "@type": "ListItem", position: 21, name: "Roblox Invisible Name", url: "https://invisiblemsg.com/roblox-invisible-name/" },
      { "@type": "ListItem", position: 22, name: "Steam Invisible Character", url: "https://invisiblemsg.com/steam-invisible-character/" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "About Us", item: "https://invisiblemsg.com/about/" },
    ],
  },
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const ALL_TOOLS = [
  {
    category: "Invisible & Blank Text Tools",
    items: [
      {
        name: "Invisible Character Copy",
        href: "/",
        badge: "Most Popular",
        badgeColor: "bg-blue-100 text-blue-700",
        desc: "One-click copy of zero-width space, non-breaking space, Hangul Filler, Braille Blank, and more. The fastest way to get a tested invisible character for any platform.",
      },
      {
        name: "Invisible Character Detector",
        href: "/invisible-detector/",
        badge: "New",
        badgeColor: "bg-green-100 text-green-700",
        desc: "Paste any text and instantly detect whether it contains invisible or zero-width Unicode characters — with exact character names, positions, and Unicode code points.",
      },
    ],
  },
  {
    category: "Text Styling & Fancy Text Tools",
    items: [
      {
        name: "Fancy Text Generator",
        href: "/fancy-text-generator/",
        badge: "New",
        badgeColor: "bg-purple-100 text-purple-700",
        desc: "Convert plain text into stylish Unicode fonts — bold, italic, cursive, bubble, strikethrough, and more. Works on Instagram bios, Twitter names, Discord, and WhatsApp.",
      },
    ],
  },
  {
    category: "Platform-Specific Guides",
    items: [
      {
        name: "Blank Name for PUBG & BGMI",
        href: "/invisible-name-pubg/",
        badge: null,
        badgeColor: "",
        desc: "Tested invisible characters for PUBG Mobile and BGMI with success rates per character (U+3164, U+2800, U+00A0) and step-by-step instructions for Android, iOS, and emulator.",
      },
      {
        name: "Invisible Name Discord",
        href: "/invisible-name-discord/",
        badge: null,
        badgeColor: "",
        desc: "Get a blank Discord display name in 30 seconds. Works on Desktop, Android, iOS, and Discord Web. Includes blank message guide and troubleshooting.",
      },
      {
        name: "Blank WhatsApp Message",
        href: "/blank-whatsapp-message/",
        badge: null,
        badgeColor: "",
        desc: "Send blank messages in WhatsApp chats, groups, status, and About section. Compatibility table for iOS, Android, and WhatsApp Web. Updated 2026.",
      },
      {
        name: "Invisible Name TikTok",
        href: "/invisible-name-tiktok/",
        badge: null,
        badgeColor: "",
        desc: "Create a blank TikTok display name using invisible Unicode characters. Step-by-step guide for 2026 with troubleshooting for common issues.",
      },
    ],
  },
];

const PLATFORMS = [
  { name: "WhatsApp", icon: <FaWhatsapp className="text-green-500  text-2xl" />, note: "Blank messages, status & About" },
  { name: "Discord", icon: <FaDiscord className="text-indigo-500 text-2xl" />, note: "Invisible names, blank bios" },
  { name: "Instagram", icon: <FaInstagram className="text-pink-500   text-2xl" />, note: "Bio spacing, highlight names" },
  { name: "Twitter / X", icon: <FaTwitter className="text-sky-500    text-2xl" />, note: "Blank tweets, display names" },
  { name: "TikTok", icon: <FaTiktok className="text-black       text-2xl" />, note: "Bio formatting, blank names" },
  { name: "Telegram", icon: <FaTelegram className="text-blue-400   text-2xl" />, note: "Invisible messages, usernames" },
  { name: "Facebook", icon: <FaFacebook className="text-blue-600   text-2xl" />, note: "Blank comments, post spacing" },
  { name: "YouTube", icon: <FaYoutube className="text-red-600    text-2xl" />, note: "Comments, title spacing" },
  { name: "Reddit", icon: <FaReddit className="text-orange-600 text-2xl" />, note: "Post formatting, blank lines" },
  { name: "LinkedIn", icon: <FaLinkedin className="text-blue-700   text-2xl" />, note: "Bio spacing, headline format" },
  { name: "Snapchat", icon: <FaSnapchat className="text-yellow-400 text-2xl" />, note: "Username tricks, blank names" },
];

const STATS = [
  { value: "22+", label: "Free Tools", sub: "No paywall, no signup" },
  { value: "11", label: "Platforms Tested", sub: "Major apps verified" },
  { value: "2026", label: "Kept Up to Date", sub: "Re-tested after updates" },
  { value: "100%", label: "Browser-Based", sub: "No data ever uploaded" },
];

const DIFFERENTIATORS = [
  {
    icon: <FaSearch className="text-blue-500   text-xl mt-0.5 shrink-0" />,
    title: "Detector + Inspector — Not Just a Copy Button",
    desc: "Most tools give you one character and no explanation. We give you a full detector that finds hidden characters in any text, shows their Unicode names and code points, and lets you remove or replace them in one click.",
  },
  {
    icon: <FaCheckCircle className="text-green-500 text-xl mt-0.5 shrink-0" />,
    title: "Platform-Verified, Not Guessed",
    desc: "Every character and every guide is tested manually on the actual platform before publishing. We track which characters work, at what success rates, on which device types — so our guides reflect real behavior, not assumptions.",
  },
  {
    icon: <FaMagic className="text-purple-500  text-xl mt-0.5 shrink-0" />,
    title: "Fancy Text + Invisible Text in One Place",
    desc: "We combine invisible character tools with fancy Unicode text generation. Style, format, and clean your text from a single site without jumping between multiple tools.",
  },
  {
    icon: <FaLock className="text-blue-500   text-xl mt-0.5 shrink-0" />,
    title: "Zero Data Collection by Design",
    desc: "All processing happens in your browser. Text you paste is never transmitted to our servers, never logged, and never stored. This is not a policy promise — it is a technical fact built into how the tools work.",
  },
  {
    icon: <FaCode className="text-gray-600   text-xl mt-0.5 shrink-0" />,
    title: "Full Unicode Documentation",
    desc: "Every character includes its official Unicode code point, Unicode name, category, and practical use case. When a character stops working after a platform update, we explain why and provide tested alternatives.",
  },
  {
    icon: <FaRocket className="text-orange-500 text-xl mt-0.5 shrink-0" />,
    title: "Continuously Updated for 2026",
    desc: "Platforms change their Unicode filters regularly. We re-verify tools after major updates to WhatsApp, Discord, PUBG, TikTok, and other platforms and update our documentation to match current reality.",
  },
];

const WHO_USES = [
  {
    icon: <FaGamepad className="text-blue-500  text-xl shrink-0" />,
    title: "Gamers",
    desc: "Players use invisible Unicode characters to create blank display names in PUBG Mobile, BGMI, Free Fire, Fortnite, Roblox, Steam, and Discord. A blank name in the lobby and kill feed creates a unique, mysterious presence that stands out.",
  },
  {
    icon: <FaInstagram className="text-pink-500 text-xl shrink-0" />,
    title: "Content Creators & Social Media Managers",
    desc: "Creators use invisible characters for cleaner Instagram bios, blank highlight names, TikTok bio formatting, and YouTube comment tricks. Fancy Unicode text is used for unique display names on Twitter/X and Instagram.",
  },
  {
    icon: <FaCode className="text-gray-600  text-xl shrink-0" />,
    title: "Developers & QA Engineers",
    desc: "Zero-width characters inside strings cause invisible bugs — string comparisons fail, API payloads look malformed, and search indexes behave unexpectedly. Our detector and cleaner tools help developers find and fix these issues fast.",
  },
  {
    icon: <FaWhatsapp className="text-green-500 text-xl shrink-0" />,
    title: "Messaging Users",
    desc: "People use invisible characters to send blank WhatsApp messages, empty Telegram bubbles, and silent Discord messages — for fun, for pranks, or just to send a read acknowledgment without visible words.",
  },
  {
    icon: <FaSearch className="text-blue-500  text-xl shrink-0" />,
    title: "Writers & Translators",
    desc: "AI-generated and copied text often contains hidden Unicode marks that cause formatting issues in CMS editors, spreadsheets, and publishing tools. Our cleaner removes these invisible characters before content goes live.",
  },
  {
    icon: <FaStar className="text-yellow-500 text-xl shrink-0" />,
    title: "Unicode & Typography Enthusiasts",
    desc: "Students, researchers, and typography professionals use our tools to explore how Unicode whitespace characters work — from zero-width joiners in emoji sequences to Hangul fillers in Korean typography.",
  },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



      <div className="xl:px-[69px] mx-auto px-4 flex flex-col lg:flex-row gap-8 pb-12">
        <div className="flex-1 min-w-0 text-black">

          {/* ── BREADCRUMB ── */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mt-4 mb-2">
            <ol className="flex items-center gap-1">
              <li><Link href="/" className="hover:text-blue-500">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-600 font-medium">About Us</li>
            </ol>
          </nav>

          {/* ── H1 ── */}
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4 mt-2">
            About InvisibleMsg.com
          </h1>
          <p className="text-lg leading-relaxed mb-6 text-gray-800">
            InvisibleMsg.com is a free, browser-based toolkit for invisible Unicode
            characters, blank text, fancy text generation, and hidden character
            detection. We help gamers, developers, content creators, and everyday
            users work with Unicode text accurately and privately — no signup
            required, no text ever uploaded to any server. Founded in 2025,
            InvisibleMsg continues to build reliable Unicode tools for users
            worldwide.
          </p>

          {/* ── STATS BAR ── */}
          <section
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 bg-blue-50 rounded-lg p-6"
            aria-label="Key facts about InvisibleMsg"
          >
            {STATS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center gap-1">
                <span className="text-2xl font-black text-blue-600">{item.value}</span>
                <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                <span className="text-xs text-gray-500">{item.sub}</span>
              </div>
            ))}
          </section>

          {/* ══════════════════════════════════════════════════════
              AUTHOR / FOUNDER SECTION — E-E-A-T (Experience)
          ══════════════════════════════════════════════════════ */}
          <section className="mb-12 bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-xl p-6" aria-labelledby="author-section">
            <h2 id="author-section" className="text-2xl font-bold text-blue-600 mb-4">
              Behind InvisibleMsg
            </h2>
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                <FaUser className="text-white text-2xl" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-base mb-0.5">
                  Subhan Akhtar
                </p>
                <p className="text-xs text-blue-600 font-semibold mb-3">
                  Founder of InvisibleMsg
                </p>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  InvisibleMsg.com started as a personal reference tool — the founder
                  kept running into the same problem: invisible character tools were
                  unreliable, gave no explanation of what you copied, and failed to
                  work on the platforms where they were needed most. After
                  experiencing characters immediately rejected by PUBG, Discord, or
                  Instagram — with no explanation of why — the goal became building
                  something that actually worked.
                </p>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  That personal tool grew into a complete public toolkit: covering
                  invisible characters, detection, cleaning, platform-specific guides,
                  and fancy text generation — all browser-based, free, and no sign-up
                  required.
                </p>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Every guide published on InvisibleMsg.com is based on direct
                  testing, documented research, and continuous platform
                  verification to ensure accurate and up-to-date information.
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-4">
                  <a
                    href="mailto:info@invisiblemsg.com"
                    className="inline-flex items-center gap-2 text-xs text-blue-600 hover:underline"
                  >
                    <FaEnvelope /> info@invisiblemsg.com
                  </a>
                  <a
                    href="https://www.linkedin.com/in/subhan-akhtar-109246329/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-blue-700 hover:underline"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/SubhanAkhtar755"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-gray-800 hover:underline"
                  >
                    <FaGithub /> GitHub
                  </a>
                  <a
                    href="https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-pink-500 hover:underline"
                  >
                    <FaInstagram /> @msginvisible
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ── WHO WE ARE + MISSION ── */}
          <section className="mb-12" aria-labelledby="who-we-are">
            <h2 id="who-we-are" className="text-2xl font-bold text-blue-600 mb-4">
              Who We Are
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              InvisibleMsg.com launched in 2025 with a single goal: give users a
              reliable, transparent invisible character tool that actually explains
              what it does. Most existing tools at the time offered one copy button
              and no documentation — no character names, no platform compatibility
              data, and no way to verify whether what you copied would actually
              work where you needed it.
            </p>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              We spent time researching the Unicode standard, testing character
              compatibility across major platforms, and documenting exactly which
              characters work where, at what success rates, and on which devices.
              What started as an internal reference became a public tool — and has
              since grown into a complete toolkit covering invisible characters,
              detection, cleaning, and fancy text generation.
            </p>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              Every guide on this site is based on direct testing, not copied
              assumptions. When a platform update changes how it handles a Unicode
              character, we update the guide to reflect what actually happens —
              not just the date at the top of the page.
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-5">
              <p className="text-blue-800 font-semibold text-sm mb-1">Our Mission</p>
              <p className="text-blue-700 text-sm leading-relaxed">
                Give every user access to accurate, well-documented invisible Unicode
                tools — with honest compatibility information, working characters, and
                clear explanations — completely free, with no account required and no
                data collected.
              </p>
            </div>
          </section>

          {/* ── ALL TOOLS ── */}
          <section className="mb-12" aria-labelledby="our-tools">
            <h2 id="our-tools" className="text-2xl font-bold text-blue-600 mb-2">
              Our Tools
            </h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              All tools run entirely in your browser. No account needed. No data stored
              or transmitted. Each tool is tested regularly and updated when platform
              behavior changes.
            </p>
            {ALL_TOOLS.map((group) => (
              <div key={group.category} className="mb-8">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 border-b pb-2">
                  {group.category}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {group.items.map((tool) => (
                    <Link
                      key={tool.name}
                      href={tool.href}
                      className="group border border-blue-100 rounded-lg p-4 bg-white shadow-sm hover:border-blue-400 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors text-sm">
                          {tool.name}
                        </span>
                        {tool.badge && (
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${tool.badgeColor}`}>
                            {tool.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">{tool.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* ── WHAT MAKES US DIFFERENT ── */}
          <section className="mb-12" aria-labelledby="differentiators">
            <h2 id="differentiators" className="text-2xl font-bold text-blue-600 mb-6">
              What Makes InvisibleMsg Different
            </h2>
            <div className="space-y-4">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border border-gray-100 rounded-lg p-5 bg-white shadow-sm"
                >
                  {item.icon}
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── WHO USES OUR TOOLS ── */}
          <section className="mb-12" aria-labelledby="who-uses">
            <h2 id="who-uses" className="text-2xl font-bold text-blue-600 mb-6">
              Who Uses Our Tools
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {WHO_USES.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 border border-gray-100 rounded-lg p-5 bg-white shadow-sm"
                >
                  {item.icon}
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── PLATFORM COMPATIBILITY ── */}
          <section className="mb-12" aria-labelledby="platform-support">
            <h2 id="platform-support" className="text-2xl font-bold text-blue-600 mb-2">
              Platform Compatibility
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed text-sm">
              Invisible characters and fancy Unicode text do not behave identically
              across every app. We test our tools on every major platform and document
              what works, what gets filtered, and what the best fallback option is in
              each case.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
              {PLATFORMS.map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col items-center text-center gap-2 border border-gray-100 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
                >
                  {p.icon}
                  <span className="font-semibold text-gray-800 text-sm">{p.name}</span>
                  <span className="text-xs text-gray-500">{p.note}</span>
                  <span className="text-xs font-semibold text-green-600">✓ Tested 2026</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400">
              Platform behavior changes with app updates. We re-verify compatibility
              after major updates and revise our guides to reflect current behavior.
            </p>
          </section>

          {/* ── METHODOLOGY ── */}
          <section className="mb-12" aria-labelledby="methodology">
            <h2 id="methodology" className="text-2xl font-bold text-blue-600 mb-4">
              Our Testing Methodology
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              Before any character or guide is published on InvisibleMsg.com, it goes
              through the following verification process:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {[
                {
                  step: "1",
                  title: "Unicode Standard Check",
                  desc: "We verify the character against the official Unicode consortium database to confirm its code point, category, and intended use.",
                },
                {
                  step: "2",
                  title: "Cross-Browser Testing",
                  desc: "The character is tested in Chrome, Firefox, Safari, and Edge on both desktop and mobile to check for rendering differences.",
                },
                {
                  step: "3",
                  title: "Platform Validation",
                  desc: "We test submission in the actual app — pasting into Discord, WhatsApp, PUBG, Instagram — and record whether it is accepted, stripped, or rejected.",
                },
                {
                  step: "4",
                  title: "Device-Specific Testing",
                  desc: "We test on Android and iOS separately because the same character can behave differently depending on the operating system and keyboard.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex gap-3 border border-[#4ADE80] rounded-lg p-4 bg-white shadow-sm"
                >
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              We do not publish generic compatibility claims. Every success rate mentioned
              in our guides is based on actual testing results. When a platform update
              changes behavior, we update the guide — not just the date at the top of
              the page.
            </p>
          </section>

          {/* ── HOW UNICODE INVISIBLE CHARS WORK ── */}
          <section className="mb-12" aria-labelledby="how-unicode-works">
            <h2 id="how-unicode-works" className="text-2xl font-bold text-blue-600 mb-4">
              How Invisible Unicode Characters Work
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              Unicode is the global standard that defines every character used in digital
              communication — from standard Latin letters and numbers to emoji, CJK
              ideographs, and a wide range of formatting characters. Within the Unicode
              standard, there are characters that were designed to have no visible shape
              or width — originally created for purposes like preventing line breaks,
              controlling text direction, or acting as placeholders in scripts like
              Korean.
            </p>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              These same characters, when pasted into a platform field, are recognized
              by the system as valid text — they have a real code point and a real
              length. But because they have no visible pixels, the field appears blank
              to any viewer. This is not a hack or an exploit — it is the natural
              behavior of Unicode characters that happen to be visually empty.
            </p>
            <div className="bg-gray-900 rounded-lg p-5 mb-4">
              <p className="text-green-400 text-xs font-mono mb-2">
                // Why invisible characters work in required fields:
              </p>
              <p className="text-white text-xs font-mono mb-1">
                Regular spacebar &nbsp;→ "   " → trimmed → field empty → REJECTED
              </p>
              <p className="text-white text-xs font-mono mb-1">
                Empty field &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ ""  → 0 chars → REJECTED
              </p>
              <p className="text-green-400 text-xs font-mono">
                U+3164 Hangul Filler → "ㅤ" → 1 char → ACCEPTED ✓ → renders: [blank]
              </p>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              The most reliable invisible character in 2026 is the{" "}
              <strong>Hangul Filler (U+3164)</strong> — originally a Korean typography
              placeholder that renders with no visible pixels across virtually all modern
              fonts and devices. Our tools also provide alternatives like Braille Pattern
              Blank (U+2800) and No-Break Space (U+00A0) for platforms that filter the
              primary character.
            </p>
          </section>

          {/* ── RESPONSIBLE USE ── */}
          <section className="mb-12" aria-labelledby="responsible-use">
            <h2 id="responsible-use" className="text-2xl font-bold text-blue-600 mb-4">
              Responsible Use
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              Invisible Unicode characters have many legitimate uses — styling usernames,
              formatting bios, sending blank messages for fun, cleaning AI-generated text,
              and testing form validation. They must never be used to deceive, impersonate,
              or hide harmful content from moderation systems.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-5">
                <h3 className="font-bold text-green-800 text-sm mb-3">✓ Acceptable Uses</h3>
                <ul className="space-y-1 text-xs text-green-700">
                  <li>› Blank or styled gaming usernames</li>
                  <li>› Instagram bio and highlight name formatting</li>
                  <li>› Sending blank WhatsApp or Discord messages for fun</li>
                  <li>› Cleaning invisible characters from copied text</li>
                  <li>› Testing form validation in development</li>
                  <li>› Creative text formatting and social media styling</li>
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-lg p-5">
                <h3 className="font-bold text-red-800 text-sm mb-3">✗ Not Acceptable</h3>
                <ul className="space-y-1 text-xs text-red-700">
                  <li>› Impersonating other users or public figures</li>
                  <li>› Hiding harmful links or abusive language</li>
                  <li>› Bypassing spam filters or content moderation</li>
                  <li>› Creating misleading profile names</li>
                  <li>› Any use that violates platform terms of service</li>
                  <li>› Using invisible text to deceive or manipulate others</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ── PRIVACY ── */}
          <section className="mb-12" aria-labelledby="privacy-performance">
            <h2 id="privacy-performance" className="text-2xl font-bold text-blue-600 mb-4">
              Privacy &amp; How We Handle Your Data
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4 text-sm">
              Every tool on InvisibleMsg.com — the invisible character generator,
              detector, cleaner, and fancy text converter — runs entirely inside your
              browser. Text you paste is processed locally on your device and is never
              transmitted to our servers. We cannot see it, log it, or access it because
              it never reaches us.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "No text uploaded",
                  desc: "Characters are generated and text is processed in your browser only. We have no server-side access to anything you type or paste.",
                },
                {
                  title: "No account required",
                  desc: "All tools are freely accessible without providing any personal information. No email, no name, no registration of any kind.",
                },
                {
                  title: "No hidden data sharing",
                  desc: "We never sell or share your personal information. Ad partners (like Google AdSense) may use standard cookies to display relevant ads — see our Privacy Policy for the complete breakdown.",
                },
                {
                  title: "HTTPS secured",
                  desc: "All connections to InvisibleMsg.com are secured via HTTPS. Your connection to the site is encrypted end-to-end.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-3 border border-gray-100 rounded-lg p-4 bg-white shadow-sm"
                >
                  <FaCheckCircle className="text-green-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm mb-0.5">{item.title}</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              For full details, see our{" "}
              <Link href="/privacy/" className="text-blue-600 underline hover:text-blue-500">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms/" className="text-blue-600 underline hover:text-blue-500">
                Terms of Service
              </Link>.
            </p>
          </section>

          {/* ── CONTACT ── */}
          <section
            className="bg-gray-50 border border-gray-100 rounded-lg p-6"
            aria-labelledby="contact"
          >
            <h2 id="contact" className="text-xl font-bold text-blue-600 mb-3">
              Contact Us
            </h2>
            <p className="mb-5 text-gray-700 text-sm leading-relaxed">
              Found a character that stopped working after a platform update? Have a
              suggestion for a new tool or a platform we should add? Noticed incorrect
              compatibility information? The InvisibleMsg team reviews all feedback,
              bug reports, and feature requests. Technical reports may be reviewed
              directly by the founder when additional investigation is required.
            </p>
            <div className="flex flex-col gap-3 mb-5">
              <a
                href="mailto:info@invisiblemsg.com"
                className="flex items-center gap-3 hover:text-blue-600 transition text-gray-700 text-sm"
              >
                <FaEnvelope className="text-blue-600 shrink-0" />
                info@invisiblemsg.com — general support, bug reports, suggestions
              </a>
              <a
                href="https://www.facebook.com/share/1NJsZnaoS8/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-blue-600 transition text-gray-700 text-sm"
              >
                <FaFacebook className="text-blue-600 shrink-0" />
                Facebook Page — follow for updates and platform compatibility news
              </a>
              <a
                href="https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-pink-600 transition text-gray-700 text-sm"
              >
                <FaInstagram className="text-pink-500 shrink-0" />
                @msginvisible on Instagram
              </a>
            </div>
            <p className="text-xs text-gray-500">
              For technical issues, please include which tool you were using, your
              browser, device type, and a description of what happened. This helps
              us reproduce and fix the issue faster.
            </p>
          </section>

        </div>
      </div>

      <InvisibleFooter />
    </main>
  );
}