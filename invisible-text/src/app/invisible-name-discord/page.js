// app/invisible-name-discord/page.jsx

import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

// ─── METADATA (CTR FIX: stronger title + description) ─────────────────────────
export const metadata = {
  title: "Discord Invisible Name – Blank Username & Empty Message Copy Paste (2026)",
  description:
    "Get a blank Discord display name in 30 seconds. Copy the Hangul Filler character (U+3164), paste into Discord settings, and your name becomes invisible. Works on Desktop, Android, iOS, and Web. Free, no signup.",
  keywords: [
    "discord invisible name",
    "discord blank name copy paste",
    "invisible text discord",
    "discord invisible character 2026",
    "blank discord username",
    "discord empty message",
    "discord no name copy paste",
    "invisible nickname discord",
    "discord blank display name",
    "how to get invisible name discord",
    "discord invisible name mobile",
    "discord blank name android",
    "U+3164 discord",
    "Hangul Filler discord",
    "discord invisible name ios",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/invisible-name-discord/",
  },
  openGraph: {
    title: "Discord Invisible Name – Blank Username & Empty Message Copy Paste (2026)",
    description:
      "Copy the invisible Unicode character for Discord and get a blank display name. Works on Desktop, Android, iOS, and web. 30 seconds to set up.",
    url: "https://invisiblemsg.com/invisible-name-discord/",
    siteName: "InvisibleMsg",
    type: "website",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/invisible-name-discord/",
    description:
     "Copy the invisible Unicode character for Discord and get a blank display name. Works on Desktop, Android, iOS, and web. 30 seconds to set up.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Zero-width space generator",
      "Discord invisible name generator",
      "Hangul Filler character generator",
      "Blank message sender",
      "Copy with one click"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Get an Invisible Discord Name on Desktop",
    description:
      "Step-by-step process to set a blank Discord display name on Windows, Mac, or Linux.",
    totalTime: "PT1M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Copy the invisible character",
        text: "Click the copy button next to Hangul Filler (U+3164) in the generator tool. To confirm it copied correctly, paste into Notepad — your cursor should move even though nothing visible appears."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Open Discord User Settings",
        text: "Launch Discord desktop or go to discord.com in your browser. Click the gear icon in the bottom-left corner, right next to your profile picture."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Go to My Account",
        text: "In the left sidebar of User Settings, click My Account near the top of the menu."
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Edit your Display Name",
        text: "On the My Account page, find the Display Name field and click the Edit button next to it."
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Clear the field and paste",
        text: "Delete your current display name completely, then paste the invisible character using Ctrl+V (Windows/Linux) or Cmd+V (Mac)."
      },
      {
        "@type": "HowToStep",
        position: 6,
        name: "Save changes and verify",
        text: "Click Save Changes. Check the bottom-left corner — your name should appear blank. Visit a server and check the member list to confirm."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I get an invisible name on Discord?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Copy the Hangul Filler (U+3164) from the generator on this page. Open Discord User Settings, go to My Account, click Edit Display Name, delete your current name, paste the invisible character, and save. Done in under 30 seconds."
        }
      },
      {
        "@type": "Question",
        name: "Can I make my Discord @ username invisible?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Your Discord account username (@handle) must be visible and follow Discord's naming rules. Only your Display Name and server-specific nicknames can be made invisible."
        }
      },
      {
        "@type": "Question",
        name: "Which invisible character works best on Discord in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hangul Filler (U+3164) has roughly a 95% success rate on Discord. The best backup is Braille Pattern Blank (U+2800) at around 88%. Zero-Width Space (U+200B) should be avoided since Discord filters it consistently."
        }
      },
      {
        "@type": "Question",
        name: "How do I send a blank message on Discord?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Copy U+3164 or U+2800, open any channel, paste into the message field, and press Enter. The message appears completely blank in chat."
        }
      },
      {
        "@type": "Question",
        name: "Will I get banned for using an invisible Discord name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Discord's Community Guidelines do not prohibit invisible display names. However, individual servers may have their own rules, so it's always worth checking server-specific guidelines."
        }
      },
      {
        "@type": "Question",
        name: "How do I set an invisible name on Discord mobile?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Copy the character, open Discord, tap the profile icon in the bottom right, tap Edit Profile, tap Display Name, delete the current name, long press and tap Paste, then tap Save. Works on both Android and iOS."
        }
      },
      {
        "@type": "Question",
        name: "Can I have an invisible name on some servers but not others?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Right-click your name in any server member list, choose Edit Server Profile, and set a blank or regular nickname just for that server. Server nicknames override the global Display Name."
        }
      },
      {
        "@type": "Question",
        name: "Why does my invisible Discord name show a small dot?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some devices render U+3164 as a tiny dot, though other users on different devices still see it as blank. Switching to U+2800 (Braille Pattern Blank) gives more consistently invisible rendering."
        }
      },
      {
        "@type": "Question",
        name: "Can Discord bots still identify me with an invisible name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Bots use the account username and user ID, neither of which is affected by the display name. An invisible display name does not hide a user from bots, moderation tools, or server logs."
        }
      },
      {
        "@type": "Question",
        name: "How do I remove my invisible Discord name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Go back to User Settings, then My Account, then Edit Display Name. Delete the invisible character, type a regular name, and save — the name returns to normal instantly."
        }
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://invisiblemsg.com/"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Invisible Name Discord",
        item: "https://invisiblemsg.com/invisible-name-discord/"
      }
    ]
  }
];

// ─── DATA ─────────────────────────────────────────────────────────────────────
const characters = [
  {
    code: "U+3164",
    name: "Hangul Filler",
    badge: "Best Choice",
    badgeColor: "bg-green-100 text-green-700",
    rate: "95%",
    borderColor: "border-green-400",
    desc: "A Korean alphabet placeholder character. Discord recognises it as valid text but renders it with no visible pixels. Works on Windows, Mac, Linux, Android, iOS, and Discord Web. The go-to character for Discord invisible names in 2026.",
    avoid: false,
  },
  {
    code: "U+2800",
    name: "Braille Pattern Blank",
    badge: "Best Backup",
    badgeColor: "bg-blue-100 text-blue-700",
    rate: "88%",
    borderColor: "border-blue-400",
    desc: "The first character in the Unicode Braille Patterns block — a Braille cell with no raised dots. Excellent fallback if U+3164 gets filtered on a specific server or after a Discord update. Slightly lower success rate but very reliable.",
    avoid: false,
  },
  {
    code: "U+3000",
    name: "Ideographic Space",
    badge: "Visible Width",
    badgeColor: "bg-yellow-100 text-yellow-700",
    rate: "85%",
    borderColor: "border-yellow-400",
    desc: "A full-width space from the CJK character block. Adds a visible blank space (not zero-width). Useful if you want spacing between visible characters rather than a fully blank name.",
    avoid: false,
  },
  {
    code: "U+200B",
    name: "Zero-Width Space",
    badge: "Avoid",
    badgeColor: "bg-red-100 text-red-700",
    rate: "~40%",
    borderColor: "border-red-300",
    desc: "Frequently filtered by Discord's text validation system. Was one of the first invisible characters used widely online, so Discord specifically targets it. Can also interfere with bot commands and slash commands.",
    avoid: true,
  },
];

const nameTypes = [
  {
    type: "Global Display Name",
    where: "User Settings → My Account",
    visible: "All servers (default)",
    canBlank: true,
    note: "Override for each server with a server nickname.",
  },
  {
    type: "Server Nickname",
    where: "Right-click name → Edit Server Profile",
    visible: "That server only",
    canBlank: true,
    note: "Overrides your global Display Name on that specific server.",
  },
  {
    type: "Account Username (@handle)",
    where: "User Settings → My Account",
    visible: "All of Discord (login ID)",
    canBlank: false,
    note: "Cannot be made invisible. Must follow Discord's naming rules.",
  },
];

const whyUse = [
  { icon: "🔒", title: "Privacy and anonymity", desc: "Browse servers and chat without revealing your identity at a glance. Useful when you want to lurk in new communities before committing to a visible presence." },
  { icon: "✨", title: "Minimalist aesthetic", desc: "A blank name creates a clean, mysterious profile that stands out in member lists. Popular with users who prefer minimal digital identity across platforms." },
  { icon: "🎭", title: "Standing out ironically", desc: "Having no visible name makes you more noticeable, not less. People get curious about the blank entry in the member list and click to investigate." },
  { icon: "🎮", title: "Gaming and roleplay", desc: "Many Discord communities run roleplay servers where invisible names add to immersion. Popular in gaming servers where anonymous presence fits the aesthetic." },
  { icon: "🛡️", title: "Server observation", desc: "Moderators and server admins sometimes use invisible display names when monitoring server activity without drawing attention to their presence." },
  { icon: "😄", title: "Just for fun", desc: "A harmless way to surprise friends, experiment with Discord's features, or maintain an air of mystery in your social servers." },
];

const troubleshoot = [
  {
    problem: "Character shows as a box (□) or question mark",
    why: "Device doesn't have the font needed to render that Unicode character.",
    fix: "Switch to Braille Pattern Blank (U+2800). One of the two main characters always works across devices.",
  },
  {
    problem: "Discord gives an error when saving",
    why: "Specific server configuration or recent Discord update temporarily blocking the character.",
    fix: "Restart Discord, clear cache (Settings → Advanced → Clear Cache), update Discord, then try again after 10 minutes.",
  },
  {
    problem: "Name appears as a small dot instead of completely blank",
    why: "Normal on some devices — the character renders as a tiny dot in that device's font.",
    fix: "Switch to U+2800 Braille Pattern Blank — it renders more truly invisible on most fonts.",
  },
  {
    problem: "Name reverts to original after saving",
    why: "Clipboard didn't properly copy the character — you pasted nothing.",
    fix: "Re-copy, then test by pasting into Notes app first. Confirm cursor moves in the empty-looking field. Then paste into Discord.",
  },
  {
    problem: "Works on desktop but not mobile (or vice versa)",
    why: "Discord clients handle Unicode differently across platforms.",
    fix: "Use platform-specific steps below. If it works on one client, the character is valid — use it where it works.",
  },
  {
    problem: "Can't copy the character from the generator",
    why: "Mobile keyboard strips special characters during paste.",
    fix: "Paste into your Notes app first, re-copy from Notes, then paste into Discord. iOS specifically needs this workaround.",
  },
];

export default function DiscordInvisibleText() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ── HERO ── */}
      <section className="xl:px-[69px] mx-auto px-4 pt-8 pb-4 text-center">

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
          Discord Invisible Name –{" "}
          <span className="text-blue-600">Blank Username &amp; Empty Message Copy Paste (2026)</span>
        </h1>
        <p className="text-sm md:text-base leading-relaxed text-gray-700 xl:px-[69px] mb-3">
          Want to be the ghost of your server? Copy the invisible Unicode character below,
          paste it into your Discord Display Name, and your username becomes completely blank —
          no letters, no symbols, just empty space where your name should be.
        </p>
        <p className="text-sm md:text-base leading-relaxed text-gray-700 xl:px-[69px] mb-6">
          This page has the working character for 2026, platform-specific guides for Desktop,
          Android, iOS, and Web, plus a full character comparison and troubleshooting section.
        </p>

        {/* Platform badges */}
        <div className="flex flex-wrap gap-2 mb-2 justify-center">
          {["✓ Desktop (Windows / Mac / Linux)", "✓ Android", "✓ iOS", "✓ Discord Web", "✓ Blank display name", "✓ Empty messages", "✓ Server nicknames"].map((b) => (
            <span key={b} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{b}</span>
          ))}
        </div>
         <div className="mt-6">
              <CopyPasteBlank />
            </div>
      </section>

      {/* ── TOOL ── */}
      <section className="xl:px-[69px] mx-auto px-2 pb-12 pt-4">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
              <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-blue-500 to-green-400">
                <h2 className="text-white text-base md:text-lg font-semibold">
                  Discord Invisible Character Generator 2026
                </h2>
              </header>
              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview markers are not copied. Zero-width characters remain invisible after pasting.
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

      {/* ── WHAT IS INVISIBLE DISCORD NAME ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Is an <span className="text-blue-600">Invisible Discord Name?</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            An invisible Discord name makes your display name appear completely blank when other
            users view your profile, see you in member lists, or read your messages in chat.
            Instead of seeing your username, they see nothing — just empty space where the name
            should be. Your profile picture, roles, permissions, and messages all work exactly
            the same. Only the displayed name looks invisible.
          </p>
          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            This works because Discord validates usernames by checking whether the field contains
            any character — not whether that character has a visible shape. Special Unicode
            characters like the Hangul Filler (U+3164) are real, valid characters in the Unicode
            standard, but they render with no visible pixels on screen. Discord sees a valid input,
            accepts it, and displays nothing.
          </p>
          <div className="bg-gray-900 rounded-lg p-5 mb-6 max-w-2xl">
            <p className="text-green-400 text-sm font-mono mb-2">// What Discord sees vs what users see:</p>
            <p className="text-white text-sm font-mono mb-1">Empty field &nbsp;&nbsp;&nbsp;→ 0 characters → Error: "Name required"</p>
            <p className="text-white text-sm font-mono mb-1">Spacebar &nbsp;&nbsp;&nbsp;&nbsp;→ Stripped &nbsp;&nbsp;→ Error: "Name required"</p>
            <p className="text-green-400 text-sm font-mono">U+3164 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ 1 character → Accepted ✓ → Users see: [blank]</p>
          </div>
          <div className="mt-8 w-full">
            <img
              src="/invisibleNameDiscord.webp"
              alt="Invisible name on Discord — blank display name example"
              className="w-full h-auto object-cover rounded-lg shadow-sm"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── DISPLAY NAME VS USERNAME ── */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Display Name vs Username vs Server Nickname —{" "}
            <span className="text-blue-600">Key Difference</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
            Discord has three types of names, and understanding the difference matters before
            you try to make any of them invisible:
          </p>
          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-4 py-3 font-semibold">Name Type</th>
                  <th className="text-left px-4 py-3 font-semibold">Where to Change</th>
                  <th className="text-left px-4 py-3 font-semibold">Visible Where</th>
                  <th className="text-left px-4 py-3 font-semibold">Can Be Blank?</th>
                  <th className="text-left px-4 py-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                {nameTypes.map((row, i) => (
                  <tr key={row.type} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">{row.type}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{row.where}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{row.visible}</td>
                    <td className="px-4 py-3 font-bold whitespace-nowrap">
                      {row.canBlank
                        ? <span className="text-green-600">✓ Yes</span>
                        : <span className="text-red-500">✗ No</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Important:</strong> When people say "invisible Discord name," they mean the{" "}
              <strong>Display Name</strong> — not the @username. Your account username cannot
              be made invisible. Discord requires it to be visible and follow their naming rules.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHY USE ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why People Use <span className="text-blue-600">Invisible Discord Names</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyUse.map((item) => (
              <div key={item.title} className="bg-gray-50 border border-gray-200 rounded-lg p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{item.icon}</span>
                  <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHICH CHARACTER ── */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Best Unicode Characters for Discord —{" "}
            <span className="text-blue-600">2026 Comparison</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
            Not all invisible Unicode characters work equally on Discord. Based on testing
            across all Discord clients in 2026, here is the full comparison:
          </p>
          <div className="space-y-4 mb-6">
            {characters.map((char) => (
              <div key={char.code} className={`bg-white border-l-4 ${char.borderColor} rounded-lg p-6 shadow-sm ${char.avoid ? "opacity-80" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-mono text-blue-600 font-bold text-lg">{char.code}</span>
                  <span className="font-semibold text-gray-900">{char.name}</span>
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold ${char.badgeColor}`}>{char.badge}</span>
                  <span className="text-xs text-gray-500 ml-auto">~{char.rate} success on Discord</span>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{char.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-gray-700">
              <strong>Simple rule:</strong> Always start with Hangul Filler (U+3164). If it
              shows a dot or gets rejected, switch to Braille Pattern Blank (U+2800). Never
              use Zero-Width Space (U+200B) on Discord — it is the most commonly filtered
              invisible character.
            </p>
          </div>
        </div>
      </section>

      {/* ── STEP BY STEP: DESKTOP ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            How to Get an Invisible Discord Name —{" "}
            <span className="text-blue-600">Desktop (Windows / Mac / Linux)</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
            Setting up an invisible name on Discord desktop takes about 30 seconds:
          </p>
          <ol className="space-y-4 mb-6">
            {[
              {
                title: "Copy the invisible character",
                desc: "Click the copy button next to Hangul Filler (U+3164) in the generator tool at the top of this page. To confirm it copied correctly, paste into Notepad — your cursor should move even though nothing visible appears.",
              },
              {
                title: "Open Discord User Settings",
                desc: "Launch Discord desktop or go to discord.com in your browser. Click the gear icon (⚙) in the bottom-left corner, right next to your profile picture.",
              },
              {
                title: "Go to My Account",
                desc: "In the left sidebar of User Settings, click 'My Account' near the top of the menu.",
              },
              {
                title: "Edit your Display Name",
                desc: "On the My Account page, find the Display Name field and click the 'Edit' button next to it. A popup appears with your current display name.",
              },
              {
                title: "Clear the field and paste",
                desc: "Delete your current display name completely. Paste the invisible character using Ctrl+V (Windows/Linux) or Cmd+V (Mac). The field will look empty — that is correct.",
              },
              {
                title: "Save changes and verify",
                desc: "Click 'Save Changes'. Close settings and check the bottom-left corner — your name should appear blank. Go to any server and check the member list to confirm.",
              },
            ].map((item, i) => (
              <li key={item.title} className="flex gap-4 bg-white border border-[#4ADE80] rounded shadow-sm p-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── STEP BY STEP: MOBILE ── */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Mobile Instructions —{" "}
            <span className="text-blue-600">Android &amp; iOS</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Android */}
            <div className="bg-white border-l-4 border-green-400 rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-base mb-4">Android</h3>
              <ol className="space-y-3">
                {[
                  "Copy the invisible character from the generator tool above",
                  "Open the Discord app on your Android phone",
                  "Tap your profile icon in the bottom-right corner",
                  "Tap 'Edit Profile' at the top of the profile page",
                  "Tap the 'Display Name' field to open the keyboard",
                  "Delete your current display name completely",
                  "Long-press in the empty field and select 'Paste'",
                  "Tap 'Save' in the top-right corner",
                  "Go to any server and check the member list to confirm",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* iOS */}
            <div className="bg-white border-l-4 border-blue-400 rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 text-base mb-4">iPhone / iOS</h3>
              <ol className="space-y-3">
                {[
                  "Copy the Hangul Filler character from the generator above",
                  "Open the Discord app on your iPhone",
                  "Tap your profile picture in the lower-right corner",
                  "Tap 'Edit Profile'",
                  "Tap the Display Name field",
                  "Delete the existing name",
                  "Tap and hold in the field, then tap 'Paste'",
                  "Tap 'Save' to apply changes",
                  "Return to a server to confirm your name appears blank",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 bg-yellow-50 rounded p-3">
                <p className="text-xs text-gray-600">
                  <strong>iOS note:</strong> If the character gets stripped, paste into your
                  Notes app first, re-copy from Notes, then paste into Discord. iOS keyboards
                  sometimes filter special characters during direct paste.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLANK MESSAGE ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            How to Send a <span className="text-blue-600">Blank Message on Discord</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
            The same invisible character works for sending empty messages in any Discord channel:
          </p>
          <ol className="space-y-4 mb-6">
            {[
              { title: "Copy the character", desc: "Copy U+3164 or U+2800 from the generator tool above." },
              { title: "Open any Discord channel", desc: "Go to any text channel or DM where you want to send the blank message." },
              { title: "Paste into the message field", desc: "Click the message input box and paste. The field will look empty." },
              { title: "Press Enter", desc: "Send the message. It will appear as a completely blank bubble in the chat." },
            ].map((item, i) => (
              <li key={item.title} className="flex gap-4 bg-white border border-[#4ADE80] rounded shadow-sm p-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm mb-1">{item.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Note:</strong> Some Discord servers with strict automod settings may flag or
              delete blank messages automatically. If your message disappears immediately after
              sending, try U+2800 instead of U+3164, or add a single visible character alongside
              the invisible one.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVER SPECIFIC ── */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Server Nicknames —{" "}
            <span className="text-blue-600">Invisible on Some Servers, Visible on Others</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            Discord lets you set different display names on each server independently. This
            means you can have an invisible name on gaming servers while keeping your real
            name on professional or friend servers.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3">How to set a server nickname</h3>
              <ol className="space-y-2">
                {[
                  "Right-click your name in any server's member list",
                  "Select 'Edit Server Profile'",
                  "Find the Nickname field",
                  "Delete the current nickname and paste the invisible character",
                  "Click Save",
                ].map((step, i) => (
                  <li key={i} className="flex gap-2 text-xs text-gray-700">
                    <span className="flex-shrink-0 w-4 h-4 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Name priority order</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">1</span><span><strong>Server Nickname</strong> — overrides everything on that server</span></div>
                <div className="flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">2</span><span><strong>Global Display Name</strong> — shows if no server nickname is set</span></div>
                <div className="flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">3</span><span><strong>Username (@handle)</strong> — always visible for login, cannot be blank</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DISCORD POLICY ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Discord Policy on Invisible Names —{" "}
            <span className="text-blue-600">Is It Allowed?</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
            Discord's Community Guidelines and Terms of Service do not specifically prohibit
            invisible display names. Using Unicode characters in display names is normal
            platform usage and is not considered an exploit or rule violation.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <h3 className="font-bold text-green-800 text-sm mb-3">✓ Allowed</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>› Using Unicode characters in display names</li>
                <li>› Blank display names for privacy or aesthetics</li>
                <li>› Server nicknames with invisible characters</li>
                <li>› Sending occasional blank messages</li>
                <li>› Invisible names for roleplay immersion</li>
              </ul>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <h3 className="font-bold text-red-800 text-sm mb-3">✗ Against Rules</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>› Using invisible names to evade bans</li>
                <li>› Impersonating other users</li>
                <li>› Spamming blank messages</li>
                <li>› Violating individual server rules</li>
                <li>› Harassment using anonymous invisible identity</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
            <p className="text-sm text-gray-700">
              <strong>Server rules take priority:</strong> Individual server owners can set
              their own policies, including prohibiting invisible names. Some moderation bots
              also block blank-looking messages on certain servers. Always check a server's
              rules before using an invisible name there.
            </p>
          </div>
        </div>
      </section>

      {/* ── TROUBLESHOOTING ── */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Troubleshooting —{" "}
            <span className="text-blue-600">Common Issues &amp; Fixes</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
            Most invisible name problems have a simple fix. Here are the six most common
            issues and exactly what to do:
          </p>
          <div className="space-y-4">
            {troubleshoot.map((item) => (
              <div key={item.problem} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                <p className="font-bold text-gray-900 text-sm mb-1">⚠ {item.problem}</p>
                <p className="text-xs text-gray-500 mb-2 italic">Why: {item.why}</p>
                <p className="text-sm text-gray-600 leading-relaxed">→ Fix: {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIPS ── */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Tips for Using <span className="text-blue-600">Invisible Text on Discord</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { tip: "Always use updated characters", desc: "After Discord updates, some characters get blocked. U+3164 and U+2800 have the best track record of surviving updates." },
              { tip: "Don't overuse blank messages", desc: "Sending too many blank messages in a short time can trigger spam detection on some servers. Use sparingly." },
              { tip: "Copy from trusted sources only", desc: "Random or broken invisible characters may show as boxes or question marks. Use our generator for clean, tested characters." },
              { tip: "Test before committing", desc: "Paste the character into Notepad or Notes app first to confirm it copied correctly, then paste into Discord." },
              { tip: "Check server rules", desc: "Every server has different moderation rules. Some explicitly prohibit blank names or messages. Check rules before using." },
              { tip: "Keep a visible name backup", desc: "Save your current display name somewhere before making it invisible, in case you want to switch back quickly." },
            ].map((item) => (
              <div key={item.tip} className="flex gap-3 bg-gray-50 border border-gray-200 rounded-lg p-4 shadow-sm">
                <span className="text-blue-500 font-bold flex-shrink-0 text-lg mt-0.5">›</span>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-0.5">{item.tip}</p>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RELATED TOOLS ── */}
      <section className="bg-gray-50 py-12 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-5">Related Tools &amp; Guides</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Blank Chat Copy", href: "/blank-chat-copy/" },
              { label: "WhatsApp Blank Message", href: "/blank-whatsapp-message/" },
              { label: "Instagram Blank Space", href: "/blank-space-instagram/" },
              { label: "PUBG Blank Name", href: "/invisible-name-pubg/" },
              { label: "TikTok Invisible Name", href: "/invisible-name-tiktok/" },
              { label: "Free Fire Invisible Space", href: "/invisible-name-free-fire/" },
              { label: "Fortnite Invisible Name", href: "/fortnite-invisible-character/" },
              { label: "Unicode Character Viewer", href: "/invisible-detector/" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white border border-gray-200 rounded-lg p-4 text-sm text-blue-600 font-medium hover:border-blue-400 hover:shadow-sm transition text-center"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-700">
              Also read:{" "}
              <Link href="/blog/discord-invisible-name-vs-blank-name/" className="text-blue-600 underline hover:text-blue-500">
                Discord Invisible Name vs Blank Name — What's the Difference?
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Discord Invisible Name
            </h2>
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              Full answers to the most common questions about Discord invisible names —
              which characters work, how to set them on mobile and desktop, whether it's
              allowed, and what to do when things go wrong.
            </p>
            <p className="text-sm text-gray-500 leading-relaxed">
              These answers are optimised for 2026. Discord updates occasionally change
              which characters work — bookmark this page and check back if your invisible
              name stops working after a Discord update.
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            {[
              {
                q: "How do I get an invisible name on Discord?",
                a: "Copy the Hangul Filler (U+3164) from the generator on this page. Open Discord User Settings → My Account → Edit Display Name. Delete your current name, paste the invisible character, and save. Done in under 30 seconds.",
              },
              {
                q: "Can I make my Discord @ username invisible?",
                a: "No. Your Discord account username (@handle) must be visible and follow Discord's naming rules. Only your Display Name and server-specific nicknames can be made invisible.",
              },
              {
                q: "Which invisible character works best on Discord in 2026?",
                a: "Hangul Filler (U+3164) — ~95% success rate on Discord. Best backup is Braille Pattern Blank (U+2800) at ~88%. Never use Zero-Width Space (U+200B) — Discord filters it consistently.",
              },
              {
                q: "How do I send a blank message on Discord?",
                a: "Copy U+3164 or U+2800. Open any channel, paste into the message field, press Enter. The message appears completely blank in chat.",
              },
              {
                q: "Will I get banned for using an invisible Discord name?",
                a: "No. Discord's Community Guidelines do not prohibit invisible display names. However, individual servers may have their own rules — always check server-specific guidelines.",
              },
              {
                q: "How do I set an invisible name on Discord mobile?",
                a: "Copy the character → open Discord → tap profile icon (bottom right) → Edit Profile → tap Display Name → delete current name → long press → Paste → Save. Works on both Android and iOS.",
              },
              {
                q: "Can I have an invisible name on some servers but not others?",
                a: "Yes. Right-click your name in any server member list → Edit Server Profile → set a blank or regular nickname just for that server. Server nicknames override your global Display Name.",
              },
              {
                q: "Why does my invisible Discord name show a small dot?",
                a: "Some devices render U+3164 as a tiny dot. Other users on different devices still see it as blank. Switch to U+2800 (Braille Pattern Blank) for more truly invisible rendering.",
              },
              {
                q: "Can Discord bots still identify me with an invisible name?",
                a: "Yes. Bots use your account username and user ID — neither is affected by your display name. An invisible display name does not hide you from bots, moderation tools, or server logs.",
              },
              {
                q: "How do I remove my invisible Discord name?",
                a: "Go back to User Settings → My Account → Edit Display Name. Delete the invisible character, type a regular name, and save. Your name returns to normal instantly.",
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
        </div>
      </section>

      <InvisibleFooter />
    </main>
  );
}