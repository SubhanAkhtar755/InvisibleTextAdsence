import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Invisible Steam Name — Copy & Paste Blank Profile Name (2026)",
  description:
    "Copy a working invisible character for Steam and set a blank profile name on the Steam client, browser, and mobile app. Tested Unicode codes, game compatibility, updated for 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/steam-invisible-character/",
  },
};

const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Invisible Steam Name Generator",
    "url": "https://invisiblemsg.com/steam-invisible-character/",
    "description": "Copy a working invisible character for Steam and set a blank profile name on the Steam client, browser, and mobile app. Tested Unicode codes, game compatibility, updated for 2026.",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": [
      "Invisible Steam name generator",
      "Copy blank Unicode characters",
      "Supports Steam desktop, browser, mobile",
      "One-click copy",
      "Tested Unicode characters"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which character should I try first for Steam?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Start with U+3164 (Hangul Filler) — it's the most widely accepted across the Steam profile, friends list, and chat. If it reverts, try U+00A0 (No-Break Space) or U+2800 (Braille Pattern Blank) from the tool above."
        }
      },
      {
        "@type": "Question",
        "name": "Will an invisible name affect achievements, stats, or game library visibility?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Achievements, playtime, and your game library are tied to your account and Steam ID, not your display name. A blank name only changes what text shows next to your profile."
        }
      },
      {
        "@type": "Question",
        "name": "Can other users still find me with a blank name?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Your Steam ID and profile URL remain unchanged, so users can still find you through search, friends list, or direct link."
        }
      },
      {
        "@type": "Question",
        "name": "Why does my name show as a box in some games but blank on my Steam profile?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "This is a font-rendering issue specific to that game's UI — Steam itself displays the name as blank, but the game's font may not support that particular Unicode character. Trying U+00A0 or U+2800 sometimes resolves it, depending on the game's engine."
        }
      },
      {
        "@type": "Question",
        "name": "How do I go back to a normal name?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Open Edit Profile from the client, browser, or mobile app, clear the Profile Name field, and type your regular name. The change applies immediately across Steam."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://invisiblemsg.com/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Invisible Steam Name",
        "item": "https://invisiblemsg.com/steam-invisible-character/"
      }
    ]
  }
]


export default function SteamInvisibleName() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Invisible <span className="text-blue-600">Steam Name (2026)</span>
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          Steam won't let you save a profile name made of regular spaces — it
          gets rejected or trimmed automatically. But a few Unicode "filler"
          characters render as nothing while Steam still accepts them as a
          valid name, giving you that clean, nameless profile look in your
          friends list, chats, and game overlays.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          Copy a tested invisible character below, preview it to confirm it
          looks blank, then paste it into your Steam profile name — whether
          you're using the desktop client, Steam in a browser, or the mobile
          app. Updated for 2026.
        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        <span className="text-blue-600">Invisible Character Copy And Paste</span> for Steam
      </h2>
      <p className="text-center text-black">
        The fastest way to get a blank Steam profile name is with a dedicated invisible character generator.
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
                  Invisible Character Generator For Steam
                </h2>
                <a href="#" target="-blank" aria-label="External Link" className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold">[ ]</a>
              </header>

              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview markers are not copied.
                Hangul Filler and similar characters remain invisible once pasted into your Steam profile name.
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

      {/* ================= WHAT IS AN INVISIBLE STEAM NAME ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Is an Invisible Steam Name?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            An invisible Steam name is a profile name set to a Unicode
            character — most commonly the Hangul Filler (U+3164) — that has no
            visible shape in most fonts. Steam treats it as a normal,
            non-empty name, so the change saves successfully, but your profile
            name appears blank to anyone viewing it.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            This is purely a display trick at the profile-name level. For the
            broader idea of how invisible Unicode characters work and where
            else they're used, see our <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> guide. The rest of this
            page focuses on what's specific to Steam: how to edit your name
            across the client, browser, and mobile app, and how blank names
            behave across different Steam surfaces and games.
          </p>
        </div>
      </section>

      {/* ================= THREE WAYS TO EDIT ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Three Ways To Set a Blank Steam Name
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-10">
            Steam profile names can be edited from three places, and the
            invisible character behaves slightly differently in each one.
            Start with the Hangul Filler (U+3164) in any of these.
          </p>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Steam Client (Desktop)</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Open the Steam client and log in</li>
                <li>Click your profile name in the top-right corner</li>
                <li>Select "Profile" from the dropdown</li>
                <li>Click "Edit Profile"</li>
                <li>Clear the Profile Name field and paste the character</li>
                <li>Click "Save Changes"</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Steam In Browser</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Open steamcommunity.com and sign in</li>
                <li>Go to your profile via the dropdown menu</li>
                <li>Click "Edit Profile"</li>
                <li>Find the Profile Name field near the top</li>
                <li>Paste the invisible character (Hangul Filler recommended)</li>
                <li>Save, then refresh to verify</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Steam Mobile App</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Open the Steam app and sign in</li>
                <li>Tap your avatar in the bottom navigation</li>
                <li>Select "View Profile", then "Edit Profile"</li>
                <li>Clear the Profile Name field</li>
                <li>Long-press and paste the invisible character</li>
                <li>Save and check how it displays on your profile</li>
              </ul>
            </div>

          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Tip: Test Before You Commit</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed">
              If you can, try the invisible character on an alt account first,
              or paste it temporarily and check how it looks before relying on
              it for your main profile. Use plain-text paste (Ctrl+Shift+V or
              paste-and-match-style where available) to avoid pasting hidden
              formatting along with the character.
            </p>
          </div>
        </div>
      </section>

      {/* ================= TESTED CHARACTERS ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Best Invisible Characters For Steam Names
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Character</th>
                  <th className="px-4 py-3 text-left">Unicode</th>
                  <th className="px-4 py-3 text-left">Recommendation</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">ㅤ</td>
                  <td className="px-4 py-3">U+3164 — Hangul Filler</td>
                  <td className="px-4 py-3">Start here — most widely accepted across Steam surfaces</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">&nbsp;</td>
                  <td className="px-4 py-3">U+00A0 — No-Break Space</td>
                  <td className="px-4 py-3">Good backup, especially strong in Steam chat</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">⠀</td>
                  <td className="px-4 py-3">U+2800 — Braille Pattern Blank</td>
                  <td className="px-4 py-3">Second backup if the above get rejected or reverted</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs md:text-sm text-gray-500 mt-4">
            Avoid U+200B (Zero-Width Space) and other zero-width marks — Steam's
            input validation tends to strip these, so the field can revert to
            empty or get rejected.
          </p>
        </div>
      </section>

      {/* ================= STEAM CONTEXT COMPATIBILITY ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Where Blank Names Show Up On Steam
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Once your profile name is set to an invisible character, it
            carries over to most places your name normally appears — though
            some surfaces are more consistent than others.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded overflow-hidden">
              <thead className="bg-blue-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Steam Surface</th>
                  <th className="px-4 py-3 text-left">Typical Behavior</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">Profile page</td>
                  <td className="px-4 py-3">Most consistent — name area appears blank</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">Friends list</td>
                  <td className="px-4 py-3">Usually shows a blank entry in place of your name</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-medium">Steam chat</td>
                  <td className="px-4 py-3">Generally preserved, though some clients normalize whitespace-like characters</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="px-4 py-3 font-medium">Game overlay (Shift+Tab)</td>
                  <td className="px-4 py-3">Depends on the game's font rendering — can occasionally show a placeholder box</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Community pages & Workshop comments</td>
                  <td className="px-4 py-3">Usually displays consistently with your profile page</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= GAME-SPECIFIC COMPATIBILITY ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Does It Work In Your Games?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            An invisible Steam name doesn't change your Steam ID, so it never
            breaks matchmaking or login. Whether the name itself renders as
            blank in-game depends on how that game's engine displays player
            names.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Generally Good Support</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li><strong>Source Engine games</strong> (CS2, TF2, older Source titles) — Unicode handling is generally reliable</li>
                <li><strong>Dota 2</strong> — most invisible characters display as expected in lobbies and chat</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Variable Support</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li><strong>Unity / Unreal Engine games</strong> — support depends entirely on how each developer built the font/UI system</li>
                <li><strong>SteamVR titles</strong> — varies by headset and the specific game's UI</li>
              </ul>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed mt-6">
            If a specific game shows a small box or placeholder symbol instead
            of blank space, that's a font-rendering limitation in that game —
            switching to U+00A0 or U+2800 sometimes helps, but not always.
          </p>
        </div>
      </section>

      {/* ================= STEAM ID REASSURANCE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Your Steam ID and Profile URL Stay The Same
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Setting an invisible profile name only changes the display label —
            it does not touch your underlying Steam ID, account, or custom
            profile URL.
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
            <li>Friends can still find you via friend lists, recent players, and direct profile links</li>
            <li>Trading, the Community Market, and inventory are tied to your Steam ID, not your display name</li>
            <li>Search by your custom URL or Steam ID continues to work normally</li>
            <li>You can revert at any time by editing the Profile Name field back to regular text</li>
          </ul>
        </div>
      </section>
      {/* ================= NEW: REAL NAME VS PROFILE NAME ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            "Real Name" Is a Separate Field —{" "}
            <span className="text-blue-600">And You Can Blank That Too</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Most guides only talk about the Profile Name — the one that shows in your friends list
            and in-game — but Steam profiles also have an optional Real Name field, found just below
            Profile Name in Edit Profile. It's meant for your actual first and last name, and unlike
            Profile Name, it's blank by default until you fill it in.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            If you've already added a Real Name at some point and want it gone, clearing the field
            entirely works fine — Steam allows a genuinely empty Real Name field, no invisible
            character needed. Where the invisible character trick matters is if you want something
            to occupy that space without leaving it obviously empty, for example when a profile
            layout or theme expects text there.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            One distinction worth knowing: unlike Profile Name, Real Name doesn't show in the
            friends list, chat, or game overlays — it only appears on your profile page itself. So
            blanking it has a much smaller visible effect than blanking your actual Profile Name.
          </p>
        </div>
      </section>

      {/* ================= NEW: CUSTOM URL LIMITATION ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            One Thing That Won't Go Blank —{" "}
            <span className="text-blue-600">Your Custom URL</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            It's a common assumption that if the Profile Name can be blanked, the custom profile URL
            (the steamcommunity.com/id/yourname link) can be too. It can't — Steam validates custom
            URLs differently from Profile Name and requires standard readable characters. Pasting an
            invisible character into that field just gets rejected outright.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            In practice this means your profile link will always contain your actual chosen ID, even
            if the name displayed on the page itself is completely blank. If full anonymity matters
            to you, it's worth checking what your custom URL reveals, since that part of your profile
            stays readable regardless of what you do with Profile Name.
          </p>
        </div>
      </section>

      {/* ================= NEW: STEAM GROUPS BEHAVE DIFFERENTLY ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Steam Groups Use a{" "}
            <span className="text-blue-600">Different Validation System</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            If you manage a Steam Group — for a clan, community, or trading group — the name field
            there is handled by a separate system from personal profile names, and it doesn't always
            accept the same characters. A character that saves cleanly as your Profile Name can get
            rejected or show a fallback symbol when used as a Group Name.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            This comes up most often when a group name you want is already taken. Adding an invisible
            character can technically produce a "new" unique name that passes the availability check,
            but it's worth testing in the Group creation or edit screen directly rather than assuming
            whatever worked on your profile will carry over.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            Group tags (the short bracketed identifier shown next to a member's name) follow yet
            another set of rules and tend to be stricter about length and character type than either
            Profile Name or Group Name.
          </p>
        </div>
      </section>

      {/* ================= NEW: RENAME COOLDOWN / RATE LIMITING ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            If Steam Suddenly Won't Let You{" "}
            <span className="text-blue-600">Change Your Name Again</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            There's no long-term cooldown on Profile Name changes the way some games enforce weekly
            limits — you can generally change it as often as you like. But if you're testing several
            different invisible characters back to back to find one that works, Steam's rate limiting
            can kick in after a handful of rapid changes in a short window.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            When that happens, the edit either silently fails to save or shows an error, and it
            usually clears itself within a few minutes rather than requiring any real waiting period.
            It's not a penalty tied to invisible characters specifically — the same limit applies to
            anyone changing their name repeatedly for any reason.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            If you're testing multiple characters from the table above to see which one renders best,
            it's worth spacing out your attempts by a minute or two rather than pasting and saving
            each option back to back.
          </p>
        </div>
      </section>
      {/* ================= TROUBLESHOOTING ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Troubleshooting Steam-Specific Issues
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Name Reverts After Saving</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Try U+3164 first, then U+00A0, then U+2800</li>
                <li>Clear Steam client cache (or browser cache if using the web) and try again</li>
                <li>Restart the Steam client completely before retrying</li>
              </ul>
            </div>

            <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Box or Symbol In Game Overlay</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Switch to U+00A0 or U+2800, which have broader font support</li>
                <li>This is usually a per-game rendering limit, not something the character choice can fully fix</li>
              </ul>
            </div>
          </div>

          <div className="bg-white border rounded border-[#4ADE80] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Mobile App Won't Accept Or Show The Change</span>
            </h3>
            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
              <li>Force close and reopen the Steam mobile app</li>
              <li>Make sure the app is updated to the latest version</li>
              <li>If it still doesn't stick, set the name from the desktop client or steamcommunity.com instead — it syncs to mobile automatically</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= ESPORTS / STREAMING NOTE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            A Note For Streamers and Competitive Players
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank profile name can look clean for content creation and
            personal branding, but consider these before applying it to your
            main competitive account:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
            <li>Tournament organizers may require a visible, identifiable name for matches</li>
            <li>Teammates relying on voice or text callouts by name may find a blank name confusing mid-game</li>
            <li>If you stream, viewers may find it harder to recognize you across overlays, chat bots, or clips that reference your name</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed mt-4">
            For these cases, a short visible tag combined with an invisible
            character (e.g. a single recognizable letter) can be a middle
            ground — clean-looking but still identifiable.
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Invisible Steam Name
            </h2>

            <p className="text-base leading-relaxed">
              Common questions about setting a blank Steam profile name and
              how it behaves across the client, browser, and mobile app.
            </p>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Which character should I try first for Steam?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Start with U+3164 (Hangul Filler) — it's the most widely
                  accepted across the Steam profile, friends list, and chat.
                  If it reverts, try U+00A0 (No-Break Space) or U+2800
                  (Braille Pattern Blank) from the tool above.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Will an invisible name affect achievements, stats, or game library visibility?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  No. Achievements, playtime, and your game library are tied to
                  your account and Steam ID, not your display name. A blank
                  name only changes what text shows next to your profile.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can other users still find me with a blank name?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Yes. Your Steam ID and custom profile URL don't change, so
                  friends can still reach your profile through friend lists,
                  recent players, search, or a direct link.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Why does my name show as a box in some games but blank on my Steam profile?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  This is a font-rendering issue specific to that game's UI —
                  Steam itself displays the name as blank, but the game's font
                  may not support that particular Unicode character. Trying
                  U+00A0 or U+2800 sometimes resolves it, depending on the
                  game's engine.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>How do I go back to a normal visible name?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Open Edit Profile from the client, browser, or mobile app,
                  clear the Profile Name field, and type your regular name.
                  The change applies immediately across Steam.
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