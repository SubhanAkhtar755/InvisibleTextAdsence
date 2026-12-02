import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Roblox Invisible Name — Copy & Paste Blank Display Name (2026)",
  description:
    "Copy a working invisible character for Roblox and set a blank display name on PC, mobile, and console. Tested Unicode codes, step-by-step guide, updated for 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/roblox-invisible-name/",
  },
};

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/roblox-invisible-name/",
    description:
      "Copy a working invisible character for Roblox and set a blank display name on PC, mobile, and console. Tested Unicode codes, step-by-step guide, updated for 2026.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Zero-width space generator",
      "Roblox Invisible Name Generator",
      "Blank message sender",
      "Supports PUBG, Instagram, TikTok, Discord",
      "Copy with one click",
      "Invisible Character Copy And Paste for Roblox"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is an invisible display name allowed on Roblox?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — a blank Display Name by itself is not a hack or violation. Just follow Roblox's community rules and avoid using it to impersonate or mislead other players.",
        },
      },
      {
        "@type": "Question",
        name: "Which invisible character should I copy for Roblox?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Start with U+3164 (Hangul Filler) — it's the most reliable pick. If it doesn't save, try U+2800 (Braille Pattern Blank) or U+115F (Hangul Choseong Filler) from the tool above.",
        },
      },
      {
        "@type": "Question",
        name: "Why didn't my paste work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most likely you used a filtered character like U+200B (Zero Width Space), pasted into the wrong field, or copied extra spaces along with the character. Re-copy a tested character from the tool above and make sure you're editing your Display Name.",
        },
      },
      {
        "@type": "Question",
        name: "What's the difference between Display Name and Username?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Your Username is your unique login handle and stays the same. Your Display Name is the friendlier name shown above your avatar in games and on your profile — this is the field you change to make your name appear blank.",
        },
      },
      {
        "@type": "Question",
        name: "Can I change it back to a normal name later?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — go back to Settings → Account Info → Display Name, clear the invisible character, and type your normal name. Roblox limits how often you can change your Display Name within a certain period, so plan changes accordingly.",
        },
      },
      {
        "@type": "Question",
        name: "Will this work on the mobile Roblox app?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It can, but the Roblox website (in Safari or Chrome) tends to be more reliable for editing your Display Name on mobile. If the in-app editor behaves oddly, switch to roblox.com in your browser.",
        },
      }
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Invisible Text Generator",
        item: "https://invisiblemsg.com/",
      },
    ],
  },
];


export default function RobloxInvisibleName() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Roblox <span className="text-blue-600">Invisible Name (2026)</span>
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          That floating name tag above your character can give away your
          position in Hide and Seek, or break the mood in roleplay games like
          Brookhaven. Roblox won't let you save a truly empty Display Name —
          but a few specific Unicode characters render as nothing, letting
          your tag look completely blank.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          Copy a tested invisible character below, preview it to confirm it
          looks blank, then paste it into your Roblox Display Name on PC,
          mobile, or console. Updated and re-checked for 2026.
        </p>

        <p className="mt-4 text-xs md:text-sm text-amber-600 max-w-3xl mx-auto">
          ⚠️ Important: this changes your <strong>Display Name</strong> (what
          other players see above your avatar), not your{" "}
          <strong>Username</strong> (your login name).
        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        <span className="text-blue-600">Invisible Character Copy And Paste</span> for Roblox
      </h2>
      <p className="text-center text-black">
        The fastest way to get a blank Roblox display name is with a dedicated invisible character generator.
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
                  Invisible Character Generator For Roblox
                </h2>
                <a href="#" target="-blank" aria-label="External Link" className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold">[ ]</a>
              </header>

              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview markers are not copied.
                Hangul Filler and similar characters remain invisible once pasted into your Roblox Display Name.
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

      {/* ================= WHAT IS A ROBLOX INVISIBLE NAME ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Is a Roblox Invisible Name?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A Roblox invisible name is a Display Name made up of a special
            Unicode "filler" character — one that has no visible shape in most
            fonts. Roblox accepts the character as valid text, so the name
            change saves successfully, but in games, lobbies, and on your
            profile the name tag appears completely blank.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank Display Name gives you:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
            <li>A clean, minimal profile appearance</li>
            <li>A unique look that stands out from typical usernames</li>
            <li>More privacy in public lobbies and screenshots</li>
            <li>A style that matches minimal avatars and themed builds</li>
          </ul>
        </div>
      </section>

      {/* ================= HOW TO USE — PER DEVICE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How To Set an Invisible Display Name On Roblox (Step-by-Step)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-10">
            The process is the same on every device: copy the character, open
            roblox.com, go to your Display Name setting, clear the current
            name, and paste. Always use the Roblox website in a browser for
            the most consistent results, especially on mobile.
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Windows / PC</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Click Copy on the character above</li>
                <li>Go to roblox.com and log in</li>
                <li>Open Settings → Account Info</li>
                <li>Click "Edit" next to Display Name</li>
                <li>Clear the field and press Ctrl+V, then Save</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Mac</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Click Copy on this page</li>
                <li>Go to roblox.com and log in</li>
                <li>Open Settings → Account Info → Display Name</li>
                <li>Clear the field and press Cmd+V, then Save</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">iPhone / iPad</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Tap Copy on the tool above</li>
                <li>Open Safari and go to roblox.com (not the app)</li>
                <li>Go to Settings → Display Name → Edit</li>
                <li>Clear the field, tap Paste, then Save</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Android</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Tap Copy from the tool above</li>
                <li>Open Chrome and go to roblox.com</li>
                <li>Go to Settings → Display Name → Edit</li>
                <li>Clear the field, tap Paste, then Save</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm md:col-span-2">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Console (PlayStation / Xbox / Switch)</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Copy the character from this page on a phone or computer</li>
                <li>Open roblox.com in a browser and log into your account</li>
                <li>Go to Settings → Account Info → Display Name and edit it</li>
                <li>Paste the invisible character and save</li>
                <li>Open Roblox on your console — your blank name will now appear in games</li>
              </ul>
            </div>

          </div>

          <p className="text-xs md:text-sm text-gray-500 mt-6">
            💡 Pro tip: if the in-app paste behaves oddly, switch to the
            Roblox website in a browser — it's generally the most reliable
            place to edit your Display Name.
          </p>
        </div>
      </section>

      {/* ================= TESTED CHARACTERS TABLE ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Tested Invisible Characters For Roblox (Best → Backup)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Not every invisible character is accepted by Roblox. The options
            below have been tested and are known to work — try them in order
            if the first choice doesn't save.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Character</th>
                  <th className="px-4 py-3 text-left">Unicode</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Notes</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">ㅤ</td>
                  <td className="px-4 py-3">U+3164 — Hangul Filler</td>
                  <td className="px-4 py-3">✅ Best pick</td>
                  <td className="px-4 py-3">Shows blank on most devices</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">⠀</td>
                  <td className="px-4 py-3">U+2800 — Braille Pattern Blank</td>
                  <td className="px-4 py-3">✅ Good backup</td>
                  <td className="px-4 py-3">Use if U+3164 fails</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">ᅟ</td>
                  <td className="px-4 py-3">U+115F — Hangul Choseong Filler</td>
                  <td className="px-4 py-3">✅ Alternative</td>
                  <td className="px-4 py-3">Another solid backup option</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Why U+3164 Works Best</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed">
              U+3164 (Hangul Filler) is designed as a filler character in
              Korean text. Most systems render it as blank, giving you a clean
              empty look without the filtering issues that affect other
              invisible characters.
            </p>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm mt-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Characters To Avoid On Roblox</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed mb-2">
              Roblox actively filters zero-width characters, so pasting these
              will usually do nothing:
            </p>
            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-1">
              <li>U+200B — Zero Width Space</li>
              <li>U+200C — Zero Width Non-Joiner</li>
              <li>U+200D — Zero Width Joiner</li>
              <li>Other similar zero-width marks</li>
            </ul>
          </div>
        </div>
      </section>
      {/* ================= NEW: THE 7-DAY COOLDOWN ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            The 7-Day Cooldown —{" "}
            <span className="text-blue-600">What It Actually Means for This</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Roblox limits Display Name changes to once every 7 days, and the change itself is free
            — there's no Robux cost involved, unlike changing your actual Username. That cooldown
            applies the moment you save, so if you're not sure a character will render blank on
            your device, it's worth testing it in the preview box first rather than finding out
            after you've already used your one change for the week.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            This also means reverting isn't instant. If you set an invisible name and decide later
            the same day you want your normal name back, you'll be looking at a week's wait either
            way — the cooldown counts from your last change, not from when you're happy with the
            result.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            One thing worth planning around: if you're active in a group or community where people
            recognize you by name, a blank Display Name during that 7-day window means friends
            have to rely on your Username or Player ID to find you, since the Display Name won't
            show anything useful in search.
          </p>
        </div>
      </section>

      {/* ================= NEW: WHERE THE NAME DOESN'T FOLLOW YOU ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Where the Blank Name{" "}
            <span className="text-blue-600">Doesn't Follow You</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Display Names aren't universal across every experience on Roblox. Individual game
            developers can choose whether their experience shows Display Names at all, or falls
            back to showing the plain Username instead — and this isn't something you control from
            your account settings.
          </p>

          <div className="space-y-5">
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Older or simpler experiences</h3>
              <p className="text-sm md:text-base leading-relaxed">
                Some games built before Display Names existed, or ones that haven't updated their
                scripts, still pull your Username directly. In these, your blank name won't show —
                your regular login handle will, exactly as it always did.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Leaderboards</h3>
              <p className="text-sm md:text-base leading-relaxed">
                Most modern leaderboards show Display Name with the Username underneath in smaller
                text. That second line stays visible even when your Display Name is blank, so a
                fully anonymous leaderboard entry isn't guaranteed.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">Chat</h3>
              <p className="text-sm md:text-base leading-relaxed">
                Chat in experiences with Display Names enabled will show your blank name next to
                messages, which can genuinely look like messages appearing from nowhere. Some
                developers disable this by choice for moderation clarity.
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed mt-6">
            If the whole point is staying unidentifiable in a specific game, it's worth testing
            that exact experience first — a blank name that works perfectly on your profile page
            doesn't guarantee the same result inside every game you play.
          </p>
        </div>
      </section>

      {/* ================= NEW: MODERATION RESET BEHAVIOR ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Happens to Your Blank Name{" "}
            <span className="text-blue-600">If Your Account Gets a Warning</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            This is worth knowing even if you never plan on breaking any rules: Roblox will
            sometimes reset a Display Name back to the account's Username automatically when a
            moderation action is applied — a warning or ban — even if the name itself had nothing
            to do with why the action happened.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            In practice, this means an invisible Display Name isn't necessarily permanent in the
            way you'd expect. If something unrelated triggers a moderation flag on the account, the
            blank name can revert on its own, and you'll need to set it again once the cooldown
            allows.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            There's no way to prevent this from your end — it's part of how Roblox's moderation
            system is built, not a bug in the invisible character method itself.
          </p>
        </div>
      </section>

      {/* ================= NEW: WHY HANGUL FILLER PASSES ROBLOX'S FILTER ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Hangul Filler Specifically{" "}
            <span className="text-blue-600">Gets Past Roblox's Filter</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Roblox runs one of the strictest name-filtering systems in gaming, since a large part
            of its player base is young and the platform actively screens for inappropriate
            content. That's exactly why a plain space or an obvious zero-width character usually
            gets rejected outright — the filter is built to catch and strip whitespace-type input.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Hangul Filler works around this because of how Unicode classifies it. Rather than being
            categorized as whitespace or a formatting character — the category Roblox's filter
            watches closely — it's categorized as a letter, since it originates from the Korean
            Hangul writing system as a placeholder glyph. Roblox's validation treats it the same
            way it would treat any other letter, so it passes the check that a genuine space or a
            zero-width character wouldn't.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            That's also why this specific character is more resistant to filter updates than
            zero-width alternatives. Patching it out would mean reclassifying how the system treats
            an entire block of legitimate Unicode letters, not just blocking one code point — which
            is a bigger change than most platforms are willing to make for this alone.
          </p>
        </div>
      </section>
      {/* ================= WHY USE AN INVISIBLE NAME ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Use a Roblox Invisible Name?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-8">
            The floating name tag matters more in some Roblox experiences than others. Here's
            where a blank name actually changes how you play, not just how your profile looks:
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Hide and Seek–Style Games</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                In games like Hide and Seek or prop-hunt style experiences, your name tag floats
                above your head even when you're crouched behind an object. A blank name removes
                that giveaway — seekers have to actually spot your avatar instead of just reading
                the label above it.
              </p>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Roleplay Immersion</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                In roleplay games like Brookhaven or Bloxburg, a visible username sitting above
                your character breaks the scene the moment someone looks at it. Players building a
                character-driven story often blank their name so nothing pulls other players out
                of the roleplay.
              </p>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Avoiding Being Followed or Targeted</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                In open-world or PvP-style games, some players memorize usernames to track down
                people they've had run-ins with. A blank Display Name doesn't make you fully
                untraceable, since your Username is still searchable, but it does stop casual
                recognition at a glance.
              </p>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Building and Content Screenshots</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Builders and creators posting screenshots of their work often don't want their own
                avatar's name tag cluttering the shot. A blank name means the build stays the
                focus of the image instead of a floating username in the corner.
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed mt-8">
            One limitation worth knowing: a blank Display Name doesn't hide you from moderation,
            reports, or friends who already know your Username. It changes what shows above your
            head and in chat — not who you actually are on the platform.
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
                <span className="text-blue-600">Display Name Doesn't Save</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Try in order: U+3164 → U+2800 → U+115F</li>
                <li>Check for extra spaces or line breaks before/after the character</li>
                <li>Make sure you're editing Display Name, not Username</li>
                <li>Sign out and back in, then check your name in a game lobby</li>
                <li>Try the Roblox website in a browser if the app behaves oddly</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Character Shows As a Box or Dot</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Switch to U+2800 (Braille Pattern Blank)</li>
                <li>Try U+115F (Hangul Choseong Filler)</li>
                <li>Test each option in the preview box above until it looks blank</li>
                <li>Different devices render fonts differently — the backup characters fix most compatibility issues</li>
              </ul>
            </div>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Paste Does Nothing</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed mb-4">
              This usually means one of the following:
            </p>
            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
              <li>You copied a filtered character like U+200B (Zero Width Space)</li>
              <li>Extra spaces or hidden formatting got copied along with the character</li>
              <li>You're pasting into the Username field instead of Display Name</li>
            </ul>
            <p className="text-sm md:text-base leading-relaxed mt-4">
              Stick to the tested characters from the tool and table above to
              avoid this issue entirely.
            </p>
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
            A blank Display Name by itself is not against Roblox's rules — it's
            just a Unicode display trick, not a hack or exploit. Still, keep
            the following in mind:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-6">
            <li>Don't impersonate other players or public figures</li>
            <li>Don't use an invisible name to evade moderation or reports</li>
            <li>Don't use it to harass or mislead other users</li>
            <li>Follow Roblox's standard community guidelines at all times</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            If Roblox updates its filters and your invisible name stops
            working: try a backup character from the table above, or revert to
            a normal visible name. Contact Roblox support if the issue
            persists with your account.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            Using the same <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> characters, you can also create blank
            names for other platforms — check our Fortnite invisible
            character guide or the PUBG/BGMI and Free Fire blank name guides
            for the same Unicode trick applied elsewhere.
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Roblox Invisible Name
            </h2>

            <p className="text-base leading-relaxed">
              Quick answers to the most common questions about setting a blank
              Display Name on Roblox using invisible Unicode characters.
            </p>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Is an invisible display name allowed on Roblox?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Yes — a blank Display Name by itself is not a hack or
                  violation. Just follow Roblox's community rules and avoid
                  using it to impersonate or mislead other players.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Which invisible character should I copy for Roblox?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Start with U+3164 (Hangul Filler) — it's the most reliable
                  pick. If it doesn't save, try U+2800 (Braille Pattern Blank)
                  or U+115F (Hangul Choseong Filler) from the tool above.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Why didn't my paste work?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Most likely you used a filtered character like U+200B (Zero
                  Width Space), pasted into the wrong field, or copied extra
                  spaces along with the character. Re-copy a tested character
                  from the tool above and make sure you're editing your
                  Display Name.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>What's the difference between Display Name and Username?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Your Username is your unique login handle and stays the
                  same. Your Display Name is the friendlier name shown above
                  your avatar in games and on your profile — this is the field
                  you change to make your name appear blank.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I change it back to a normal name later?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Yes — go back to Settings → Account Info → Display Name,
                  clear the invisible character, and type your normal name.
                  Roblox limits how often you can change your Display Name
                  within a certain period, so plan changes accordingly.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Will this work on the mobile Roblox app?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  It can, but the Roblox website (in Safari or Chrome) tends to
                  be more reliable for editing your Display Name on mobile. If
                  the in-app editor behaves oddly, switch to roblox.com in your
                  browser.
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