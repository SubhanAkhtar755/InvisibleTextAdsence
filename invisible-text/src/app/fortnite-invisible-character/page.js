import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Fortnite Invisible Character — Blank Name Copy & Paste (2026)",
  description:
    "Copy a working invisible character for Fortnite and set a blank display name on PC, mobile, and console. Tested Unicode codes, step-by-step guide, updated for 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/fortnite-invisible-character/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/fortnite-invisible-character/",
    description:
      "Copy a working invisible character for Fortnite and set a blank display name on PC, mobile, and console. Tested Unicode codes, step-by-step guide, updated for 2026.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Zero-width space generator",
      "Fortnite blank name generator",
      "Hangul Filler character generator",
      "Copy with one click"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How To Set an Invisible Name In Fortnite",
    description:
      "Step-by-step process to set a blank invisible display name in Fortnite using the Epic Games account settings.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Copy the character",
        text: "Click Copy on the invisible character above."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Open Display Name settings",
        text: "Open Fortnite and go to Settings, then Account, and click Edit next to your Display Name."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Clear the field",
        text: "Clear the existing name field completely."
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Paste the invisible character",
        text: "Paste the copied character into the empty field (Ctrl+V on PC, Cmd+V on Mac, or Paste from the popup menu on mobile)."
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Save and verify",
        text: "Save the changes and check your name in the lobby to confirm it appears blank."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is using an invisible character in Fortnite safe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. It is a standard Unicode character, not a hack, mod, or cheat, and it carries no risk to the account by itself."
        }
      },
      {
        "@type": "Question",
        name: "Which invisible character works best for Fortnite?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Hangul Filler (U+3164) is the most reliable across PC, mobile, and console. If it doesn't stick, try the Braille Pattern Blank (U+2800) or Hangul Choseong Filler (U+115F)."
        }
      },
      {
        "@type": "Question",
        name: "Can I use an invisible character for my clan or team name too?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In most cases yes, since clan and team name fields generally accept the same Unicode characters as the display name field. Test it in the preview box first and be ready to try an alternative character if it gets rejected."
        }
      },
      {
        "@type": "Question",
        name: "How many invisible characters can I use in my name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Stick to 1-2 characters, since longer chains of invisible characters often fail to save or get trimmed by Epic's systems."
        }
      },
      {
        "@type": "Question",
        name: "How do I revert to my original name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Go back to the same Display Name field, either Settings then Account in-game, or Account then Display Name on the Epic Games website, clear the invisible character, and type the normal name. Epic limits how often the display name can be changed within a given period."
        }
      },
      {
        "@type": "Question",
        name: "Will this work on all devices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Hangul Filler and Braille Pattern Blank work across PC, Mac, iPhone, Android, and console via the Epic Games website. If one character doesn't render as blank on a specific device, the next option in the tested characters table can be tried."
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
        name: "Fortnite Invisible Character",
        item: "https://invisiblemsg.com/fortnite-invisible-character/"
      }
    ]
  }
];

export default function FortniteInvisibleCharacter() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Fortnite <span className="text-blue-600">Invisible Character (2026)</span>
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          Epic Games doesn't let you leave your display name field truly
          empty — but a few specific Unicode characters render as nothing,
          letting your Fortnite name appear completely blank in the lobby,
          on the killfeed, and on your profile.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          Copy a tested invisible character below, preview it to make sure it
          looks blank, then paste it into your Epic Games display name on PC,
          mobile, or console. Updated and re-checked for 2026.
        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        <span className="text-blue-600">Invisible Character Copy And Paste</span> for Fortnite
      </h2>
      <p className="text-center text-black">
        The fastest way to get a blank Fortnite name is with a dedicated invisible character generator.
      </p>

      <CopyPasteBlank />

      {/* ================= TOOL SECTION ================= */}
      <section className="xl:px-[69px] mx-auto px-2 pb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* LEFT: Main Tool */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">

              <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-blue-500 to-green-400">
                <h2 className="text-white text-base md:text-lg font-semibold">
                  Invisible Character Generator For Fortnite
                </h2>
                <a href="#" target="-blank" aria-label="External Link" className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold">[ ]</a>
              </header>

              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview markers are not copied.
                Hangul Filler and similar characters remain invisible once pasted into your Fortnite name.
              </p>
              <div className="p-1">
                <InvisibleGenerator />
              </div>
            </div>
          </div>

          {/* RIGHT: Sidebar */}
          <div className="w-full lg:w-[280px] shrink-0">
            <RightSidebar />
          </div>
        </div>
      </section>

      {/* ================= WHAT IS THE INVISIBLE CHARACTER ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Is the Invisible Character in Fortnite?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A Fortnite invisible character is a Unicode symbol — usually a
            "filler" character from a non-Latin alphabet — that has no visible
            shape, or a shape that renders as empty space in most fonts.
            Fortnite's name field still treats it as valid text, so the system
            accepts it as your display name, but in the lobby, scoreboard, and
            killfeed your name simply looks blank.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            This page gives you:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
            <li>A one-click copy tool with tested characters above</li>
            <li>A preview box to confirm the character looks blank before you commit</li>
            <li>Step-by-step instructions for PC, Mac, mobile, and console</li>
            <li>A list of Unicode codes confirmed to work in Fortnite's name field</li>
          </ul>
        </div>
      </section>

      {/* ================= HOW TO USE — PER DEVICE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How To Set an Invisible Name In Fortnite (Step-by-Step)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-10">
            The process is the same on every platform: copy the character,
            open your Epic Games display name field, clear the old name, and
            paste. Below are the exact steps for each device.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Windows / PC</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Click Copy on the character above</li>
                <li>Open Fortnite and go to Settings → Account</li>
                <li>Click "Edit" next to your Display Name</li>
                <li>Clear the field and press Ctrl+V</li>
                <li>Save and check your name in the lobby</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Mac</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Click Copy on this page</li>
                <li>Open Fortnite's profile name edit screen</li>
                <li>Press Cmd+V to paste the invisible character</li>
                <li>Save and verify it shows blank in-game</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">iPhone / iPad</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Tap the Copy icon above</li>
                <li>Open the Fortnite app and tap the name field</li>
                <li>Tap "Paste" from the popup menu</li>
                <li>Save and check your name in-game</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Android</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Tap Copy from the tool above</li>
                <li>Open Fortnite and long-press the name field</li>
                <li>Tap "Paste" and save</li>
                <li>Verify your blank name appears in the lobby</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm md:col-span-2">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Console (PlayStation / Xbox / Switch)</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Copy the character from this page on a phone or computer</li>
                <li>Log in to the Epic Games website in a browser</li>
                <li>Go to Account → Display Name and click Edit</li>
                <li>Paste the invisible character and save</li>
                <li>Log back into Fortnite on your console — the name now appears blank</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ================= TESTED CHARACTERS TABLE ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Tested Invisible Characters For Fortnite (Which Work Best)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Not every invisible character works in Fortnite's name field. The
            options below have been tested and are known to render blank on
            most platforms.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Character</th>
                  <th className="px-4 py-3 text-left">Unicode</th>
                  <th className="px-4 py-3 text-left">Compatibility</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">ㅤ</td>
                  <td className="px-4 py-3">U+3164 — Hangul Filler</td>
                  <td className="px-4 py-3">PC, Mac, iPhone, Android</td>
                  <td className="px-4 py-3">✅ Most reliable</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">⠀</td>
                  <td className="px-4 py-3">U+2800 — Braille Pattern Blank</td>
                  <td className="px-4 py-3">Cross-platform backup</td>
                  <td className="px-4 py-3">✅ Works</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">ᅟ</td>
                  <td className="px-4 py-3">U+115F — Hangul Choseong Filler</td>
                  <td className="px-4 py-3">Most systems</td>
                  <td className="px-4 py-3">✅ Works</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">ᅠ</td>
                  <td className="px-4 py-3">U+1160 — Hangul Jungseong Filler</td>
                  <td className="px-4 py-3">Alternative option</td>
                  <td className="px-4 py-3">✅ Works</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">&nbsp;</td>
                  <td className="px-4 py-3">U+00A0 — No-Break Space</td>
                  <td className="px-4 py-3">Most platforms</td>
                  <td className="px-4 py-3">✅ Works, but may act as a normal space</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 font-medium">　</td>
                  <td className="px-4 py-3">U+3000 — Ideographic Space</td>
                  <td className="px-4 py-3">Some devices</td>
                  <td className="px-4 py-3">✅ Works</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Recommended: Hangul Filler (U+3164)</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed">
              Start with the Hangul Filler. It renders blank across the widest
              range of platforms and tends to remain stable through Fortnite
              updates. If it doesn't save, work through the alternatives in
              the table above in order.
            </p>
          </div>
        </div>
      </section>

      {/* ================= WHY PLAYERS USE INVISIBLE NAMES ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Do Players Use Invisible Names In Fortnite?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank display name gives a clean, minimalist look that stands out
            in a lobby full of usernames with symbols and numbers. Common
            reasons players go invisible include:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-4">
            <li><strong>Style & mystery:</strong> a unique, mysterious presence on the scoreboard and killfeed</li>
            <li><strong>Privacy:</strong> keeping your identity less searchable in public matches</li>
            <li><strong>Fun challenges:</strong> creating "guess who" moments with friends</li>
            <li><strong>Clean profile:</strong> a minimalist look without random symbols or numbers</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            Use invisible names respectfully — not to impersonate other
            players, evade reports, or harass people in matches.
          </p>
        </div>
      </section>
      {/* ================= FRIEND REQUESTS, SEARCH & SQUAD FILL ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Can People Still Find and Add You With a Blank Name?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank display name doesn't affect your Epic Games account ID, which is
            what friend search actually runs on. Someone searching for your exact
            Epic username in the Friends tab will still find your account normally —
            the invisible character only changes what shows up visually next to your
            name, not the underlying account lookup.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Where it gets harder is recognition rather than lookup. If a friend is
            scrolling through a match history, a recent players list, or a squad-fill
            lobby trying to pick you out by name, a blank entry is easy to scroll
            past without noticing. This is more of a practical annoyance than a
            technical limitation — the account is fully findable, it's just visually
            easy to miss in a crowded list.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            Party invites work the same way: an invite sent to your account arrives
            normally regardless of what your display name shows, since invites route
            by account ID in the background, not by the text currently displayed on
            screen.
          </p>
        </div>
      </section>

      {/* ================= COMPETITIVE / FNCS RULES ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Blank Names in Competitive Play and FNCS
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Blank names are a common sight in competitive Fortnite, including FNCS
            qualifiers, since a fully invisible name doesn't break any of Epic's
            tournament rules on its own — the account still has a valid, unique Epic
            ID behind it, which is what tournament systems actually track for
            standings, replays, and anti-cheat purposes.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Where it can cause friction is on the broadcast and observer side rather
            than the rules side. Tournament organizers and casters rely on visible
            names to identify players on stream, in bracket overlays, and in
            leaderboard graphics. A blank name doesn't get penalized by Epic's
            systems, but some tournament operators have added their own
            supplementary rules requiring a minimum of one visible character
            specifically for broadcast readability — this varies by event rather
            than being a blanket Epic policy.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            If you're planning to use a blank name in an organized event rather than
            just public matches, checking that specific tournament's rules page
            before the event is worth doing, since the restriction (if any) comes
            from the event organizer's ruleset, not from Fortnite's account settings
            themselves.
          </p>
        </div>
      </section>

      {/* ================= LOCKER & PARTY NAMES ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Locker Loadout Names and Party Names
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Beyond your account Display Name, Fortnite has a couple of other
            name fields that work independently and aren't covered by the steps
            above. Locker loadout presets — the saved combinations of skin,
            pickaxe, and back bling — can be renamed from their default "Loadout 1"
            style labels, and this field generally accepts the same invisible
            characters as the display name.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank loadout name mostly affects your own menu — since you're the
            only one who sees your loadout list — so the practical benefit is
            smaller than a blank display name, but it's a quick way to keep your
            locker menu visually clean if you cycle through several saved presets.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            Party names (visible above your squad in the lobby before a match
            starts) are a separate field again, and tend to be more permissive than
            the account display name since they're not tied to Epic's account
            identity rules — the same Hangul Filler character that works for your
            display name generally works here too, without the occasional
            rejections that display names sometimes see after an update.
          </p>
        </div>
      </section>
      {/* ================= TROUBLESHOOTING ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Troubleshooting Common Problems
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Fortnite Rejects The Name</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Try a different character: U+3164 → U+2800 → U+115F</li>
                <li>Add one visible letter, save, then edit and replace it with the invisible character</li>
                <li>Make sure you copied only the character — no extra spaces</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">A Box, Dot, or Visible Mark Appears</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Switch to Braille Pattern Blank (U+2800) or Ideographic Space (U+3000)</li>
                <li>Test each character in the preview box above until it looks blank</li>
              </ul>
            </div>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Name Doesn't Save</span>
            </h3>
            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
              <li>Very short or fully blank names can be rejected by some accounts — try pairing with a single invisible character rather than several</li>
              <li>Re-copy the character to avoid accidentally including extra line breaks</li>
              <li>Update Fortnite — older versions sometimes block certain Unicode ranges</li>
              <li>Use 1–2 invisible characters maximum; long chains often fail to save</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= SAFETY & RULES ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Safety, Rules, and Community Standards
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Using an invisible character for your Fortnite name is just a
            Unicode display trick — it's not a hack, mod, or exploit, and it
            doesn't give any gameplay advantage.
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-6">
            <li>Follow Epic Games' account and community guidelines</li>
            <li>Don't use a blank name to impersonate other players or evade moderation</li>
            <li>An invisible name on its own doesn't cause bans — abuse and rule-breaking do</li>
            <li>If a name gets rejected or reset after an update, simply try a different character from the table above</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            Using the same <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> characters, you can also create blank names for
            other games and platforms — check our PUBG/BGMI and Free Fire
            invisible name guides for the same Unicode trick applied
            elsewhere.
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Fortnite Invisible Character
            </h2>

            <p className="text-base leading-relaxed">
              Quick answers to the most common questions about getting a blank
              display name in Fortnite using invisible Unicode characters.
            </p>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Is using an invisible character in Fortnite safe?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Yes. It's a standard Unicode character, not a hack, mod, or
                  cheat, and it carries no risk to your account by itself.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Which invisible character works best for Fortnite?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  The Hangul Filler (U+3164) is the most reliable across PC,
                  mobile, and console. If it doesn't stick, try the Braille
                  Pattern Blank (U+2800) or Hangul Choseong Filler (U+115F).
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I use an invisible character for my clan or team name too?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  In most cases yes — clan/team name fields generally accept
                  the same Unicode characters as the display name field. Test
                  it in the preview box first and be ready to try an
                  alternative character if it's rejected.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>How many invisible characters can I use in my name?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Stick to 1–2 characters. Longer chains of invisible
                  characters often fail to save or get trimmed by Epic's
                  systems.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>How do I revert to my original name?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Go back to the same Display Name field (Settings → Account
                  in-game, or Account → Display Name on the Epic Games
                  website), clear the invisible character, and type your
                  normal name. Note that Epic limits how often you can change
                  your display name within a given period.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Will this work on all devices?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  The Hangul Filler and Braille Pattern Blank work across PC,
                  Mac, iPhone, Android, and console (via the Epic Games
                  website). If one character doesn't render as blank on a
                  specific device, try the next option in the tested
                  characters table above.
                </p>
              </div>
            </details>

          </div>
        </div>
      </section>

      <InvisibleFooter />
    </main>
  );
}