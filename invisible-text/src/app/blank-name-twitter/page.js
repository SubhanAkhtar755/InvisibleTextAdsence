import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Blank Name For Twitter/X Copy & Paste (2026)",
  description:
    "Copy a blank name for Twitter/X easily. Use invisible Unicode characters (U+3164, U+2800, U+200B) to create an empty display name or blank tweet. Safe, simple, and updated for 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/blank-name-twitter/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Character Generator Twitter/X",
    url: "https://invisiblemsg.com/blank-name-twitter/",
    description:
      "Copy a blank name for Twitter/X easily. Use invisible Unicode characters (U+3164, U+2800, U+200B) to create an empty display name or blank tweet.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Step-by-step renaming process",
    description:
      "How to set a blank Display Name on Twitter/X using an invisible Unicode character.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Open your profile",
        text: "Open your Twitter/X profile."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Tap Edit Profile",
        text: "Tap Edit Profile."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Tap the Name field",
        text: "Tap the Name field."
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Remove the existing name",
        text: "Remove the existing name."
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Paste the invisible character",
        text: "Paste the copied invisible character."
      },
      {
        "@type": "HowToStep",
        position: 6,
        name: "Save changes",
        text: "Tap Save to apply changes."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I make a fully blank Twitter/X Display Name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Paste U+3164 (Hangul Filler) into your Display Name field and save. Your name will appear empty while remaining valid to the system."
        }
      },
      {
        "@type": "Question",
        name: "Can I make my @username (handle) blank too?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Twitter/X requires at least 4 visible characters for usernames. Only the Display Name can be made blank."
        }
      },
      {
        "@type": "Question",
        name: "Which invisible character works best for Twitter/X?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "U+3164 (Hangul Filler) has roughly a 90% success rate for Display Names. If it fails, try U+2800 (Braille Blank) as a backup."
        }
      },
      {
        "@type": "Question",
        name: "Why does my blank name show as a box on some devices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Older devices without Hangul font support may render U+3164 as a small box. Switch to U+2800, which has broader font support across devices."
        }
      },
      {
        "@type": "Question",
        name: "Can I post a completely blank tweet?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Mostly yes, using U+3164 or U+2800 in the tweet box. If a single character is rejected, try pasting 2–3 invisible characters together."
        }
      },
      {
        "@type": "Question",
        name: "Will my blank name revert on its own?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually not, but Twitter/X's spam filters can occasionally flag and revert it. If this happens, wait 24 hours and reapply using a backup character."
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
        name: "Blank Name For Twitter/X",
        item: "https://invisiblemsg.com/blank-name-twitter/"
      }
    ]
  }
];

export default function BlankNameTwitter() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Blank Name For <span className="text-blue-600">Twitter/X 2026</span>
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          A blank name on Twitter/X is popular among users who want a clean, minimalist,
          and mysterious profile look. Twitter/X normally does not allow an empty Display Name,
          but with special invisible Unicode characters, you can make your name field appear completely blank.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          On this page, you can quickly copy and paste a working blank name character for Twitter/X.
          These characters are safe, simple to use, and updated for 2026 compatibility.
        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        <span className="text-blue-600">Invisible Character Copy And Paste</span> for Twitter/X
      </h2>
      <p className="text-center text-black">
        The easiest way to get a blank display name on Twitter/X with no visible text is with a dedicated generator.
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
                  Invisible Character Generator Twitter/X
                </h2>
                <a href="#" target="-blank" aria-label="External Link" className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold">[ ]</a>
              </header>

              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview markers are not copied.
                Zero-width characters remain invisible.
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

      {/* ================= WHAT IS BLANK TWITTER NAME ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Is a Blank Twitter/X Name?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank Twitter/X name means the Display Name shows no visible text.
            Normally, when you set up a profile, your name appears in bold above your @handle.
            But with a blank name, you use hidden Unicode characters instead of normal letters.
            These characters are not visible on the screen, but X does not treat the field as empty.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            For this reason, the name field can be saved successfully, but it appears blank to anyone viewing the profile.
            People use blank names:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-4">
            <li>To create a clean and minimalist profile look</li>
            <li>To post a blank tweet</li>
            <li>To focus only on the profile picture and banner</li>
            <li>For aesthetic or themed account design</li>
            <li>To avoid extra text clutter</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            The important thing is that this is not a hack. These same characters are also used in{" "}
            <a href="/invisible-name-tiktok/" className="text-blue-600 underline hover:text-blue-500">TikTok names</a> and{" "}
            <a href="/invisible-name-discord/" className="text-blue-600 underline hover:text-blue-500">Discord formatting</a>.
          </p>
        </div>
      </section>
      {/* ================= MENTIONS, SEARCH & DISCOVERABILITY ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How a Blank Name Affects Mentions, Tagging &amp; Search
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            One thing most guides don't mention: a blank Display Name changes how other
            people find and tag you inside X, not just how your profile looks. When
            someone types <code>@</code> followed by your handle to mention you, X's
            autocomplete dropdown normally shows both your Display Name and @handle
            side by side. With a blank Display Name, that dropdown only shows the
            @handle — which makes you slightly harder to identify in a list of similar
            handles, especially for people who know you by name rather than by @handle.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            In-app search behaves the same way. X's people-search ranks results partly
            using Display Name matches. If someone searches your actual name rather
            than your exact @handle, a blank Display Name means that match no longer
            exists — your profile can effectively drop out of name-based search
            results entirely, even though a direct @handle search still finds you
            normally.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            This also extends outside X itself. When a profile is indexed by Google or
            shown as a link preview elsewhere, the Display Name is often what's pulled
            into the page title or preview card. A blank name can result in a search
            result or shared link that shows only your @handle, or in some cases a
            generic placeholder, instead of a readable name — worth considering if
            you're using the profile for anything business or brand-related rather
            than purely personal aesthetic.
          </p>
        </div>
      </section>

      {/* ================= X PREMIUM / VERIFIED ACCOUNTS ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Blank Names on X Premium / Verified Accounts
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            If you're using this on a verified (X Premium) account, a couple of details
            behave differently than on a free account. The checkmark badge is
            positioned directly after the Display Name text — with a blank name, the
            badge shifts to sit almost immediately next to your profile picture, which
            can look visually unbalanced compared to a normal name-plus-badge layout.
            This is a rendering side effect, not a bug, and doesn't affect the badge's
            verification status.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            X also applies a cooldown on how often verified accounts can change their
            Display Name within a given period, as part of its anti-impersonation
            measures for paid accounts. If you're testing multiple invisible characters
            to find one that works, be aware that repeated changes in a short window
            can trigger this cooldown, temporarily locking the Display Name field
            regardless of what character you're trying to use.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            This becomes important when a blank name attempt fails and reverts, as
            described in the troubleshooting section above — on a Premium account, that
            failed attempt may still count toward the change-frequency limit, so it's
            worth spacing out attempts rather than retrying several backup characters
            back-to-back.
          </p>
        </div>
      </section>
      {/* ================= HOW TO GET BLANK NAME ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How To Get a Blank Name On Twitter/X?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            To set a blank name on Twitter/X, it does not mean leaving the Display Name field empty.
            The platform does not allow a completely empty field. Instead, you can use an invisible
            or hidden Unicode character instead of normal text.
          </p>
          <p className="text-sm md:text-base leading-relaxed mb-6">
            The system understands this character as text, but it cannot be seen on the screen.
            For this reason, the Display Name can be saved and will appear blank.
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* LEFT COLUMN (Content) */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                <span className="text-blue-600">Step-by-step renaming process</span>
              </h3>

              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-6">
                <li>Open your Twitter/X profile</li>
                <li>Tap Edit Profile</li>
                <li>Tap the Name field</li>
                <li>Remove the existing name</li>
                <li>Paste the copied invisible character</li>
                <li>Tap Save to apply changes</li>
              </ul>

              <p className="text-sm md:text-base leading-relaxed mb-6">
                If the character is supported, the name will appear blank; otherwise, it will not work.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                <span className="text-blue-600">Why Use a Blank Twitter Name?</span>
              </h3>

              <p className="text-sm md:text-base leading-relaxed mb-4">
                People use blank names for different reasons:
              </p>

              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Minimalism: Many users want only a profile picture, with no text distraction.</li>
                <li>Privacy: A blank name reduces how easily your profile is found by searching your name.</li>
                <li>Mystery: Viewers see an empty name, making the profile more intriguing.</li>
              </ul>

              <p className="text-sm md:text-base leading-relaxed mt-6">
                This is only a styling method, not a hack.
              </p>
            </div>

            {/* RIGHT COLUMN (Image) */}
            <div className="flex justify-center md:justify-end">
              <img
                src="/invisibleText.webp"
                alt="Blank Twitter X display name"
                className="w-full max-w-md rounded shadow-md"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPATIBILITY TABLE ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Best Invisible Characters for Twitter/X (2026 Compatibility)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Not every invisible character works in every Twitter/X field. Based on 2026 testing,
            here is what works best for each section of your profile:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Twitter/X Field</th>
                  <th className="text-left p-3 border-b">Best Character</th>
                  <th className="text-left p-3 border-b">Unicode</th>
                  <th className="text-left p-3 border-b">Success Rate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Display Name</td>
                  <td className="p-3">ㅤ</td>
                  <td className="p-3">U+3164</td>
                  <td className="p-3">90%+</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Bio Section</td>
                  <td className="p-3">⠀</td>
                  <td className="p-3">U+2800</td>
                  <td className="p-3">85%+</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tweets</td>
                  <td className="p-3">​</td>
                  <td className="p-3">U+200B</td>
                  <td className="p-3">55%</td>
                </tr>
                <tr>
                  <td className="p-3">@Username (Handle)</td>
                  <td className="p-3">Not supported</td>
                  <td className="p-3">—</td>
                  <td className="p-3">0%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm md:text-base leading-relaxed mt-6">
            <strong>Recommended:</strong> Hangul Filler (U+3164) remains the most reliable choice for a blank Display Name.
            It was designed as a filler character in Korean text, so most systems render it as empty space without filtering issues.
          </p>
        </div>
      </section>

      {/* ================= WHY IT WORKS ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Twitter/X Blank Name Works?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A Twitter/X blank name works because the system does not allow a completely empty text field.
            When users paste invisible or hidden Unicode characters, the system detects them as valid text.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Twitter/X shows visible characters but does not render hidden characters on screen.
            Because of this behavior, it becomes possible to create empty-looking names, usernames, and bio formatting.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            This is the natural behavior of Unicode, not a hack.
            Some characters may be blocked after platform updates, so every method is not permanent.
          </p>
        </div>
      </section>

      {/* ================= TROUBLESHOOTING ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 text-black">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Common Issues With Blank Twitter/X Names
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-12">
            When setting a blank name on Twitter/X, users can face some common problems.
            These issues mostly happen because of Unicode character compatibility, app version,
            or platform updates. Every invisible character does not work the same on every version or device.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-10">

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Name Reverts After Saving</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                Sometimes the name is saved, but after refreshing it reverts to the previous one.
                This usually means Twitter/X's spam filters flagged the character.
                Wait 24 hours and try again with a backup character such as U+2800.
              </p>
            </div>

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Box or Symbol Appears Instead of Blank</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed">
                If a small box (□) appears instead of a blank space, the device or font does not
                properly support U+3164. Switch to U+2800 (Braille Blank), which has broader font support
                on most 2020+ devices.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Character Not Accepted / Save Button Inactive</span>
            </h3>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Sometimes the invisible character does not register when pasted, or the Save button stays inactive.
            </p>

            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed">
              <li>Old app version</li>
              <li>Invalid or blocked Unicode character</li>
              <li>Recent platform update</li>
              <li>Extra spaces or line breaks pasted with the character</li>
            </ul>

            <p className="text-sm md:text-base leading-relaxed mt-4">
              In this case, try a different supported character, clear the browser cache, or switch
              between desktop and mobile — one often accepts what the other rejects.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BLANK TWEET SECTION ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How To Post a Blank Tweet on X (2026)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            A blank Display Name makes your profile name invisible. A blank tweet is an empty post
            in your timeline. Both rely on the same invisible Unicode characters, but X applies
            different filters to each field — so a character that works for your name may not
            always work for a tweet, and vice versa.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            <span className="text-blue-600">Steps to post a blank tweet</span>
          </h3>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-6">
            <li>Copy the Hangul Filler character (ㅤ) using the tool above</li>
            <li>Open the X Post composer</li>
            <li>Paste the invisible character into the tweet field</li>
            <li>Tap Post — your tweet will appear empty</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            <strong>Tip:</strong> If one character is rejected, paste 2–3 invisible characters
            together. X sometimes accepts stacked invisible characters when a single one fails validation.
          </p>
        </div>
      </section>

      {/* ================= RESPONSIBLE USE ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Responsible Use of Blank Names on Twitter/X
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            You can use blank names or invisible characters as a styling method,
            but using them responsibly is very important. This should be used only for
            aesthetic purposes, not to mislead others or create a confusing profile.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            If you use this method, keep the following in mind:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-6">
            <li>Follow Twitter/X's community guidelines</li>
            <li>Do not use <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> for impersonation or to evade blocks and reports</li>
            <li>Do not use blank names for spam or harassment</li>
            <li>After every platform update, check whether your character is still supported</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            Remember that invisible text is a creative styling option, not a loophole or a hack.
            Misuse can lead to account restrictions.
          </p>
        </div>
      </section>

      {/* ================= NO NAME TWITTER OVERVIEW ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            No Name Twitter <span className="text-blue-600">(Quick Overview)</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            "No name Twitter" means a Display Name that appears blank.
            Normally, Twitter/X does not allow an empty Display Name field, but you can use
            invisible Unicode characters that make the name appear blank.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            Blank Display Names and blank usernames are two different things.
            A blank Display Name only makes the bold name above your handle invisible.
            A username (@handle) cannot be blank — X requires at least 4 visible characters there.
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Blank Name For Twitter/X
            </h2>

            <p className="text-base leading-relaxed">
              Here we give clear and short answers to the questions Twitter/X users usually ask,
              like blank display names, invisible names, or empty tweets. This will help you
              understand how to use blank or invisible text safely and creatively.
            </p>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I make a fully blank Twitter/X Display Name?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Yes. Paste U+3164 (Hangul Filler) into your Display Name field and save.
                  Your name will appear empty while remaining valid to the system.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I make my @username (handle) blank too?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  No. Twitter/X requires at least 4 visible characters for usernames.
                  Only the Display Name can be made blank.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Which invisible character works best for Twitter/X?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  U+3164 (Hangul Filler) has roughly a 90% success rate for Display Names.
                  If it fails, try U+2800 (Braille Blank) as a backup.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Why does my blank name show as a box on some devices?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Older devices without Hangul font support may render U+3164 as a small box.
                  Switch to U+2800, which has broader font support across devices.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I post a completely blank tweet?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Mostly yes, using U+3164 or U+2800 in the tweet box. If a single character is
                  rejected, try pasting 2–3 invisible characters together.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Will my blank name revert on its own?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-white border-t border-gray-700 pt-3">
                <p>
                  Usually not, but Twitter/X's spam filters can occasionally flag and revert it.
                  If this happens, wait 24 hours and reapply using a backup character.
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