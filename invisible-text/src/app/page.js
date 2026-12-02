import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

import script from "next/script";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Invisible Text Copy Paste – Free Blank Character Generator",
  description:
    "Copy invisible text and blank Unicode characters free. Works on Instagram, Discord, WhatsApp, PUBG & TikTok. Tested 2026, no sign-up needed.",
  keywords: [
    "invisible text",
    "blank character",
    "invisible character",
    "blank text generator",
    "zero width space",
    "blank space copy paste",
    "empty character",
    "invisible text generator",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com",
    languages: {
      "en-US": "https://invisiblemsg.com/",
      "pt-BR": "https://invisiblemsg.com/br/caractere-invisivel/",
    },
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "InvisibleMsg",
    url: "https://invisiblemsg.com",
    logo: "https://invisiblemsg.com/Logo.webp",
    description:
      "InvisibleMsg.com provides browser-based tools to copy, generate, inspect, detect, and clean blank and invisible Unicode characters, along with fancy text generation and Unicode text utilities.",
    email: "info@invisiblemsg.com",
    sameAs: [
      "https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo",
    ],
    foundingDate: "2025",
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
    "@type": "WebSite",
    name: "InvisibleMsg",
    url: "https://invisiblemsg.com",
    description:
      "Free browser-based tools for invisible Unicode characters, blank text, fancy text generation, and Unicode character detection.",
    inLanguage: "en-US",
  },

  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com",
    description:
      "Copy invisible text and blank Unicode characters free. Works on Instagram, Discord, WhatsApp, PUBG & TikTok. Tested 2026, no sign-up needed.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Zero-width space generator",
      "Invisible Text creator",
      "Blank message sender",
      "Supports PUBG, Instagram, TikTok, Discord",
      "Copy with one click",
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Copy and Paste Invisible Characters",
    description:
      "Simple steps to copy and use invisible Unicode characters anywhere.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Pick a character",
        text: "Choose a blank Unicode character like ZWSP, NBSP, or Hangul Filler.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Copy",
        text: "Click the copy button to copy the invisible character.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Paste",
        text: "Paste it into usernames, bios, or messages.",
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I create a fully blank username?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Copy a zero-width Unicode character such as U+200B (Zero-Width Space) or U+3164 (Hangul Filler) from the generator above, then paste it into the username field. The platform sees a valid character but displays nothing visible.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my blank name disappear after saving?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some platforms strip zero-width characters during server-side validation. Switching to NBSP (U+00A0) or Braille Blank (U+2800), which are less likely to be filtered, usually helps. Re-testing after a platform update is always worthwhile.",
        },
      },
      {
        "@type": "Question",
        name: "Which invisible character is safest for Instagram in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ZWSP (U+200B) and NBSP (U+00A0) are the most reliable choices for Instagram bios and highlight names in 2023. NBSP tends to survive platform updates better.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use invisible characters on iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Any character from the generator can be copied and pasted into iMessage or any other app. This is different from Apple's built-in Invisible Ink blur effect, which animates normal text rather than using blank Unicode characters.",
        },
      },
      {
        "@type": "Question",
        name: "Is using invisible text against platform rules?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Generally no, for styling purposes. Unicode characters are standard text and most platforms allow them. Using them to hide misleading content or bypass content filters can violate community guidelines.",
        },
      },
      {
        "@type": "Question",
        name: "How do I check if an invisible character copied correctly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pasting it into the preview box in the generator shows whether it copied correctly, as the preview will show blank space between the markers. The invisible character detector can also be used to inspect any text.",
        },
      },
      {
        "@type": "Question",
        name: "Does invisible text work on PUBG Mobile and BGMI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Hangul Filler (U+3164) is the most reliable character for blank PUBG Mobile and BGMI usernames in 2026, as it is rarely filtered by the in-game name validator.",
        },
      },
      {
        "@type": "Question",
        name: "How do I send a blank WhatsApp message?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "WhatsApp blocks plain spacebar input as a message. A Unicode blank character such as NBSP (U+00A0) can be copied from the generator and pasted into the message box before sending.",
        },
      },
      {
        "@type": "Question",
        name: "How do I get an invisible name on TikTok?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Zero-Width Space (U+200B) can be copied and pasted into the TikTok username or display name field. TikTok's validator accepts it as a real character, so the name field saves successfully while appearing blank.",
        },
      },
      {
        "@type": "Question",
        name: "Why does my invisible text show as a box or question mark?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "This happens when the device font cannot render that specific Unicode character. Trying a different blank character from the list usually helps, since Hangul Filler and NBSP have the widest font support across devices.",
        },
      },
      {
        "@type": "Question",
        name: "How do I remove invisible characters from a string?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pasting the text into a plain text editor and watching for unexpected cursor movement can reveal hidden characters, or a dedicated invisible character detector tool can be used to identify and strip hidden Unicode characters from any text.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between Zero-Width Space and a regular blank space?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A regular space (U+0020) is visible and is usually stripped by platform validators when used alone. Zero-Width Space (U+200B) has no visible width but counts as a real character, so it passes validation while remaining invisible.",
        },
      },
      {
        "@type": "Question",
        name: "Can invisible characters affect accessibility or screen readers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Overuse of invisible characters can cause screen readers to read out unexpected pauses or skip content. They should be used sparingly in public-facing text, and avoided entirely in content meant to be read by assistive technology.",
        },
      },
      {
        "@type": "Question",
        name: "Is this invisible text generator free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the tool is completely free with no sign-up required. All characters can be copied and used for unlimited purposes.",
        },
      },
      {
        "@type": "Question",
        name: "Can invisible characters be used for malicious purposes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Invisible characters can be misused to disguise text or bypass spam filters, which is why security researchers study them to detect homograph attacks. Responsible use is limited to formatting, usernames, and creative styling.",
        },
      },
      {
        "@type": "Question",
        name: "Which invisible character works best for Discord in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Braille Pattern Blank (U+2800) is the most reliable choice for Discord usernames and blank messages, as Discord's validator treats it as a standard printable character.",
        },
      },
      {
        "@type": "Question",
        name: "Can I generate multiple invisible characters at once?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The custom-length string builder in the generator allows a quantity between 1 and 100 to be set, with the full string copied in one click for use in captions or longer blank gaps.",
        },
      },
      {
        "@type": "Question",
        name: "What is Hangul Filler and why is it so popular for gaming?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hangul Filler (U+3164) is a Unicode character originally designed as a placeholder in the Korean Hangul writing system. It renders as a full-width blank on most fonts and passes game validators because it is classified as a letter, not whitespace. This makes it the top choice for blank usernames in PUBG, Free Fire, BGMI, and Fortnite.",
        },
      },
      {
        "@type": "Question",
        name: "How do I make a blank Instagram story highlight name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open Instagram, go to your profile, tap and hold a highlight, select Edit Highlight, then tap on the name field and delete the existing name. Copy NBSP (U+00A0) or ZWSP (U+200B) from the generator above and paste it into the name field. Tap Done. The highlight will appear with no visible name.",
        },
      },
      {
        "@type": "Question",
        name: "Why do platforms like Instagram strip regular spaces?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most platforms apply server-side whitespace trimming to prevent empty submissions and reduce database noise. Standard spaces (U+0020) are the first to be removed. Unicode blank characters like NBSP, ZWSP, and Hangul Filler are classified differently in the Unicode standard and often bypass this trimming logic.",
        },
      },
      {
        "@type": "Question",
        name: "Can I use invisible text in Free Fire guild names?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Free Fire guild names accept Hangul Filler (U+3164) and Braille Blank (U+2800). Paste the character into the guild name field just like a regular username. The guild will appear with a blank or minimal name in the game interface.",
        },
      },
      {
        "@type": "Question",
        name: "Does invisible text work in Roblox display names?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Roblox allows Hangul Filler (U+3164) in display names as of 2026. Note that Roblox usernames have stricter validation than display names. Always test in your account settings before applying it publicly.",
        },
      },
      {
        "@type": "Question",
        name: "What is a homograph attack and how do invisible characters relate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A homograph attack uses visually similar or invisible Unicode characters to make a malicious URL or username look identical to a trusted one. For example, inserting a zero-width space into a domain name can make 'google.com' and 'goo\u200Bgle.com' look identical but resolve to different addresses. Security systems scan for these characters to prevent impersonation.",
        },
      },
      {
        "@type": "Question",
        name: "How do I add invisible padding to a TikTok bio?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open TikTok, go to Edit Profile, tap the Bio field, and paste ZWSP or NBSP characters between lines to create visual separation. Using 2-3 invisible characters between lines of text creates clean blank gaps without visible symbols.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Braille Pattern Blank character?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Braille Pattern Blank (U+2800) is the Unicode character for an empty Braille cell — a Braille pattern with no raised dots. On most digital fonts it renders as a white square of standard character width. It is widely used for Discord usernames and blank messages because Discord treats it as a printable character rather than whitespace.",
        },
      },
      {
        "@type": "Question",
        name: "Can invisible characters be detected by spam filters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Modern spam and content moderation systems flag patterns of zero-width characters, especially in large quantities. Using one or two invisible characters for styling is generally safe. Filling entire messages or bios with dozens of invisible characters may trigger automated filters on platforms like YouTube, LinkedIn, and Gmail.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between invisible text and white text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "White text is normal visible text colored to match a white background — it is still selectable and searchable but visually hidden in one specific context. Invisible Unicode characters are actual blank code points with no glyph at all — they are invisible on any background color and in any context, including search results and copy-paste.",
        },
      },
      {
        "@type": "Question",
        name: "How do I use invisible characters in an email signature?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In Gmail or Outlook, open the signature editor, position your cursor where you want extra spacing, and paste NBSP (U+00A0) or EM Space (U+2003) characters. These characters survive HTML email rendering better than extra line breaks, which some email clients collapse.",
        },
      },
      {
        "@type": "Question",
        name: "Does the invisible character generator work on Android and iOS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The generator is fully browser-based and works on Android Chrome, iOS Safari, and all modern mobile browsers. Tap the Copy button and the character is placed in your device clipboard, ready to paste into any app.",
        },
      },
      {
        "@type": "Question",
        name: "What are zero-width joiners and non-joiners used for originally?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Zero-Width Joiner (U+200D) and Zero-Width Non-Joiner (U+200C) were created for complex scripts like Arabic, Devanagari, and Persian, where the same letter can have different shapes depending on whether it connects to adjacent letters. ZWJ forces connection; ZWNJ forces separation. In modern use, ZWJ also combines emoji — the family emoji sequences use multiple ZWJ characters to join individual emoji into a single combined image.",
        },
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://invisiblemsg.com/",
      },
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



    
      <section className="text-black">

        {/* ═══════════════════════════════════════════════════════
            HERO
        ═══════════════════════════════════════════════════════ */}
        <section className="xl:px-[69px] mx-auto px-4 pt-6 pb-4 text-center">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            Invisible Text Copy &amp; Paste –{" "}
            <span className="text-blue-600">Blank Space Unicode Characters</span>
          </h1>
          <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] ">
            A free tool for copying blank Unicode characters — zero-width spaces,
            non-breaking spaces, and other invisible symbols — tested in 2026 to work in
            usernames, bios, captions, and messages across Instagram, Discord, WhatsApp,
            PUBG, TikTok, and more.
          </p>
          <p className="mt-3 text-sm md:text-base leading-relaxed xl:px-[69px] ">
            Normal keyboards cannot type these characters. Use the generator below to
            build the exact invisible string you need, preview it in real time, then copy
            and paste it anywhere.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════
            QUICK-COPY BUTTONS
        ═══════════════════════════════════════════════════════ */}
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight text-center px-4 mt-2">
          <span className="text-blue-600">Quick Copy</span> — One-Click Blank Characters
        </h2>
        <p className="text-center text-sm text-gray-600 mt-1 mb-2 px-4">
          Tap any button to copy instantly. Zero-width characters remain invisible after pasting.
        </p>

        <CopyPasteBlank />

        {/* ═══════════════════════════════════════════════════════
            TOOL + SIDEBAR
        ═══════════════════════════════════════════════════════ */}
        <section className="xl:px-[69px] mx-auto px-2 pb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
                <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]">
                  <h2 className="text-white text-base md:text-lg font-semibold">
                    Blank / Invisible Text Generator
                  </h2>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open in full screen"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold"
                  >
                    [&nbsp;]
                  </a>
                </header>
                <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                  <strong>Note:</strong> Preview markers are not copied.
                  Zero-width characters remain invisible after pasting.
                </p>
                <div className="p-1">
                  <InvisibleGenerator />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[280px] shrink-0">
              <RightSidebar />
            </div>
          </div>
        </section>



        {/* ═══════════════════════════════════════════════════════
            WHAT IS INVISIBLE TEXT
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              What Is <span className="text-blue-600">Invisible Text?</span>
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed">
              <p>
                Invisible text consists of Unicode characters that have no visible glyph
                — they take up space (or no space at all) in a text string, but the human
                eye cannot see them on screen. When you type or paste one of these
                characters, the cursor moves, the character count increases, but nothing
                appears.
              </p>
              <p>
                They are real, standardized characters in the Unicode specification. The
                most commonly used ones are{" "}
                <strong>Zero-Width Space (U+200B)</strong>,{" "}
                <strong>Zero-Width Joiner (U+200D)</strong>,{" "}
                <strong>Zero-Width Non-Joiner (U+200C)</strong>, and{" "}
                <strong>Non-Breaking Space (U+00A0)</strong>.
              </p>
              <p>
                Because platforms like Instagram, Discord, and PUBG do not allow
                empty fields, these characters let you submit a field that looks blank
                while still containing a valid character. The platform accepts the input;
                the viewer sees nothing.
              </p>
              <p>
                This is completely separate from Apple's{" "}
                <a href="/invisible-ink-for-iphone/" className="text-blue-600 underline hover:text-blue-500">
                  Invisible Ink iMessage effect
                </a>
                , which is a visual blur animation applied to normal text — not Unicode
                characters.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            WHY INVISIBLE CHARACTERS MATTER — STAT CALLOUTS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-blue-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Why <span className="text-blue-600">Invisible Characters</span> Matter
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8 max-w-3xl">
              Invisible Unicode characters are used by millions of people daily — not just
              for fun, but for genuine formatting control that standard keyboards and
              editors simply cannot provide. Here is why they matter across different
              contexts.
            </p>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  number: "150M+",
                  label: "Active PUBG Mobile players worldwide who can use blank names",
                  color: "bg-blue-600",
                },
                {
                  number: "2B+",
                  label: "WhatsApp users who face the blank message limitation daily",
                  color: "bg-green-500",
                },
                {
                  number: "13",
                  label: "Unicode character types available in our generator — more than any other free tool",
                  color: "bg-purple-600",
                },
              ].map((stat) => (
                <div
                  key={stat.number}
                  className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center"
                >
                  <div className={`text-3xl font-bold text-white ${stat.color} rounded-lg py-3 mb-3`}>
                    {stat.number}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  For gamers
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A blank username in PUBG or Free Fire makes you appear nameless in the
                  kill feed and lobby — creating a mysterious presence that opponents
                  cannot easily track or identify. It is a legal, widely-used technique
                  that does not violate any game's terms of service.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  For content creators
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Instagram, TikTok, and YouTube compress or remove extra line breaks in
                  bios and descriptions. Invisible characters let creators maintain
                  intentional spacing and blank lines, giving their profiles a cleaner,
                  more professional layout without extra symbols.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  For developers
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Testing form validation with invisible characters reveals whether your
                  application properly rejects visually-empty-but-technically-valid input.
                  This is a standard part of security hardening for user registration and
                  content submission systems.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  For typography and design
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  EM Space, EN Space, Thin Space, and Hair Space give designers precise
                  typographic control in environments where CSS spacing is unavailable —
                  such as social media post captions, email subject lines, and plain-text
                  documents.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            WHICH CHARACTER SHOULD I USE?
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Which Character Should I Use?
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
              Not every invisible character works on every platform. Some are stripped
              during validation; others render as a visible box on certain fonts. Here is
              a practical guide — tested in 2026 — based on where you want to use the
              character.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  platform: "Instagram",
                  use: "Bio, highlight names, captions",
                  best: "ZWSP (U+200B) or NBSP (U+00A0)",
                  link: "/blank-space-instagram/",
                  linkLabel: "Instagram guide →",
                },
                {
                  platform: "Discord",
                  use: "Username, nickname, blank messages",
                  best: "Braille Blank (U+2800)",
                  link: "/invisible-name-discord/",
                  linkLabel: "Discord guide →",
                },
                {
                  platform: "PUBG / BGMI",
                  use: "In-game username",
                  best: "Hangul Filler (U+3164)",
                  link: "/invisible-name-pubg/",
                  linkLabel: "PUBG guide →",
                },
                {
                  platform: "Free Fire",
                  use: "In-game username",
                  best: "Hangul Filler (U+3164) or ZWSP",
                  link: "/invisible-name-free-fire/",
                  linkLabel: "Free Fire guide →",
                },
                {
                  platform: "TikTok",
                  use: "Username, bio",
                  best: "ZWSP (U+200B)",
                  link: "/invisible-name-tiktok/",
                  linkLabel: "TikTok guide →",
                },
                {
                  platform: "iMessage / iPhone",
                  use: "Blank message bubble",
                  best: "ZWSP (U+200B) or Hangul Filler",
                  link: "/invisible-ink-for-iphone/",
                  linkLabel: "iPhone guide →",
                },
              ].map((item) => (
                <div
                  key={item.platform}
                  className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm flex flex-col gap-2"
                >
                  <h3 className="text-base font-semibold text-gray-900">{item.platform}</h3>
                  <p className="text-xs text-gray-500">{item.use}</p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Best character:</span>{" "}
                    <code className="bg-gray-100 px-1 rounded text-xs">{item.best}</code>
                  </p>
                  <a
                    href={item.link}
                    className="text-blue-600 underline text-xs hover:text-blue-500 mt-auto"
                  >
                    {item.linkLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PLATFORM COMPATIBILITY TABLE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Platform Compatibility —{" "}
              <span className="text-blue-600">Tested 2026</span>
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
              We retest the most common platforms regularly. "Sometimes" means the
              character may need to be repeated 2–3 times, or that the platform updates
              its filter periodically — re-test if it stops working.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Platform</th>
                    <th className="px-4 py-2 border-b">Works?</th>
                    <th className="px-4 py-2 border-b">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Discord", "✅ Yes", "Use Braille Blank for names and server titles"],
                    ["PUBG Mobile / BGMI", "✅ Yes", "Hangul Filler creates blank usernames"],
                    ["Free Fire", "✅ Yes", "Bypasses default name filters"],
                    ["WhatsApp", "✅ Yes", "NBSP works for blank messages and status"],
                    ["TikTok", "✅ Yes", "Clean bios and captions"],
                    ["Telegram", "✅ Yes", "Empty messages and usernames"],
                    ["Instagram", "⚠️ Sometimes", "Works for bio, comments, highlights — may need character repeated"],
                    ["Facebook", "⚠️ Variable", "Depends on field type"],
                    ["Twitter / X", "✅ Yes", "Profile formatting"],
                    ["YouTube", "⚠️ Limited", "Comments work, channel names often blocked"],
                    ["LinkedIn", "⚠️ Sometimes", "Professional fields may filter"],
                    ["Google Forms", "✅ Yes", "Bypasses required-field validation"],
                  ].map(([platform, works, notes]) => (
                    <tr key={platform} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b font-medium">{platform}</td>
                      <td className="px-4 py-2 border-b">{works}</td>
                      <td className="px-4 py-2 border-b text-gray-600">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FEATURES
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Tool Features —{" "}
              <span className="text-blue-600">What You Can Do</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-10 max-w-3xl">
              The generator above is built around three specific needs: one-click copying,
              zero-width invisible characters, and custom-length string building. Here is
              what each feature does.
            </p>

            <div className="grid md:grid-cols-5 gap-2">
              <div className="md:col-span-3 flex flex-col gap-2">
                <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    One-Click Copy
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    Each character button copies instantly — no manual selection needed.
                    The copy is accurate every time, with no trailing spaces or extra
                    characters attached. This matters because a single wrong character in
                    a username field will cause it to fail validation.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Best for:</strong> Instagram, WhatsApp, Facebook, YouTube
                    channel names.
                  </p>
                </div>

                <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Zero-Width Characters
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    Zero-width characters take up no visible space whatsoever. When pasted
                    into a username or bio, the field looks completely empty — but the
                    platform's validation sees a real character and accepts the input.
                    They are also used to control how scripts join or separate in complex
                    writing systems.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Best for:</strong>{" "}
                    <a href="/invisible-name-pubg/" className="underline hover:text-blue-800">PUBG</a>,{" "}
                    <a href="/invisible-name-free-fire/" className="underline hover:text-blue-800">Free Fire</a>,
                    {" "}Fortnite, Roblox, and social media bios.
                  </p>
                </div>

                <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Typography Testing with Whitespace Characters
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    Not all whitespace is the same width. EM Space (U+2003) is much wider
                    than a regular space. Thin Space (U+2009) is narrower. The generator
                    lets you pick the exact Unicode whitespace character and preview how it
                    renders before pasting it into your design. This is useful for social
                    media banners, product names, and layouts where standard keyboard
                    spacing does not behave as expected.
                  </p>
                  <p className="text-sm leading-relaxed mb-3">
                    Looking for decorative styles instead of spacing? Try our partner{" "}
                    <a
                      href="https://fancytextstyle.com/"
                      target="_blank"
                      rel="noopener"
                      className="text-blue-600 underline hover:text-blue-800"
                    >
                      fancy text generator
                    </a>{" "}
                    to create stylish Unicode fonts for bios and usernames.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Best for:</strong> Banners, product names, and layout
                    adjustments.
                  </p>

                </div>
              </div>

              <div className="bg-white px-3 pt-6 pb-6 rounded shadow-sm border md:col-span-2 border-[#4ADE80]">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Custom-Length String Builder
                </h3>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  Select any character type and enter a length between 1 and 100. The
                  generator builds the exact string and copies it in one click. Use the
                  preview box to confirm how it renders before pasting it anywhere
                  publicly.
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  This is useful when a platform requires a minimum character count in a
                  field — you can fill the requirement with invisible characters without
                  showing any text to the viewer.
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  Common use cases include{" "}
                  <a href="/invisible-name-tiktok/" className="text-blue-600 underline hover:text-blue-800">
                    TikTok invisible names
                  </a>
                  , Twitter spacing tricks, and adding invisible padding in social media
                  bios. The same method also works on{" "}
                  <a href="/invisible-ink-for-iphone/" className="text-blue-600 underline hover:text-blue-800">
                    iPhone iMessage
                  </a>
                  {" "}to send blank-looking bubbles.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded p-4 mt-4 text-sm text-gray-700">
                  <strong>Tip:</strong> Always paste into the preview box first. If you
                  see a small box or dot instead of blank space, that character is not
                  supported by your device font — try a different one.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            HOW TO COPY AND PASTE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How to Copy and Paste{" "}
              <span className="text-blue-600">Invisible Characters</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Three steps — under 10 seconds
                  </h3>
                  <ol className="space-y-3 text-sm md:text-base leading-relaxed">
                    {[
                      "Pick the character type from the generator (ZWSP, NBSP, Braille Blank, etc.).",
                      "Click Copy — the character is now on your clipboard.",
                      "Paste it wherever you need: username field, bio, chat box, design tool.",
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Why you cannot type these on a keyboard
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-gray-700">
                    Standard keyboards only produce visible characters or a regular
                    space (U+0020). Zero-width and special Unicode whitespace characters
                    have no assigned keyboard shortcut on any consumer device. The only
                    reliable method is to copy them from a Unicode tool like this one and
                    paste them directly.
                  </p>
                </div>
              </div>

              <div className="flex justify-center md:justify-end">
                <img
                  src="/invisibleText.webp"
                  alt="Screenshot showing how to copy invisible text using the generator tool"
                  className="w-full max-w-md rounded shadow-md border"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PRACTICAL USE CASES
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Practical Use Cases —{" "}
              <span className="text-blue-600">What People Actually Do With These</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
              Invisible Unicode characters serve real formatting and creative purposes
              across gaming, social media, and design. Here are the most common use cases
              with examples.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  title: "Blank gaming usernames",
                  body: "In PUBG Mobile, BGMI, and Free Fire, a blank username makes your profile appear nameless in the lobby and kill feed. This creates a mysterious look and prevents opponents from easily identifying you. The Hangul Filler (U+3164) is the most reliable character for this across both games.",
                },
                {
                  title: "Instagram blank highlight names",
                  body: "Instagram requires a name when creating a story highlight. Using an invisible character in the name field lets the highlight title appear completely empty, giving profiles a clean, icon-only minimalist look. NBSP and ZWSP both work in most Instagram versions.",
                },
                {
                  title: "Discord blank messages and nicknames",
                  body: "Discord blocks normal spacebar input in message boxes and name fields. Using the Braille Blank character (U+2800) works around this restriction, letting you send blank-looking messages or set a username that displays as empty.",
                },
                {
                  title: "Blank iPhone iMessage bubbles",
                  body: "Copying a zero-width character and pasting it into iMessage lets you send a message bubble that looks completely empty. Unlike the Invisible Ink blur effect, there is nothing to tap and reveal — the bubble just appears blank.",
                },
                {
                  title: "Typography and layout spacing",
                  body: "Web designers and content creators use Em Space, En Space, and Thin Space to control word spacing in headings and banners where the browser's default spacing is too wide or too narrow. These characters are invisible on keyboard but essential for precise typographic control.",
                },
                {
                  title: "TikTok and social bio styling",
                  body: "Invisible characters can add deliberate gaps between lines in a TikTok bio or create the appearance of blank lines between sections. This is a common technique among creators who want a more structured, readable bio without using visible symbols as separators.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm"
                >
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            GAMING — QUICK SUMMARY (trimmed to remove cannibalization
            with /invisible-name-pubg/ and /invisible-name-free-fire/)
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Blank Names in Games —{" "}
              <span className="text-blue-600">Quick Overview</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8">
              Every game validates usernames differently. Pick your game below for the
              full step-by-step guide, exact character to use, and fixes for common
              errors.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: "PUBG Mobile / BGMI",
                  note: "Hangul Filler (U+3164) via the in-game rename screen.",
                  link: "/invisible-name-pubg/",
                },
                {
                  name: "Free Fire",
                  note: "Hangul Filler or Braille Blank — also works for guild names.",
                  link: "/invisible-name-free-fire/",
                },
                {
                  name: "Fortnite",
                  note: "3x Hangul Filler for Epic's minimum-length display name.",
                  link: "/fortnite-invisible-character/",
                },
                {
                  name: "Roblox",
                  note: "Hangul Filler works for display name, not the @username.",
                  link: "/roblox-invisible-name/",
                },
              ].map((item) => (
                <div key={item.name} className="bg-gray-50 border border-gray-200 rounded-lg p-5 flex flex-col">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{item.note}</p>
                  <a href={item.link} className="text-blue-600 underline text-sm hover:text-blue-500">
                    Full guide →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            SOCIAL MEDIA — QUICK SUMMARY (trimmed to remove cannibalization
            with /invisible-name-tiktok/, /blank-space-instagram/,
            /blank-whatsapp-message/, /invisible-name-discord/)
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Social Media &amp; Messaging —{" "}
              <span className="text-blue-600">Quick Overview</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8">
              Each platform behaves differently field by field. Tap through to the
              dedicated guide for exact steps, the best character for that app, and
              troubleshooting if it stops working after an update.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: "TikTok",
                  note: "ZWSP or Hangul Filler for display name, bio spacing, and captions.",
                  link: "/invisible-name-tiktok/",
                },
                {
                  name: "Instagram",
                  note: "NBSP or ZWSP for bio, highlight names, comments, and captions.",
                  link: "/blank-space-instagram/",
                },
                {
                  name: "Discord",
                  note: "Braille Blank works for both display name and blank messages.",
                  link: "/invisible-name-discord/",
                },
                {
                  name: "WhatsApp",
                  note: "NBSP bypasses the empty-message block for chats and status.",
                  link: "/blank-whatsapp-message/",
                },
              ].map((item) => (
                <div key={item.name} className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{item.note}</p>
                  <a href={item.link} className="text-blue-600 underline text-sm hover:text-blue-500">
                    Full guide →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* ═══════════════════════════════════════════════════════
            RELATED TOOL — FANCY TEXT GENERATOR
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <div className="bg-blue-50 border border-[#4ADE80] rounded-lg p-6 md:p-8 grid md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Want Stylish Text Too?{" "}
                  <span className="text-blue-600">Try a Fancy Text Generator</span>
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-3">
                  Invisible characters are great for blank names and clean spacing, but
                  sometimes you want your username, bio, or caption to stand out with
                  style instead. A fancy text generator converts normal words into bold,
                  cursive, gothic, bubble, and dozens of other Unicode font styles that
                  you can copy and paste anywhere.
                </p>
                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  Many creators combine both: a stylish display name with invisible
                  spacing in the bio for a cleaner layout on Instagram, TikTok, and
                  Discord.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <a
                  href="https://fancytextstyle.com/"
                  target="_blank"
                  rel="noopener"
                  className="inline-block text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm md:text-base px-6 py-3 rounded shadow"
                >
                  Open Fancy Text Generator →
                </a>
                <p className="text-xs text-gray-500 md:text-right">
                  Free • No sign-up • Copy &amp; paste
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FOR CONTENT CREATORS & BLOGGERS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              For Content Creators &amp; Bloggers —{" "}
              <span className="text-blue-600">Formatting That Works Everywhere</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8">
              Invisible characters solve a real problem for anyone who creates written
              content across multiple platforms. Here is how to use them for blogging,
              YouTube descriptions, newsletters, and email signatures — and why they work
              better than extra line breaks or manual spacing.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Blogging (WordPress &amp; Medium)
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  WordPress and Medium both collapse consecutive blank paragraphs when
                  content is rendered on the front end. A paragraph containing only an
                  NBSP character (U+00A0) is treated as non-empty, so it survives the
                  rendering pipeline and creates a visible blank gap between sections.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  This is especially useful for poetry, pull quotes, and sections where
                  visual breathing room matters — without resorting to custom CSS or HTML
                  spacer images.
                </p>
                <div className="bg-white border border-gray-200 rounded p-3 text-xs font-mono text-gray-700">
                  <div className="text-gray-400 mb-1">// Example paragraph structure</div>
                  <div>&lt;p&gt;Section one ends here.&lt;/p&gt;</div>
                  <div className="text-blue-600">&lt;p&gt;&amp;nbsp;&lt;/p&gt;</div>
                  <div>&lt;p&gt;Section two starts here.&lt;/p&gt;</div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  YouTube Video Descriptions
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  YouTube description boxes preserve invisible characters, making them
                  ideal for separating sections — timestamps, links, social media handles
                  — without using visible dividers like dashes or asterisks.
                </p>
                <div className="bg-white border border-gray-200 rounded p-3 text-xs text-gray-700 space-y-1">
                  <div className="font-semibold">Example layout:</div>
                  <div>🎥 IN THIS VIDEO</div>
                  <div className="text-blue-400">[invisible character line]</div>
                  <div>00:00 — Introduction</div>
                  <div>02:30 — Main content</div>
                  <div className="text-blue-400">[invisible character line]</div>
                  <div>📧 Business: contact@channel.com</div>
                  <div className="text-blue-400">[invisible character line]</div>
                  <div>🔗 Links below</div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Email Signatures (Gmail &amp; Outlook)
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  HTML email rendering varies across clients. Extra line break tags are
                  sometimes collapsed, especially in mobile email apps. NBSP characters
                  placed on their own line in the signature create reliable vertical
                  spacing that survives across Gmail, Outlook, Apple Mail, and mobile
                  clients.
                </p>
                <div className="bg-white border border-gray-200 rounded p-3 text-xs text-gray-700 space-y-1">
                  <div>John Doe | Senior Developer</div>
                  <div className="text-blue-400">[NBSP line — visible gap]</div>
                  <div>📧 john@company.com</div>
                  <div>📱 +1-555-0123</div>
                  <div className="text-blue-400">[NBSP line — visible gap]</div>
                  <div>🌐 company.com</div>
                </div>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Newsletters &amp; Email Campaigns
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Email newsletter editors like Mailchimp and ConvertKit sometimes strip
                  blank paragraphs on preview. Adding an NBSP character in an otherwise
                  empty content block preserves the spacing in the final send, ensuring
                  sections are visually separated for readers.
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  For plain-text email versions (sent alongside HTML), invisible characters
                  in subject lines can also add subtle visual differentiation — though this
                  should be tested across clients before use in campaigns.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            UNDERSTANDING EMPTY CHARACTERS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Understanding <span className="text-blue-600">Empty Characters</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              "Empty character" is a common informal term for any Unicode character that
              has no visible glyph. In technical terms, these characters fall into two
              groups:
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Zero-width characters
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  ZWSP (U+200B), ZWJ (U+200D), and ZWNJ (U+200C) have literally no
                  width — they do not move the cursor or create any gap. They are
                  completely invisible and do not affect spacing. Their original Unicode
                  purpose is to control how characters join or break in scripts like
                  Arabic or Devanagari.
                </p>
              </div>
              <div className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Visible-width blank characters
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  NBSP (U+00A0), Em Space (U+2003), and Braille Blank (U+2800) have
                  measurable width — they create a visible gap in the layout, similar to
                  pressing spacebar, but they behave differently. NBSP prevents line
                  breaks; Em Space is wider than a standard space; Braille Blank renders
                  as a blank glyph on most fonts.
                </p>
              </div>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-gray-700">
              If a small box or dot appears when you paste, the character is partially
              supported — the system recognizes it but the font cannot render it as truly
              blank. Switch to a different character and test again in the preview box.
              You can also use our{" "}
              <a href="/invisible-detector/" className="text-blue-600 underline hover:text-blue-500">
                invisible character detector
              </a>{" "}
              to check exactly what invisible characters a piece of text contains.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            CHARACTER HISTORY & UNICODE BACKGROUND
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Unicode Background —{" "}
              <span className="text-blue-600">Where These Characters Come From</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-6">
              Every invisible character in our generator has a specific origin in the
              Unicode standard. Understanding where they come from explains why they behave
              differently and why some work on certain platforms while others do not.
            </p>
            <div className="space-y-4">
              {[
                {
                  name: "Hangul Filler (U+3164)",
                  origin: "Designed for the Korean Hangul writing system as a placeholder character. In Korean typography, Hangul Filler occupies the space of a full Hangul syllable block while displaying nothing. Because it is classified as a letter (category Lo — Letter, Other) rather than whitespace, most platform validators treat it as a valid character — making it the single most useful invisible character for gaming usernames.",
                  introduced: "Unicode 1.1 (1993)",
                },
                {
                  name: "Zero-Width Space (U+200B)",
                  origin: "Created to mark possible line-break points in languages that do not use spaces between words — such as Thai, Khmer, and Chinese. A ZWSP tells a text renderer 'you may break the line here' without showing any visual space. In modern use it is the go-to invisible character for username tricks because it has zero visual width and passes most validators.",
                  introduced: "Unicode 1.1 (1993)",
                },
                {
                  name: "Non-Breaking Space (U+00A0)",
                  origin: "Inherited directly from the HTML entity &amp;nbsp; and ISO Latin-1 character set. It looks identical to a regular space but prevents the text from wrapping at that point. It has been in digital character sets since before Unicode, giving it the widest platform support of any invisible-ish character — nearly every system recognizes and preserves it.",
                  introduced: "ISO 8859-1 (pre-Unicode)",
                },
                {
                  name: "Braille Pattern Blank (U+2800)",
                  origin: "Part of the Braille Patterns Unicode block (U+2800–U+28FF), which encodes all 256 possible 8-dot Braille patterns. U+2800 is the pattern with zero raised dots — a completely empty Braille cell. On most fonts it renders as a white square of standard character width. Discord's input system treats it as a printable symbol rather than whitespace, making it the preferred choice for blank Discord names.",
                  introduced: "Unicode 3.0 (1999)",
                },
                {
                  name: "Zero-Width Joiner &amp; Non-Joiner (U+200D, U+200C)",
                  origin: "Created for complex scripts where the same letter has multiple forms depending on its position in a word (initial, medial, final). ZWJ forces two adjacent characters to use their connected forms; ZWNJ forces them apart. In modern emoji encoding, ZWJ is also used to combine multiple emoji into a single sequence — the rainbow flag and family emoji are both ZWJ sequences. As an invisible character for username tricks, ZWJ and ZWNJ have lower compatibility than ZWSP because some validators specifically filter formatting characters.",
                  introduced: "Unicode 1.1 (1993)",
                },
              ].map((item) => (
                <div key={item.name} className="border border-gray-200 rounded-lg p-5 bg-gray-50">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-semibold text-gray-900">{item.name}</h3>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-mono">{item.introduced}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.origin }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            NBSP SECTION
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Non-Breaking Space:{" "}
              <span className="text-blue-600">What NBSP Does Differently</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              A Non-Breaking Space (U+00A0) looks identical to a regular space on screen
              but behaves differently in two important ways. First, it prevents the text
              from wrapping to a new line at that point — useful for keeping a number and
              its unit together (e.g., "100 KB" never splits across two lines). Second,
              many platforms do not strip NBSP during input validation the way they strip
              regular spaces, making it more reliable for blank username tricks.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              NBSP is commonly used in web design, social media banners, and product
              names where consistent spacing matters. It is one of the safest choices for
              Instagram and TikTok bio fields in 2026 because it has the widest platform
              support of any blank Unicode character.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 text-sm text-gray-700">
              <strong>Quick comparison:</strong> Use NBSP when you want visible spacing
              that does not break. Use ZWSP when you want zero visible width. Use Hangul
              Filler (U+3164) for gaming usernames that need to look completely empty
              without any gap at all.
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            UNICODE TABLE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
              Unicode Reference —{" "}
              <span className="text-blue-600">Blank Characters You Can Copy</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
              All characters below are part of the official Unicode standard. Use the
              generator above to copy any of them.
            </p>
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              Space Unicode Reference Table
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Character</th>
                    <th className="px-4 py-2 border-b">Name</th>
                    <th className="px-4 py-2 border-b">Unicode</th>
                    <th className="px-4 py-2 border-b">Visible?</th>
                    <th className="px-4 py-2 border-b">Best Use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Space", "Regular", "U+0020", "Yes", "Normal typing"],
                    ["NBSP", "Non-breaking", "U+00A0", "Yes", "Prevent line break"],
                    ["Em Space", "Extra-wide", "U+2003", "Yes (Wide)", "Large spacing"],
                    ["Thin Space", "Narrow", "U+2009", "Yes (Small)", "Subtle spacing"],
                    ["ZWSP", "Zero-width space", "U+200B", "No", "Hidden formatting"],
                    ["ZWNJ", "Zero-width Non-Joiner", "U+200C", "No", "Break character joining"],
                    ["ZWJ", "Zero-width Joiner", "U+200D", "No", "Join characters"],
                    ["Hangul Filler", "Invisible filler", "U+3164", "No", "Gaming usernames"],
                    ["Braille Blank", "Braille Pattern Blank", "U+2800", "Blank glyph", "Discord, rare uses"],
                  ].map(([char, name, code, visible, use]) => (
                    <tr key={code} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b font-mono">{char}</td>
                      <td className="px-4 py-2 border-b">{name}</td>
                      <td className="px-4 py-2 border-b font-mono text-blue-700">{code}</td>
                      <td className="px-4 py-2 border-b">{visible}</td>
                      <td className="px-4 py-2 border-b text-gray-600">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            HOW UNICODE BLANK CHARACTERS FUNCTION
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How Blank Unicode Characters Work —{" "}
              <span className="text-blue-600">Technical Explanation</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              Unicode assigns a unique code point to every character, including invisible
              ones. When you type or paste an invisible character, the operating system
              and application both see a valid code point in the text string. The
              character has a definition, a category, and behavior rules — it just has no
              visible glyph attached to it.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              This is why platforms cannot simply ignore invisible characters the way they
              ignore an empty field. The text string is not empty — it contains a
              character with a real code point. The platform's minimum-length validation
              passes, and the text is stored and displayed. The viewer sees nothing, but
              the system sees a valid non-empty string.
            </p>
            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 text-gray-700">
              <li>
                <strong>Zero-width characters (ZWSP, ZWJ, ZWNJ):</strong> No visible
                width. Affect character joining and text flow in script-heavy languages.
                May be stripped by some platform validators.
              </li>
              <li>
                <strong>Whitespace characters (EN Space, EM Space, NBSP):</strong>{" "}
                Visible gaps with defined widths. Prevent line breaks in some cases.
                Widely supported across platforms.
              </li>
              <li>
                <strong>Special blanks (Hangul Filler U+3164, Braille Blank U+2800):</strong>{" "}
                Render as visually empty on most fonts. Treated as full characters by
                most systems. Strong compatibility in gaming applications.
              </li>
            </ul>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            COMMON MISTAKES & TROUBLESHOOTING
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Common Mistakes &amp; Troubleshooting —{" "}
              <span className="text-blue-600">Why It Sometimes Fails</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8">
              Invisible characters work consistently when used correctly, but there are a
              few common mistakes that cause them to fail. Here is what goes wrong and how
              to fix it.
            </p>
            <div className="space-y-4">
              {[
                {
                  problem: "The character shows as a small box or square",
                  cause: "The device font does not have a glyph for that specific Unicode character. The system recognizes the character but cannot render it invisibly.",
                  fix: "Switch to a different character. Hangul Filler (U+3164) and NBSP (U+00A0) have the widest font support. Test in the preview box before pasting into the real field.",
                },
                {
                  problem: "The username field rejects the character",
                  cause: "The platform strips that specific Unicode code point during server-side validation. Different platforms filter different characters.",
                  fix: "Try a different character type. If Hangul Filler fails, try Braille Blank. If ZWSP fails, try NBSP. Some platforms require 2-3 invisible characters to meet minimum length requirements.",
                },
                {
                  problem: "The invisible character worked before but stopped working",
                  cause: "The platform updated its validation rules. This happens regularly on Instagram, TikTok, and game updates.",
                  fix: "Test a different character from the generator. Platforms rarely block all invisible characters at once — switching from ZWSP to Hangul Filler or NBSP usually restores functionality after an update.",
                },
                {
                  problem: "Copy did not work — the clipboard is empty",
                  cause: "Some browsers require explicit user permission for clipboard access, or the copy action was blocked by the browser.",
                  fix: "Try manually selecting the character in the preview box and using Ctrl+C (Windows) or Command+C (Mac) to copy. On mobile, press and hold on the preview text to get the copy option.",
                },
                {
                  problem: "The character pastes but disappears when the form is submitted",
                  cause: "The platform performs a final whitespace-trim or empty-string check after submission, not just at the input level.",
                  fix: "Try NBSP (U+00A0) — it is classified differently from whitespace in most systems and survives post-submission validation more reliably than zero-width characters.",
                },
                {
                  problem: "The blank name works in settings but reverts in-game",
                  cause: "Some games have a separate in-game validation layer that runs at login, not at the name-change screen.",
                  fix: "Use two or three Hangul Filler characters instead of one. Most in-game validators require a minimum of 2-3 characters, and multiple invisible characters pass this check while still looking blank.",
                },
              ].map((item) => (
                <div key={item.problem} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-red-50 border-b border-red-100 px-5 py-3">
                    <h3 className="text-sm font-semibold text-red-800">Problem: {item.problem}</h3>
                  </div>
                  <div className="px-5 py-4 grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Cause</p>
                      <p className="text-sm text-gray-700">{item.cause}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-green-600 uppercase mb-1">Fix</p>
                      <p className="text-sm text-gray-700">{item.fix}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FOR DEVELOPERS — VALIDATION, SECURITY, ACCESSIBILITY
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              For Developers —{" "}
              <span className="text-blue-600">Validation, Security &amp; Accessibility</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              If you are building a form, username system, or moderation pipeline, invisible
              characters are worth testing for explicitly. Standard whitespace trimming
              (<code className="bg-gray-100 px-1 rounded text-xs">.trim()</code>) removes
              regular spaces but often misses zero-width characters like U+200B or
              U+3164, which is why "required field" validation can be bypassed with a
              visually blank but technically non-empty string.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Sanitizing input
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Strip common invisible characters with a regex that targets the
                  zero-width and formatting Unicode ranges (U+200B–U+200F, U+2060–U+206F,
                  U+FEFF) before storing usernames or display names, to prevent blank or
                  visually-confusing entries.
                </p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-green-400 overflow-x-auto">
                  <div className="text-gray-400">// Strip invisible characters</div>
                  <div>{"const clean = input.replace("}</div>
                  <div>&nbsp;&nbsp;{"/[\\u200B-\\u200F\\u2060-\\u206F"}</div>
                  <div>&nbsp;&nbsp;{"\\uFEFF\\u00A0\\u2800\\u3164]/g,"}</div>
                  <div>&nbsp;&nbsp;{`''`}</div>
                  <div>{");"}</div>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Detecting invisible characters
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Before sanitizing, you may want to detect whether a string contains
                  invisible characters — for logging, moderation review, or user warnings.
                  This regex returns true if any invisible character is present.
                </p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-green-400 overflow-x-auto">
                  <div className="text-gray-400">// Detect invisible characters</div>
                  <div>{"const hasInvisible = "}</div>
                  <div>&nbsp;&nbsp;{"/[\\u200B-\\u200F\\u2060-\\u206F"}</div>
                  <div>&nbsp;&nbsp;{"\\uFEFF\\u00A0\\u2800\\u3164]/"}</div>
                  <div>&nbsp;&nbsp;{".test(input);"}</div>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Security context
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Security researchers study invisible Unicode characters to detect
                  homograph attacks, where a domain or username is visually disguised
                  using hidden or look-alike characters. For example, inserting a ZWSP
                  into a domain name can make two different URLs appear identical in a
                  browser bar. Detecting and stripping these characters is a standard
                  part of input-validation hardening for any system that displays
                  user-submitted URLs or usernames.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  Testing required-field validation
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Use our generator to test whether your form's required-field check
                  can be bypassed with an invisible character. If a ZWSP or Hangul
                  Filler passes your validator as a non-empty value, your validation
                  logic needs to be updated to normalize or strip invisible characters
                  before the emptiness check.
                </p>
              </div>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-gray-700">
              <strong>Accessibility note:</strong> Overusing invisible characters in
              public-facing content can cause screen readers to announce unexpected
              pauses or skip text unpredictably. Use them sparingly outside of
              testing and styling contexts. For production content, prefer CSS-based
              spacing over invisible character hacks whenever possible.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            COMPARE TOOLS — WHY INVISIBLEMSG
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Why Use InvisibleMsg —{" "}
              <span className="text-blue-600">What Makes This Tool Different</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8">
              There are many invisible character tools online. Here is what InvisibleMsg
              does differently — and why it produces more reliable results.
            </p>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  title: "13 character types in one generator",
                  body: "Most tools offer 1-3 invisible characters. InvisibleMsg provides all 13 major blank Unicode types — zero-width, visible-width, and special blanks — with a live preview for each, so you can find the right one for your platform without visiting multiple sites.",
                },
                {
                  title: "Real-time preview before you paste",
                  body: "Every character has an inline preview that shows exactly how it renders between two visible markers. You see whether the character is truly invisible or shows as a box before copying — eliminating wasted attempts on platforms that display a visible glyph.",
                },
                {
                  title: "Custom-length string builder",
                  body: "Set a length from 1 to 200 and build a string of any invisible character in one click. Other tools require you to copy and paste multiple times. InvisibleMsg generates the entire string and copies it in a single action.",
                },
                {
                  title: "Invisible character detector included",
                  body: "Unlike tools that only generate invisible characters, InvisibleMsg also includes a detector that identifies and shows every invisible character in any text you paste. This is useful for checking copied text, validating inputs, or debugging formatting issues.",
                },
                {
                  title: "Mobile-optimized — no app required",
                  body: "The generator works fully in mobile browsers on Android and iOS. Tap Copy on any button and the character goes directly to your clipboard, ready to paste into PUBG, TikTok, Instagram, or WhatsApp without switching apps.",
                },
                {
                  title: "No sign-up, no ads, no limits",
                  body: "InvisibleMsg is completely free with no registration required. There are no daily limits on copies, no email capture forms, and no tracking popups. The tool is available instantly on every visit.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            REMOVE WHITESPACE + SAFE USE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 justify-center">
              <div className="space-y-6 text-sm md:text-base text-gray-700">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  How to Remove Hidden Characters
                </h2>
                <p>
                  Hidden characters cause problems in form validation, code editors, and
                  content management systems. A username that worked on one platform may
                  fail on another because the destination strips the invisible character
                  before saving.
                </p>
                <p>
                  The fastest way to remove them is to paste your text into a plain text
                  editor (Notepad on Windows, TextEdit in plain text mode on Mac) and look
                  for unexpected cursor movement. You can also use our{" "}
                  <a href="/invisible-detector/" className="text-blue-600 underline hover:text-blue-500">
                    invisible character detector
                  </a>{" "}
                  to identify exactly which invisible characters are in any piece of text.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-6">
                  Safe Use Guidelines
                </h2>
                <p>
                  Invisible characters are a creative and formatting tool. Using them
                  responsibly keeps your accounts safe and your content readable.
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>
                    Do not use invisible characters to hide{" "}
                    <a href="/invisible-text-information/" className="text-blue-600 underline hover:text-blue-500">
                      misleading information
                    </a>
                    .
                  </li>
                  <li>Avoid excessive use — spam filters detect patterns of blank content.</li>
                  <li>Always preview before publishing to a public profile.</li>
                  <li>Check each platform's community guidelines before use.</li>
                  <li>After platform updates, re-test — validation rules change.</li>
                </ul>
              </div>

              <div className="flex justify-center md:justify-end">
                <img
                  src="/InfoGraphics.webp"
                  alt="Infographic showing how to remove invisible whitespace characters from text"
                  className="w-full max-w-xs md:max-w-sm h-auto object-contain border rounded"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FAQ — 30 QUESTIONS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Common questions about invisible characters, how to use them in usernames,
                why they sometimes stop working, and how to pick the right one for each
                platform — updated for 2026.
              </p>
            </div>

            <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl">
              {[
                {
                  q: "How do I create a fully blank username?",
                  a: "Copy a zero-width Unicode character such as ZWSP (U+200B) or Hangul Filler (U+3164) from the generator above, then paste it into the username field. The platform sees a valid character but displays nothing visible.",
                },
                {
                  q: "Why does my blank name disappear after saving?",
                  a: "Some platforms strip zero-width characters during server-side validation. Try switching to NBSP (U+00A0) or Braille Blank (U+2800), which are less likely to be filtered. Always test after each platform update.",
                },
                {
                  q: "Which invisible character is safest for Instagram in 2026?",
                  a: "ZWSP (U+200B) and NBSP (U+00A0) are the most reliable choices for Instagram bios and highlight names in 2026. NBSP tends to survive platform updates better because it has a longer standard history.",
                },
                {
                  q: "Can I use invisible characters on iPhone?",
                  a: "Yes. Copy any character from the generator above and paste it into iMessage or any other app. For the Invisible Ink blur effect that hides messages with an animation, see our dedicated guide.",
                },
                {
                  q: "Is using invisible text against platform rules?",
                  a: "Generally no, for styling purposes. Unicode characters are standard text and most platforms allow them. The exception is using them to hide misleading content or bypass content filters, which violates community guidelines.",
                },
                {
                  q: "How do I check if an invisible character was copied correctly?",
                  a: "Paste it into the preview box in the generator. If the preview shows blank space between the markers, the character copied correctly. You can also use our invisible detector tool to inspect any text.",
                },
                {
                  q: "Does invisible text work on PUBG Mobile and BGMI?",
                  a: "Yes. Hangul Filler (U+3164) is the most reliable character for blank PUBG Mobile and BGMI usernames in 2026, as it is rarely filtered by the in-game name validator.",
                },
                {
                  q: "How do I send a blank WhatsApp message?",
                  a: "WhatsApp blocks plain spacebar input as a message. Copy a Unicode blank character such as NBSP (U+00A0) from the generator and paste it into the message box, then send.",
                },
                {
                  q: "How do I get an invisible name on TikTok?",
                  a: "Copy Zero-Width Space (U+200B) and paste it into the TikTok username or display name field. TikTok's validator accepts it as a real character, so the name field saves successfully while appearing blank.",
                },
                {
                  q: "Why does my invisible text show as a box or question mark?",
                  a: "This happens when the device font cannot render that specific Unicode character. Try a different blank character from the list — Hangul Filler and NBSP have the widest font support across devices.",
                },
                {
                  q: "How do I remove invisible characters from a string?",
                  a: "Paste the text into a plain text editor and watch for unexpected cursor movement, or use a dedicated invisible character detector tool to identify and strip hidden Unicode characters from any text.",
                },
                {
                  q: "What is the difference between Zero-Width Space and a regular blank space?",
                  a: "A regular space (U+0020) is visible and is usually stripped by platform validators when used alone. Zero-Width Space (U+200B) has no visible width but counts as a real character, so it passes validation while remaining invisible.",
                },
                {
                  q: "Can invisible characters affect accessibility or screen readers?",
                  a: "Overuse of invisible characters can cause screen readers to read out unexpected pauses or skip content. Use them sparingly in public-facing text, and avoid them entirely in content meant to be read by assistive technology.",
                },
                {
                  q: "Is this invisible text generator free to use?",
                  a: "Yes, the tool is completely free with no sign-up required. All characters can be copied and used for unlimited purposes.",
                },
                {
                  q: "Can invisible characters be used for malicious purposes?",
                  a: "Invisible characters can be misused to disguise text or bypass spam filters, which is why security researchers study them to detect homograph attacks. Responsible use is limited to formatting, usernames, and creative styling.",
                },
                {
                  q: "Which invisible character works best for Discord in 2026?",
                  a: "Braille Pattern Blank (U+2800) is the most reliable choice for Discord usernames and blank messages, as Discord's validator treats it as a standard printable character.",
                },
                {
                  q: "Can I generate multiple invisible characters at once?",
                  a: "Yes. Use the custom-length string builder in the generator to set a quantity between 1 and 100, then copy the full string in one click for use in captions or longer blank gaps.",
                },
                {
                  q: "What is Hangul Filler and why is it so popular for gaming?",
                  a: "Hangul Filler (U+3164) is a Unicode character originally designed as a placeholder in the Korean Hangul writing system. It renders as a full-width blank on most fonts and passes game validators because it is classified as a letter, not whitespace — making it the top choice for blank usernames in PUBG, Free Fire, BGMI, and Fortnite.",
                },
                {
                  q: "How do I make a blank Instagram story highlight name?",
                  a: "Open Instagram, tap and hold a highlight, select Edit Highlight, then tap the name field and delete the existing text. Paste NBSP (U+00A0) or Hangul Filler from the generator. Tap Done. The highlight title disappears completely.",
                },
                {
                  q: "Why do platforms like Instagram strip regular spaces?",
                  a: "Most platforms apply server-side whitespace trimming to prevent empty submissions. Standard spaces (U+0020) are removed first. Unicode blank characters like NBSP, ZWSP, and Hangul Filler are classified differently in the Unicode standard and often bypass this trimming logic.",
                },
                {
                  q: "Can I use invisible text in Free Fire guild names?",
                  a: "Yes. Free Fire guild names accept Hangul Filler (U+3164) and Braille Blank (U+2800). Paste the character into the guild name field just like a regular username. The guild will appear with a blank name in the game interface.",
                },
                {
                  q: "Does invisible text work in Roblox display names?",
                  a: "Roblox allows Hangul Filler (U+3164) in display names as of 2026. Note that Roblox usernames have stricter validation than display names. Always test in your account settings before applying publicly.",
                },
                {
                  q: "What is a homograph attack and how do invisible characters relate?",
                  a: "A homograph attack uses visually similar or invisible Unicode characters to make a malicious URL or username look identical to a trusted one. Security systems scan for these characters to prevent impersonation and phishing.",
                },
                {
                  q: "How do I add invisible padding to a TikTok bio?",
                  a: "In TikTok's Edit Profile, tap the Bio field and paste ZWSP or NBSP characters between lines to create visual separation. Using 2-3 invisible characters between lines creates clean blank gaps without visible symbols.",
                },
                {
                  q: "What is the Braille Pattern Blank character?",
                  a: "Braille Pattern Blank (U+2800) is the Unicode character for an empty Braille cell — a pattern with no raised dots. On most digital fonts it renders as a white square of standard character width. Discord treats it as a printable character, making it the preferred choice for blank Discord names.",
                },
                {
                  q: "Can invisible characters be detected by spam filters?",
                  a: "Yes. Modern spam systems flag patterns of zero-width characters, especially in large quantities. Using one or two invisible characters for styling is generally safe. Filling entire messages with dozens of invisible characters may trigger filters on YouTube, LinkedIn, and Gmail.",
                },
                {
                  q: "What is the difference between invisible text and white text?",
                  a: "White text is normal text colored to match a white background — still selectable. Invisible Unicode characters are actual blank code points with no glyph at all — invisible on any background and in search results.",
                },
                {
                  q: "How do I use invisible characters in an email signature?",
                  a: "In Gmail or Outlook, open the signature editor, position your cursor where you want extra spacing, and paste NBSP (U+00A0) or EM Space (U+2003). These survive HTML email rendering better than extra line breaks, which some clients collapse.",
                },
                {
                  q: "Does the invisible character generator work on Android and iOS?",
                  a: "Yes. The generator is fully browser-based and works on Android Chrome, iOS Safari, and all modern mobile browsers. Tap Copy and the character is placed in your clipboard, ready to paste into any app.",
                },
                {
                  q: "What are zero-width joiners and non-joiners used for originally?",
                  a: "Zero-Width Joiner (U+200D) and Zero-Width Non-Joiner (U+200C) were created for complex scripts like Arabic and Devanagari, where the same letter has different shapes depending on whether it connects to adjacent letters. In modern use, ZWJ also combines emoji — the family emoji sequences use multiple ZWJ characters to join individual emoji into one image.",
                },
              ].map((item, i, arr) => (
                <details
                  key={item.q}
                  className={`group ${i < arr.length - 1 ? "border-b border-slate-700 pb-4" : ""}`}
                >
                  <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                    <h3 className="text-sm md:text-base">{item.q}</h3>
                    <span className="transition-transform group-open:rotate-180 ml-3 flex-shrink-0">▼</span>
                  </summary>
                  <p className="mt-4 text-slate-400 border-t border-slate-700 pt-3 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

      </section>

      <InvisibleFooter />
    </main>
  );
}