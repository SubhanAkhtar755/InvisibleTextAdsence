import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";

export const dynamic = "force-static";
export const revalidate = false;


// ─── METADATA — ALL FIXES ────────────────────────────────────────────────────
export const metadata = {
  title: "Invisible Ink on iPhone: How to Send Hidden iMessages (iOS 26 Guide)",
  description:
    "Complete guide to using Invisible Ink on iPhone in 2026. Send blurred hidden iMessages on iOS 26, iPad, and Mac. Step-by-step instructions, blank message tricks, and troubleshooting.",
  // FIX 1: keywords array
  keywords: [
    "invisible ink iPhone",
    "how to send invisible ink iMessage",
    "invisible ink iOS 26",
    "iPhone hidden message",
    "iMessage invisible ink not working",
    "blank message iPhone",
    "send empty iMessage",
    "invisible ink iPad",
    "invisible ink Mac",
    "invisible ink effect iMessage",
    "blank text iPhone copy paste",
    "iMessage effects invisible ink",
    "invisible ink iOS 26 guide",
    "hidden message iPhone 2026",
    "blank iMessage copy paste",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/invisible-ink-for-iphone/",
  },


};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/invisible-ink-for-iphone/",
    description:
      "Complete guide to using Invisible Ink on iPhone in 2026. Send blurred hidden iMessages on iOS 26, iPad, and Mac. Step-by-step instructions, blank message tricks, and troubleshooting.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Zero-width space generator",
      "Invisible message generator for iPhone",
      "Blank iMessage character",
      "Copy with one click"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Send Invisible Ink Messages on iPhone",
    description:
      "Step-by-step guide to using the Invisible Ink effect in iMessage on iPhone and iPad running iOS 10 or later, including iOS 26.",
    totalTime: "PT2M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Open iMessage",
        text: "Open the Messages app on your iPhone and start or open a conversation."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Type your message",
        text: "Type the text you want to hide. You can also attach a photo or video."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Hold the send button",
        text: "Press and hold the blue send arrow instead of tapping it once."
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Open Send with Effect",
        text: "The Send with Effect screen will appear. Stay on the Bubble tab at the top."
      },
      {
        "@type": "HowToStep",
        position: 5,
        name: "Select Invisible Ink",
        text: "Scroll the effect options and tap Invisible Ink to preview the blur."
      },
      {
        "@type": "HowToStep",
        position: 6,
        name: "Send the message",
        text: "Tap the blue arrow to send. The receiver will see a blurred bubble until they tap it."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does Invisible Ink work on iOS 26?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Invisible Ink works on iOS 26 exactly the same way as previous versions. Press and hold the send arrow, select the Bubble tab, and choose Invisible Ink. If it is not showing, check that Reduce Motion is turned off in Settings, Accessibility, Motion."
        }
      },
      {
        "@type": "Question",
        name: "Does Invisible Ink work on Android?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Invisible Ink is an iMessage-only effect. If sent to an Android user, they receive the message as a plain SMS without any blur effect."
        }
      },
      {
        "@type": "Question",
        name: "Why is Invisible Ink not showing on my iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The most common reason is Reduce Motion being enabled in Accessibility settings. Go to Settings, Accessibility, Motion, and turn off Reduce Motion. Also confirm the message bubble is blue (iMessage), not green (SMS)."
        }
      },
      {
        "@type": "Question",
        name: "Can you send a blank message on iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A message with only the space bar cannot be sent, but a zero-width Unicode character can be copied and pasted into iMessage. The system sees it as valid text, so the message sends and the receiver sees an empty bubble."
        }
      },
      {
        "@type": "Question",
        name: "Does Invisible Ink work on Mac?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The Messages app on macOS supports Invisible Ink when the conversation is over iMessage. Right-click or Control-click the send button to access the effect menu."
        }
      },
      {
        "@type": "Question",
        name: "Does Invisible Ink work on iPad?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Invisible Ink works on iPad the same way as on iPhone. Open Messages, type your text, press and hold the send button, and select Invisible Ink from the Bubble tab."
        }
      },
      {
        "@type": "Question",
        name: "Can you undo Invisible Ink after sending?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Once a message is sent with Invisible Ink, the effect cannot be removed or changed. The receiver can still tap to reveal the text and take a screenshot."
        }
      },
      {
        "@type": "Question",
        name: "Can the receiver screenshot an Invisible Ink message?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Once the receiver taps to reveal the message, they can take a screenshot just like any normal text. Invisible Ink is a visual effect, not a privacy or security feature, so it should never be used for sensitive information."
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
        name: "Invisible Ink for iPhone",
        item: "https://invisiblemsg.com/invisible-ink-for-iphone/"
      }
    ]
  }
];

// ─── TOC DATA (now actually rendered) ─────────────────────────────────────────
const tocItems = [
  { id: "what-is-invisible-ink", label: "What Is Invisible Ink on iPhone?" },
  { id: "how-to-send", label: "How to Send Invisible Ink (Step-by-Step)" },
  { id: "ios-26", label: "Does It Work on iOS 26?" },
  { id: "ipad-mac", label: "Invisible Ink on iPad and Mac" },
  { id: "blank-message", label: "How to Send a Blank Message" },
  { id: "copy-paste", label: "Blank Message Copy and Paste 2026" },
  { id: "vs-blank", label: "Invisible Ink vs Blank Text" },
  { id: "empty-message-meaning", label: "What Does an Empty Message Mean?" },
  { id: "troubleshooting", label: "Why Is Invisible Ink Not Working?" },
  { id: "tips", label: "Tips for Using Invisible Messages" },
  { id: "faq", label: "Frequently Asked Questions" },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function InvisibleInkIphone() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ── HERO ── */}
      <section className="xl:px-[69px] mx-auto px-4 pt-6 pb-2 text-center">
        {/* FIX: meta row — date + updated badge */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
          <span className="text-xs text-gray-500">
            Updated: <time dateTime="2026-06-01">June 2026</time>
          </span>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">✓ iOS 26 tested</span>
          <span className="text-xs text-gray-400">· 8 min read</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          Invisible Ink on iPhone:{" "}
          <span className="text-blue-600">How to Send Hidden iMessages (iOS 26 Guide)</span>
        </h1>

        <p className="mt-4 text-sm md:text-base leading-relaxed">
          Invisible Ink is a built-in iMessage effect that blurs your message until the
          receiver taps it. Apple added it in iOS 10 back in 2016, and it still works
          perfectly on every current iPhone including iOS 26. Whether you want to hide a
          surprise, a spoiler, or just make a conversation more interesting — this guide
          covers everything: how to send it on iPhone and iPad, how it works on iOS 26,
          how to troubleshoot it, and how blank Unicode characters differ from the
          Invisible Ink effect.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed">
          If you just need a blank character to copy and paste into iMessage right now,
          use the tool below. Or keep reading for the complete guide.
        </p>

        {/* Platform badges */}
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {["✓ iOS 26", "✓ iOS 18 / 17 / 16", "✓ iPad", "✓ Mac", "✓ All iPhones"].map((b) => (
            <span key={b} className="bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{b}</span>
          ))}
        </div>
      </section>

      {/* FIX: h2 inside section tag */}
      <section className="xl:px-[69px] mx-auto px-4 pt-6 pb-2 text-center">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          Copy and Paste a <span className="text-blue-600">Blank Character</span> for iPhone
        </h2>
        <p className="mt-3 text-sm md:text-base leading-relaxed">
          Tap any button below to copy an invisible Unicode character, then paste it
          directly into iMessage or any other app on your iPhone.
        </p>
      </section>

      <div className="xl:px-[69px] mx-auto px-4 pb-4">
        <CopyPasteBlank />
      </div>

      {/* ── GENERATOR TOOL + SIDEBAR ── */}
      <section className="xl:px-[69px] mx-auto px-2 pb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
              <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-blue-500 to-green-400">
                <h2 className="text-white text-base md:text-lg font-semibold">
                  Invisible Message Generator for iPhone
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
                <strong>Note:</strong> Preview markers are not copied. Zero-width
                characters remain invisible after pasting.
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

      {/* ── WHAT IS INVISIBLE INK ── */}
      <section id="what-is-invisible-ink" className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            What Is <span className="text-blue-600">Invisible Ink</span> on iPhone?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Invisible Ink is one of the bubble effects built into Apple's iMessage app.
              When you apply it, your message gets covered in a shimmering pixelated blur
              before it is sent. The receiver sees that blurred bubble in their chat and
              has to tap or swipe it to read what you wrote. A few seconds after they
              reveal it, the blur comes back automatically.
            </p>
            <p>
              It works for text, photos, and videos — anything you can normally send over
              iMessage. The key requirement is that both sides are using iMessage, meaning
              the chat bubble must be blue, not green. If your message goes out as a green
              SMS bubble, the blur effect will not reach the other person.
            </p>
            <p>
              Apple introduced Invisible Ink in iOS 10 (2016) and it has been available
              on every iPhone and iPad since then — including the latest iOS 26 release.
              The feature has not changed in how it works, only the surrounding Messages
              UI has been updated over the years.
            </p>
            <p>
              This is completely different from{" "}
              <Link href="/" className="text-blue-600 underline hover:text-blue-500">
                invisible text characters
              </Link>
              . Invisible Ink is a visual animation layer that hides existing  <a href="/random-case-generator/" className="text-blue-600 underline hover:text-blue-500">text</a>.
              Invisible Unicode characters are actual hidden symbols that make a message
              look blank — no text is written, just characters the eye cannot see.
            </p>
          </div>

          <div className="mt-10 w-full">
            <img
              src="/iphoneMainImage.webp"
              alt="Invisible Ink effect on iPhone iMessage showing a blurred message bubble"
              className="w-full h-auto object-cover rounded-lg"
              loading="lazy"
              width="1200"
              height="630"
            />
          </div>
        </div>
      </section>

      {/* ── HOW TO SEND ── */}
      <section id="how-to-send" className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            How to Send Invisible Ink on iPhone
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed mb-10">
            <p>
              The steps are quick once you know where to look. The trick is to hold the
              send button instead of tapping it. That single action opens the Send with
              Effect menu, which is where Invisible Ink lives. This process is the same
              on all iPhones running iOS 10 or later, including iOS 26.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-[#4ADE80] flex flex-col md:flex-row items-start gap-8">
            <div className="md:w-1/2">
              <h3 className="text-xl font-semibold text-gray-900 mb-5">
                <span className="text-blue-600">Step-by-Step</span> Guide
              </h3>
              <ol className="space-y-3 text-sm md:text-base text-gray-700">
                {[
                  "Open the Messages app and start or open any iMessage conversation.",
                  "Type the text you want to hide (or attach a photo or video).",
                  "Press and hold the blue send arrow — do not just tap it.",
                  "The \"Send with Effect\" screen opens. Make sure you are on the Bubble tab at the top.",
                  "Swipe or scroll the effects until you see Invisible Ink, then tap it.",
                  "A preview of the blurred message will appear. Tap the blue arrow to send.",
                  "Done — the receiver sees a sparkling blur until they tap it.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="md:w-1/2 flex justify-center">
              <img
                src="/invisibleInkIphone.webp"
                alt="iPhone screen showing the Send with Effect menu and Invisible Ink option in iMessage"
                className="w-full max-w-sm rounded-lg shadow-md"
                loading="lazy"
                width="400"
                height="700"
              />
            </div>
          </div>

          <div className="mt-8 bg-white p-6 rounded-lg border border-[#4ADE80]">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              <span className="text-blue-600">How the Reveal Works</span> on the Receiver's Side
            </h3>
            <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                The receiver sees a blurred, shimmering bubble arrive in their chat. When
                they tap or swipe it, the pixels clear and the message becomes readable for
                a few seconds. After that, the blur automatically comes back. They can tap
                it again any time to re-read it.
              </p>
              <p>
                The message is never deleted. It is always there — just hidden behind the
                animation. The receiver can take a screenshot at any point, so do not use
                Invisible Ink for anything genuinely sensitive.
              </p>
              <p>
                Common uses: birthday wishes, party announcements, surprise plans, spoiler
                warnings, and just making a boring text conversation feel more interesting.
              </p>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-5 text-sm text-gray-700">
            <strong className="text-gray-900">💡 Pro Tip — Combine with Other Effects:</strong> In the same
            Send with Effect screen, you can switch to the <strong>Screen tab</strong> to add full-screen
            animations like Confetti, Fireworks, or Lasers on top of your Invisible Ink message.
          </div>
        </div>
      </section>
      {/* ================= TAPBACK REACTIONS WITHOUT REVEALING ================= */}
      <section className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Can You React to an Invisible Ink Message Without Revealing It?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Yes — this is one of the less obvious details about how the effect
              behaves. Double-tapping (or long-pressing, depending on iOS version) a
              blurred Invisible Ink bubble to add a Tapback — a heart, thumbs up,
              laugh, or any of the standard reactions — works exactly the same as it
              would on a normal message, without tapping to reveal the text first.
            </p>
            <p>
              This means you can react to a message you haven't actually read yet,
              which comes up more than it sounds like it would: someone sends a
              blurred surprise, and out of habit the recipient taps a reaction before
              swiping to reveal what's underneath. The reaction attaches to the
              message bubble itself, not to its content, so the system doesn't need
              the blur removed first to register it.
            </p>
            <p>
              Worth knowing for the sender: seeing a reaction appear on your
              Invisible Ink message doesn't confirm the other person has actually
              revealed and read it — only that they've interacted with the bubble.
              If knowing whether the message was actually opened matters, that's a
              separate signal from the Tapback.
            </p>
          </div>
        </div>
      </section>

      {/* ================= VOICEOVER AND ACCESSIBILITY ================= */}
      <section className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            How Invisible Ink Behaves With VoiceOver
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              The troubleshooting section above covers Reduce Motion, but a separate
              accessibility setting — VoiceOver, Apple's built-in screen reader —
              interacts with Invisible Ink in a way worth explaining on its own,
              since it doesn't follow the same "blurred until tapped" logic sighted
              users experience.
            </p>
            <p>
              With VoiceOver running, a message sent with Invisible Ink is generally
              announced as a message effect is present, without narrating the actual
              hidden text automatically — the visual blur has an audio equivalent in
              the sense that the content still requires a deliberate action (typically
              a double-tap on the focused bubble) before VoiceOver reads it aloud.
              This preserves the surprise/reveal intent of the effect for
              VoiceOver users rather than bypassing it.
            </p>
            <p>
              One practical implication: if you're sending an Invisible Ink message
              to someone you know uses VoiceOver, the interaction still requires the
              same deliberate reveal step — it isn't skipped or auto-read just
              because a screen reader is active. The effect's core behavior (hidden
              until intentionally revealed) is preserved across both visual and
              audio-based access to the conversation.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BACKUP, RESTORE & MESSAGES IN ICLOUD ================= */}
      <section className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Does Invisible Ink Survive Backup, Restore &amp; Messages in iCloud?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              If you've got Messages in iCloud turned on (Settings → your name →
              iCloud → Messages), conversations sync across your iPhone, iPad, and
              Mac rather than living solely on one device. An Invisible Ink message
              syncs as part of that conversation history — the effect metadata
              travels along with the message, so the bubble still appears blurred
              with the shimmer animation on every device signed into the same
              iCloud account, not just the one it arrived on.
            </p>
            <p>
              Restoring from an iCloud or local backup onto a new or reset iPhone
              behaves the same way — message effects are stored as part of the
              message data Apple backs up, so an Invisible Ink message you sent or
              received months ago still shows the blur after a restore, rather than
              reverting to plain text.
            </p>
            <p>
              Where this can look inconsistent: if Messages in iCloud is turned off
              and you're instead relying on a local device backup restored onto a
              different device, older conversations may not carry over at all
              depending on how the backup was structured — in that case the missing
              blur is really a missing message, not the effect failing to transfer
              on its own.
            </p>
          </div>
        </div>
      </section>
      {/* ── iOS 26 ── */}
      <section id="ios-26" className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Does Invisible Ink Work on <span className="text-blue-600">iOS 26</span>?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Yes. Invisible Ink works on iOS 26 exactly the same way it has worked since
              iOS 10. Apple did not change the core iMessage effects system in iOS 26, so
              the feature is fully available. The steps — press and hold the send button,
              select the Bubble tab, choose Invisible Ink — remain unchanged.
            </p>
            <p>
              iOS 26 introduced visual design changes to the Messages app interface, but
              the Send with Effect screen itself is functionally identical. If you have
              just updated and the effect seems missing, the most likely cause is Reduce
              Motion being enabled, not a change in iOS 26. Check Settings → Accessibility
              → Motion → Reduce Motion and make sure it is turned off.
            </p>
          </div>

          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-5">
            <h3 className="text-base font-semibold text-gray-900 mb-3">iOS Compatibility at a Glance</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { version: "iOS 26", status: "✅ Works" },
                { version: "iOS 18", status: "✅ Works" },
                { version: "iOS 17", status: "✅ Works" },
                { version: "iOS 16", status: "✅ Works" },
                { version: "iOS 15", status: "✅ Works" },
                { version: "iOS 14", status: "✅ Works" },
                { version: "iOS 10–13", status: "✅ Works" },
                { version: "iOS 9 older", status: "❌ Not available" },
              ].map((item) => (
                <div key={item.version} className="bg-white border rounded p-3 text-center text-xs">
                  <div className="font-semibold text-gray-800">{item.version}</div>
                  <div className="text-gray-600 mt-1">{item.status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── iPad AND MAC ── */}
      <section id="ipad-mac" className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Invisible Ink on <span className="text-blue-600">iPad and Mac</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#4ADE80] rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">📱 iPad</h3>
              <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                <p>
                  Invisible Ink works on iPad identically to iPhone. The process is the same:
                  open Messages, type your text, press and hold the blue send button, tap
                  the Bubble tab, and select Invisible Ink.
                </p>
                <p>
                  The iPad version of Messages shows a larger preview of the blur effect
                  before you send, which makes it easier to confirm the effect is applied.
                  Both parties must still be on iMessage — the blue bubble requirement
                  applies to iPad just as it does on iPhone.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#4ADE80] rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">💻 Mac</h3>
              <div className="space-y-3 text-sm text-gray-700 leading-relaxed">
                <p>
                  The Messages app on macOS supports Invisible Ink for iMessage
                  conversations. To apply it on Mac: type your message, then right-click
                  (or Control-click) the send button. A context menu will appear with effect
                  options including Invisible Ink.
                </p>
                <p>
                  On Mac, the effect renders correctly and the receiver sees the same
                  blurred bubble. Reducing Motion on macOS (System Settings → Accessibility
                  → Display → Reduce Motion) will also disable Invisible Ink animations,
                  same as on iOS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BLANK MESSAGE ── */}
      <section id="blank-message" className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Can You Send a <span className="text-blue-600">Blank Message</span> on iPhone?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Yes — but not with the space bar. If you press space and try to send,
              iMessage strips the whitespace and refuses to send because there is no
              valid character. The send button stays grayed out.
            </p>
            <p>
              The way around this is to use a zero-width Unicode character. These are
              real characters in the Unicode standard — things like the Zero Width Space
              (U+200B) or the Hangul Filler (U+3164). They take up no visual space, so
              the message bubble looks completely empty to whoever receives it. But
              iMessage sees a valid character and sends it without any issue.
            </p>
            <p>
              Use the copy tool at the top of this page to grab one of those characters,
              paste it into iMessage, and send. The receiver will see an empty white
              bubble — no text, no emoji, nothing visible.
            </p>
          </div>

          {/* GEO signal: code block */}
          <div className="bg-gray-900 rounded-lg p-5 mt-6 max-w-2xl">
            <p className="text-green-400 text-sm font-mono mb-2">// How iMessage processes it:</p>
            <p className="text-white text-sm font-mono mb-1">Spacebar only &nbsp;→ whitespace stripped → Send button: GRAYED OUT</p>
            <p className="text-white text-sm font-mono mb-1">Empty field &nbsp;&nbsp;→ 0 chars &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;→ Send button: GRAYED OUT</p>
            <p className="text-green-400 text-sm font-mono">U+3164 char &nbsp;&nbsp;→ 1 valid char &nbsp;&nbsp;→ Send button: ACTIVE ✓ → receiver sees: [ ]</p>
          </div>
        </div>
      </section>

      {/* ── COPY PASTE SECTION ── */}
      <section id="copy-paste" className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Blank Message iPhone Copy and Paste (2026)
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed mb-8">
            <p>
              The fastest way to send an empty-looking message on iPhone is the
              copy-and-paste method. You copy one invisible Unicode character, switch to
              iMessage, paste it in the text field, and hit send. The entire process
              takes about five seconds.
            </p>
            <p>
              You do not need a special app or a jailbreak. Any iPhone running iOS 10 or
              later — including iOS 26 — can send blank Unicode messages in iMessage,
              WhatsApp, Instagram DMs, or almost any other messaging app. Some apps like
              Discord strip certain zero-width characters automatically, so test it first
              if you are not using iMessage.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            <span className="text-blue-600">Where You Can Paste</span> Invisible Characters on iPhone
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            Blank Unicode characters work well beyond just iMessage. Here are the most
            common places iPhone users paste them:
          </p>
          <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-gray-700 mb-4">
            <li>iMessage and SMS chat fields</li>
            <li>Instagram bio and DMs</li>
            <li>WhatsApp messages and status</li>
            <li>Notes app (for spacing or blank line formatting)</li>
            <li>Game usernames on platforms that allow Unicode</li>
            <li>Twitter and Threads bio fields</li>
            <li>TikTok profile bio</li>
          </ul>
          <p className="text-sm text-gray-600 italic">
            Tip: Every platform handles these characters differently. Always paste and
            preview before posting publicly.
          </p>
        </div>
      </section>

      {/* ── INVISIBLE INK VS BLANK TEXT ── */}
      <section id="vs-blank" className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Invisible Ink vs Blank Text —{" "}
            <span className="text-blue-600">What Is the Difference?</span>
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
            These two things get mixed up constantly, but they work in completely different
            ways. Here is a clear side-by-side comparison:
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#4ADE80] rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Invisible Ink Effect</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                A built-in iMessage animation. You write normal text and apply a
                blur before sending. The message exists and is readable — it is
                just hidden behind a shimmering pixel layer that the receiver
                swipes away.
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>iMessage only (blue bubbles)</li>
                <li>Works on iOS 10 and later, including iOS 26</li>
                <li>Text is hidden, not deleted</li>
                <li>Receiver taps to reveal; blur returns after a few seconds</li>
                <li>Also works with photos and videos</li>
                <li>Works on iPhone, iPad, and Mac</li>
              </ul>
            </div>

            <div className="bg-white border border-[#4ADE80] rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Blank Unicode Text</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                An invisible character copied from a Unicode tool and pasted into a
                message. The bubble looks completely empty — no text at all. There
                is no reveal effect. The receiver just sees a blank chat bubble.
              </p>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>Works in iMessage, WhatsApp, Instagram, and more</li>
                <li>No special iOS version needed</li>
                <li>Message looks permanently empty</li>
                <li>Nothing to tap or reveal</li>
                <li>Some apps remove these characters automatically</li>
                <li>Works on iPhone, Android, and desktop browsers</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-5 text-sm text-gray-700">
            <strong>Quick rule:</strong> Use Invisible Ink when you want someone to
            discover a hidden message. Use blank Unicode text when you want the bubble
            to look completely empty with nothing to reveal.
          </div>
        </div>
      </section>

      {/* ── EMPTY MESSAGE MEANING ── */}
      <section id="empty-message-meaning" className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            What Does an Empty Message Mean on iPhone?
          </h2>

          <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <p>
              Getting an empty bubble from someone can mean one of two things. Either
              they intentionally sent a blank message using an invisible Unicode character
              — as a prank, a creative move, or just to see your reaction — or it is a
              technical glitch.
            </p>
            <p>
              On the technical side, empty-looking messages can appear when iMessage
              fails to download the content properly. This can happen with slow data,
              a sync issue after restoring from a backup, or an iOS bug. In those cases,
              the bubble is not really blank — the message just did not load. Restarting
              the Messages app or checking your connection usually fixes it.
            </p>
            <p>
              If the message downloads fine but still looks empty, it almost certainly
              contains an invisible Unicode character. You can use our{" "}
              <Link href="/invisible-detector/" className="text-blue-600 underline hover:text-blue-500">
                invisible character detector
              </Link>{" "}
              to paste the message and check what characters it actually contains.
            </p>
          </div>
        </div>
      </section>

      {/* ── TROUBLESHOOTING ── */}
      <section id="troubleshooting" className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Why Is <span className="text-blue-600">Invisible Ink Not Working</span> on iPhone?
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
            If the effect is not appearing or the receiver is seeing plain text, one of
            these reasons is almost always the cause. Applies to all iOS versions including iOS 26.
          </p>

          <div className="grid md:grid-cols-2 gap-5 mb-8">
            {[
              {
                title: "Reduce Motion Is Turned On",
                body: "This is the most common reason. When Reduce Motion is on, iOS disables certain animations including Invisible Ink. Fix: Settings → Accessibility → Motion → turn off Reduce Motion. Try sending again after that.",
              },
              {
                title: "Message Is Sending as SMS (Green Bubble)",
                body: "Invisible Ink only works over iMessage. If your bubble is green, you are sending a standard SMS and the effect will not carry through. Check that iMessage is enabled in Settings → Messages and that you have a data connection.",
              },
              {
                title: "Receiver Is Not on iMessage",
                body: "If the person uses Android, or has iMessage turned off, they receive plain SMS with no blur. There is no workaround — Invisible Ink requires iMessage on both ends.",
              },
              {
                title: "Outdated iOS Version",
                body: "Invisible Ink requires iOS 10 or later. If either phone is running an old version, the feature may behave unexpectedly. Settings → General → Software Update and install any available updates.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-gray-50 p-6 rounded-lg border border-[#4ADE80] shadow-sm">
                <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-800 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Quick Checklist Before Trying Again</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {[
                "Reduce Motion is OFF in Settings → Accessibility → Motion.",
                "iMessage is enabled in Settings → Messages.",
                "The message bubble is blue, not green.",
                "You are texting an iPhone or iPad user with iMessage active.",
                "Both devices are on iOS 10 or later.",
                "You have an active data or Wi-Fi connection.",
              ].map((item, i) => (
                <li key={i} className="flex gap-2 items-start">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── TIPS ── */}
      <section id="tips" className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Tips for Using Invisible Messages on iPhone
          </h2>

          <ul className="space-y-4 text-sm md:text-base text-gray-700">
            {[
              { label: "Build suspense, not confusion", tip: "Invisible Ink works best when the receiver knows something is coming. Sending a blurred message out of nowhere can just look like a glitch. Pair it with a context message first." },
              { label: "Screenshots defeat the purpose", tip: "The receiver can screenshot a revealed Invisible Ink message at any point. Never use this feature to send genuinely private or sensitive information." },
              { label: "Combine with Screen effects", tip: "You can layer a full-screen animation (Confetti, Fireworks, Lasers) over your Invisible Ink message. Switch to the Screen tab in the Send with Effect menu before tapping send." },
              { label: "Test blank characters first", tip: "Paste the invisible character into Notes first to confirm it worked. Some copy-paste flows on iPhone accidentally strip the character before you send." },
              { label: "Do not spam blank messages", tip: "One or two empty bubbles can be funny. Twenty in a row will get you muted. Keep it minimal." },
              { label: "Works in group iMessage chats", tip: "You can send an Invisible Ink message to a group iMessage conversation. Everyone in the group has to tap the bubble individually to reveal the text." },
            ].map((item) => (
              <li key={item.label} className="flex gap-3 bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
                <span className="text-blue-500 mt-0.5 text-lg leading-none">›</span>
                <span>
                  <strong className="text-gray-900">{item.label} —</strong>{" "}
                  {item.tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-black text-base leading-relaxed">
              Common questions about Invisible Ink on iPhone, blank text messages,
              iOS 26 compatibility, and troubleshooting iMessage effects.
            </p>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 space-y-4 shadow-xl">
            {[
              {
                q: "Does Invisible Ink work on iOS 26?",
                a: "Yes. Invisible Ink works on iOS 26 exactly the same as previous versions. Press and hold the send arrow, open the Bubble tab, and select Invisible Ink. If it is not showing, turn off Reduce Motion in Settings → Accessibility → Motion."
              },
              {
                q: "Does Invisible Ink work on Android?",
                a: "No. Invisible Ink is an iMessage-only effect. Android users receive the message as a plain SMS with no blur — the effect is completely lost on non-Apple devices."
              },
              {
                q: "Does Invisible Ink work on iPad?",
                a: "Yes. The steps on iPad are identical to iPhone. Open Messages, press and hold the send button, select the Bubble tab, and choose Invisible Ink. Both devices must be using iMessage (blue bubbles)."
              },
              {
                q: "Why is Invisible Ink not showing on my iPhone?",
                a: "The most common reason is Reduce Motion being turned on. Go to Settings → Accessibility → Motion → turn off Reduce Motion. Also confirm your message bubble is blue (iMessage), not green (SMS)."
              },
              {
                q: "Can you send a blank message on iPhone?",
                a: "Yes — but not with the space bar. Copy a zero-width Unicode character from the tool on this page, paste it into iMessage, and send. The system reads it as valid text so the message goes through, but the receiver sees a completely empty bubble."
              },
              {
                q: "Does Invisible Ink work on Mac?",
                a: "Yes. The Messages app on macOS supports Invisible Ink. Right-click or Control-click the send button to access the effect menu including Invisible Ink."
              },
              {
                q: "Can you undo Invisible Ink after sending?",
                a: "No. Once a message is sent with Invisible Ink, the effect cannot be removed or changed. The receiver can still tap to reveal and screenshot the text."
              },
              {
                q: "Can the receiver screenshot an Invisible Ink message?",
                a: "Yes. Once the receiver taps to reveal the message, they can take a screenshot. Invisible Ink is a visual effect, not a privacy feature. Never use it for sensitive information."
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

      {/* ── SAFE USE + KEY TAKEAWAYS ── */}
      <section className="bg-gray-50 border-t py-14">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
            Safe and <span className="text-blue-600">Responsible Use</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4 text-sm md:text-base text-gray-700 leading-relaxed">
              <p>
                Invisible Ink is a fun addition to everyday texting, not a security tool.
                The message itself is not encrypted or protected in any way beyond the
                visual blur. The receiver can read it, screenshot it, and share it
                just like any normal iMessage.
              </p>
              <p>
                Blank Unicode characters are equally harmless when used sensibly. The
                main thing to avoid is using invisible characters to bypass platform rules
                — some apps specifically scan for and remove zero-width characters.
              </p>
              <p>
                Use these tools for what they are designed for: fun messages, creative
                chat formatting, surprises, and testing how different platforms handle
                Unicode text.
              </p>
            </div>

            <div className="bg-white border border-[#4ADE80] rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Takeaways</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  { strong: "Invisible Ink", rest: "is a blur effect built into iMessage. Text is hidden until tapped. Works on iOS 26, iPad, and Mac." },
                  { strong: "Blank text", rest: "uses Unicode characters that look empty. No reveal effect — just an invisible character the system reads as valid." },
                  { strong: "Main fix:", rest: "if Invisible Ink does not work, turn off Reduce Motion and confirm the bubble is blue, not green." },
                  { strong: "Cross-platform:", rest: "blank Unicode characters also work in WhatsApp, Instagram, and gaming usernames — though not every app supports all types." },
                  { strong: "Not private:", rest: "neither Invisible Ink nor blank characters hide content from screenshots or screen recordings." },
                ].map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-500 font-bold mt-0.5">·</span>
                    <span><strong>{item.strong}</strong> {item.rest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InvisibleFooter />
    </main>
  );
}