import FancyTextTool from "@/app/components/FancyTextTool";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static Generation (SSG) */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Fancy Text Generator – 100+ Cool Fonts & Stylish Unicode Text Copy Paste",
  description:
    "Free fancy text generator with 100+ font styles. Convert normal text to cursive, bold, gothic, bubble, glitch unicode fonts instantly. Copy and paste for Instagram bios, Discord usernames, TikTok names, PUBG, Free Fire, and more.",
  keywords: [
    "fancy text generator",
    "cool fonts generator",
    "stylish text generator",
    "fancy font generator",
    "cursive text generator",
    "bold text generator",
    "instagram fonts",
    "discord fancy text",
    "copy paste fonts",
    "unicode font generator",
    "fancy letters copy paste",
    "text font changer",
    "stylish name generator",
    "cool text copy paste",
    "gothic text generator",
    "bubble text generator",
    "glitch text generator",
    "small caps generator",
    "fancy writing generator",
    "tiktok fonts copy paste",
    "pubg stylish name",
    "free fire name style",
    "aesthetic text generator",
    "font generator for instagram bio",
    "cool username generator fonts",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/fancy-text-generator/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Fancy Text Generator",
    url: "https://invisiblemsg.com/fancy-text-generator/",
    description:
      "Free fancy text generator with 100+ font styles. Convert normal text to cursive, bold, gothic, bubble, glitch unicode fonts instantly. Copy and paste for Instagram bios, Discord usernames, TikTok names, PUBG, Free Fire, and more.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    }
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Use the Fancy Text Generator",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Type Your Text",
        text: "Enter your name, username, or any text in the input box above."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Browse Font Styles",
        text: "Over 100 Unicode font styles generate instantly below the input."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Click Copy",
        text: "Click the Copy button next to the style you want."
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Paste Anywhere",
        text: "Paste the copied fancy text into Instagram, Discord, TikTok, or any platform."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a fancy text generator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A fancy text generator is a free online tool that converts normal letters into stylish Unicode characters. These characters look like different font styles — bold, cursive, gothic, bubble — but are actual text characters that copy and paste into any platform without installing fonts."
        }
      },
      {
        "@type": "Question",
        name: "Why does fancy text work on Instagram and Discord?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fancy text uses Unicode standard characters, not a font file. Every modern device and app supports Unicode natively, so the styled text looks identical for everyone who reads it — no font installation required on their end."
        }
      },
      {
        "@type": "Question",
        name: "Is this fancy text generator free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, completely free. No account, no sign-up, no download, and no usage limits. Just type your text, copy the style you want, and paste it anywhere."
        }
      },
      {
        "@type": "Question",
        name: "Why does fancy text show as boxes on some devices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some Unicode blocks are not supported by all device fonts. If boxes or question marks appear instead of the styled text, try a simpler style like Bold or Small Caps — these have much wider compatibility across older devices and apps."
        }
      },
      {
        "@type": "Question",
        name: "Can I use fancy text in PUBG or Free Fire usernames?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, many Unicode font styles work in PUBG and Free Fire display names. Some styles may get blocked depending on platform updates. Gothic and Bold styles generally have the best compatibility in games — try a few options if one does not work."
        }
      },
      {
        "@type": "Question",
        name: "Which fancy text style works best for Instagram bio?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cursive Script (𝓗𝓮𝓵𝓵𝓸) and Bold (𝗛𝗲𝗹𝗹𝗼) have the widest support on Instagram. Cursive gives an elegant aesthetic feel, while Bold is clean and readable on every device. Both copy and paste without issues on iOS and Android."
        }
      },
      {
        "@type": "Question",
        name: "What is the difference between fancy text and invisible text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fancy text replaces letters with stylish visible Unicode characters. Invisible text uses zero-width Unicode characters that take up space but show nothing on screen. Both use Unicode — just for completely different purposes. You can combine them for unique bio and username effects."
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
        name: "Fancy Text Generator",
        item: "https://invisiblemsg.com/fancy-text-generator/"
      }
    ]
  }
];

export default function FancyTextGenerator() {
  return (
    <main className="min-h-screen bg-gray-50">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />


      <section className="text-black">

        {/* ================= TOP SECTION ================= */}
        <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center">

          {/* H1 */}
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            Fancy Text Generator –{" "}
            <span className="text-blue-600">100+ Cool Fonts & Stylish Unicode Text</span>
          </h1>

          {/* Intro */}
          <p className="mt-4 text-sm md:text-base leading-relaxed">
            Every platform gives you the same plain text and zero font options — but that does not mean your bio, username, or caption has to look like everyone else's. This fancy text generator instantly converts your normal text into 100+ stylish Unicode font styles that work on any platform, any device, without installing anything.
          </p>
          <p className="mt-4 text-sm md:text-base leading-relaxed">
            Paste generated fonts directly into your{" "}
            Instagram bio
            , create a unique{" "}
            Discord username
            , style your{" "}
            TikTok display name
            , or make Twitter and WhatsApp posts stand out — all with a single copy and paste. No font install. No account needed. Completely free.
          </p>

          {/* Quick Trust Signals */}
          <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs text-gray-600">
            <span className="bg-green-50 border border-green-200 px-3 py-1 rounded-full">✓ 100+ Font Styles</span>
            <span className="bg-green-50 border border-green-200 px-3 py-1 rounded-full">✓ One-Click Copy</span>
            <span className="bg-green-50 border border-green-200 px-3 py-1 rounded-full">✓ No Account Required</span>
            <span className="bg-green-50 border border-green-200 px-3 py-1 rounded-full">✓ Works on All Platforms</span>
            <span className="bg-green-50 border border-green-200 px-3 py-1 rounded-full">✓ Mobile Friendly</span>
          </div>
        </section>

        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
          <span className="text-blue-600">Fancy Text:</span> 100+ Font Styles, One Click Copy
        </h2>
        <p className="text-center text-black mt-1">
          Type your text below and instantly get stylish font styles you can copy and paste anywhere.
        </p>

        {/* ================= TOOL SECTION ================= */}
        <section className="xl:px-[69px] mx-auto px-2 pb-12 mt-4">
          <div className="flex flex-col lg:flex-row gap-6 items-start">

            {/* LEFT: Main Tool */}
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">

                <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]">
                  <h2 className="text-white text-base md:text-lg font-semibold">
                    Fancy Text Generator – Free Unicode Font Converter
                  </h2>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="External Link"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold"
                  >
                    [&nbsp;&nbsp;]
                  </a>
                </header>

                <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                  <strong>Tip:</strong> Generated fonts use Unicode characters — paste them anywhere without installing any font. Works on Instagram, Discord, TikTok, PUBG, and more.
                </p>

                <div className="p-1">
                  <FancyTextTool />
                </div>

              </div>
            </div>

            {/* RIGHT: Sidebar */}
            <div className="w-full lg:w-[280px] shrink-0">
              <RightSidebar />
            </div>

          </div>
        </section>

        {/* ================= WHAT IS FANCY TEXT ================= */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              What Is <span className="text-blue-600">Fancy Text?</span>
            </h2>

            <div className="space-y-4 text-sm md:text-base leading-relaxed">
              <p>
                Fancy text is regular text converted into stylish-looking Unicode characters. Unicode is a universal encoding standard — every modern device and operating system supports it natively. Fancy text characters look like different fonts, but they are actually individual Unicode code points, not CSS font styling applied on top of normal letters.
              </p>
              <p>
                This is why you see people using{" "}
                <span className="font-semibold text-gray-800">𝓬𝓾𝓻𝓼𝓲𝓿𝓮</span>,{" "}
                <span className="font-semibold text-gray-800">𝔤𝔬𝔱𝔥𝔦𝔠</span>, or{" "}
                <span className="font-semibold text-gray-800">Ⓑⓤⓑⓑⓛⓔ</span>{" "}
                text in their Instagram bios and Discord names. Platforms that block font changes cannot block Unicode characters — because they are just text characters, not a font file.
              </p>
              <p>
                Fancy text can be used for creative bios, styled usernames, aesthetic captions, gaming display names, and even WhatsApp status messages. The text looks different everywhere it is pasted, but it behaves exactly like any other typed text.
              </p>

              {/* Internal Contextual Link Block */}
              <div className="bg-blue-50 border border-blue-200 rounded p-4 mt-4">
                <p className="text-sm text-blue-800">
                  <strong>Did you know?</strong> You can combine fancy text with{" "}
                  <a href="/" className="underline font-semibold hover:text-blue-600">
                    invisible text characters
                  </a>{" "}
                  — zero-width Unicode spaces — to create unique spacing effects in usernames and bios that no one else has. Many users use both tools together for a completely custom profile look.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ================= FEATURES SECTION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-2">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Fancy Text Generator:{" "}
              <span className="text-blue-600">Core And Advanced Features</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-10 xl:px-[69px]">
              This tool generates all major Unicode font styles instantly and lets you copy them with one click. Whether you need something elegant, bold, playful, or completely unique, there is a style for every platform. Here are the main features:
            </p>

            {/* 2-column layout: left = 3/5, right = 2/5 */}
            <div className="grid md:grid-cols-5 gap-2">

              {/* Left Column: stacked 3 features */}
              <div className="md:col-span-3 flex flex-col gap-2">

                {/* Feature 1 */}
                <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    One-Click Font Copy
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    Every generated font style has its own Copy button. You do not need to manually select text — just click and the styled Unicode text is on your clipboard, ready to paste anywhere. Clean copy with no extra characters or formatting errors, every single time.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Best for:</strong> Instagram bios, Discord usernames, TikTok display names, WhatsApp status, and Twitter/X profiles.
                  </p>
                </div>

                {/* Feature 2 */}
                <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    100+ Unicode Font Styles
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    From classic cursive and bold to bubble letters, gothic blackletter, strikethrough, small caps, and glitch text — every style is generated from real Unicode characters. These are not images or CSS effects, they are actual text that works anywhere you can type.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Popular styles:</strong> 𝓒𝓾𝓻𝓼𝓲𝓿𝓮 • 𝗕𝗼𝗹𝗱 • 𝐼𝑡𝑎𝑙𝑖𝑐 • Ⓑⓤⓑⓑⓛⓔ • 𝔊𝔬𝔱𝔥𝔦𝔠 • S̶t̶r̶i̶k̶e̶ • ꜱᴍᴀʟʟ ᴄᴀᴘꜱ
                  </p>
                </div>

                {/* Feature 3 */}
                <div className="bg-white p-6 rounded shadow-sm border pb-9 border-[#4ADE80]">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Works on Every Platform Without Fonts
                  </h3>
                  <p className="text-sm leading-relaxed mb-3">
                    Since the output uses Unicode standard characters, no fonts need to be installed on your device or the reader's device. The styled text looks identical for everyone who sees it — on any phone, computer, or app. No plugins, no downloads, no setup required.
                  </p>
                  <p className="text-sm font-medium text-blue-600">
                    <strong>Best for:</strong> Instagram, Discord, TikTok, Twitter, YouTube, Facebook, PUBG, Free Fire, Fortnite, Roblox, and more.
                  </p>
                </div>
              </div>

              {/* Right Column: 1 big feature */}
              <div className="bg-white px-3 pt-6 rounded shadow-sm border md:col-span-2 border-[#4ADE80]">
                <h3 className="text-xl md:text-xl font-semibold text-gray-900 mb-4">
                  How to Use the Fancy Font Generator
                </h3>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  Using this tool takes about 10 seconds. No account, no download, no technical steps required. Just type or paste your text into the input box and all font styles generate instantly below it.
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  Scroll through the styles to find the one you like, then click Copy. The text is now on your clipboard ready to paste wherever you need it — Instagram bio, Discord nickname, TikTok name, or anywhere else.
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  Before using the text publicly, paste it into a notes app or the preview section to see exactly how it looks. Some platforms render certain Unicode characters slightly differently, so a quick check avoids surprises.
                </p>
                <p className="text-sm md:text-base leading-relaxed mb-3">
                  It works fully on mobile browsers too. Especially useful for{" "}
                  Discord fancy names
                  ,{" "}
                  TikTok display names
                  , and creative{" "}
                  Instagram bios
                  .
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ================= HOW TO USE SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How to Copy and Paste <span className="text-blue-600">Fancy Text</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-10">
              Copying fancy text is simple with the right tool. Unicode font characters cannot be typed manually on a keyboard, so a generator is used to create them. This tool also includes a preview so you can check how the styled text looks before applying it anywhere.
            </p>

            {/* Step by Step HowTo */}
            <div className="grid md:grid-cols-4 gap-4 mb-10">
              {[
                { step: "1", title: "Type Your Text", desc: "Enter any name, word, or phrase in the input box above." },
                { step: "2", title: "Browse 100+ Styles", desc: "All font styles generate below the input instantly — no wait." },
                { step: "3", title: "Click Copy", desc: "Hit the Copy button next to whichever style catches your eye." },
                { step: "4", title: "Paste Anywhere", desc: "Paste into Instagram, Discord, TikTok, games, or any app." },
              ].map((item) => (
                <div key={item.step} className="bg-gray-50 border border-gray-200 rounded p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold mx-auto mb-3">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* 2 Column Layout */}
            <div className="grid md:grid-cols-2 gap-10 items-center">

              {/* LEFT COLUMN */}
              <div className="space-y-8">

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Copy, Preview, and Use Fancy Fonts
                  </h3>
                  <ul className="list-disc text-sm md:text-base leading-relaxed space-y-2 ml-5">
                    <li>Type your text and all styles generate instantly</li>
                    <li>Click Copy next to the style you want</li>
                    <li>Paste into Instagram, Discord, TikTok, or any app</li>
                    <li>Preview in a notes app first if layout matters</li>
                    <li>Test on both mobile and desktop for best results</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Why You Cannot Type Fancy Fonts on a Keyboard
                  </h3>
                  <ul className="list-disc text-sm md:text-base leading-relaxed space-y-2 ml-5">
                    <li>Standard keyboards only produce regular ASCII characters</li>
                    <li>Fancy text uses Unicode code points outside the normal keyboard range</li>
                    <li>A generator maps your letters to the correct Unicode characters automatically</li>
                    <li>Paste the copied text wherever you need it — no extra steps</li>
                  </ul>
                </div>

              </div>

              {/* RIGHT COLUMN - Image */}
              <div className="flex justify-center md:justify-end">
                <img
                  src="/FancyText.webp"
                  alt="How to copy and paste fancy text step by step guide"
                  className="w-full max-w-md rounded shadow-md border"
                  loading="lazy"
                  width="480"
                  height="360"
                />
              </div>

            </div>
          </div>
        </section>

        {/* ================= WHERE TO USE SECTION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Fancy Text –{" "}
              <span className="text-blue-600">Where Can You Use It?</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-8">
              Because fancy text uses standard Unicode characters, it works on almost every platform and app. Here is where people use it the most — and what style works best in each place:
            </p>

            {/* Expanded platform cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">📸 Instagram</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Style bios, name fields, captions, and story text. Cursive and Bold styles work best. Combine with{" "}
                  <a href="/blank-space-instagram/" className="text-blue-600 underline">
                    invisible blank space characters
                  </a>{" "}
                  for unique bio layouts no one else has.
                </p>
              </div>
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">🎮 Discord</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Create unique usernames and server nicknames that stand out in every channel. Use{" "}
                  <a href="/invisible-name-discord/" className="text-blue-600 underline">
                    invisible Discord name tricks
                  </a>{" "}
                  alongside fancy text for the most creative results.
                </p>
              </div>
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">🎵 TikTok</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Stand out with styled display names and video captions. Your{" "}
                  <a href="/invisible-name-tiktok/" className="text-blue-600 underline">
                    TikTok name
                  </a>{" "}
                  is the first thing viewers see — make it memorable with a unique font style.
                </p>
              </div>
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">🎯 PUBG & Free Fire</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Design creative gaming usernames and clan tags. Gothic and Bold Unicode styles work best in most mobile games. Test before finalizing your name.</p>
              </div>
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">🐦 Twitter / X</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Use fancy text in tweets, bio, and display names to increase visual contrast in the timeline. Bold and Small Caps styles are most readable in short posts.</p>
              </div>
              <div className="bg-white p-5 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">💬 WhatsApp & Telegram</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Use in status messages, group names, and chat messages. Cursive and Italic styles create a personal, elegant look for WhatsApp bios and Telegram channels.</p>
              </div>
            </div>

          </div>
        </section>

        {/* ================= BENEFITS SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Benefits of Using a{" "}
              <span className="text-blue-600">Fancy Text Generator</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="border border-gray-200 rounded p-5">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Stand Out Without Breaking Rules</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Platforms like Instagram, Discord, and TikTok give everyone the same plain text. Fancy Unicode text is one of the only ways to look different without violating any platform rules.</p>
              </div>
              <div className="border border-gray-200 rounded p-5">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Works Reliably Everywhere</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Since every style is a real Unicode character, it works across every device, OS, and app. You do not need any technical knowledge — the tool handles all Unicode mapping automatically.</p>
              </div>
              <div className="border border-gray-200 rounded p-5">
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">Preview Before You Publish</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Check how your bio or username looks before posting it anywhere. You can adjust the style if something does not look right — saving time and avoiding formatting mistakes.</p>
              </div>
            </div>

          </div>
        </section>

        {/* ================= UNICODE FONT STYLES SECTION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Understanding <span className="text-blue-600">Unicode Font Styles</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              Unicode font styles are special characters assigned unique code points within the Unicode standard. They visually resemble styled fonts but are standalone characters — not formatting applied on top of normal text. This distinction is what makes them so powerful: they travel with the text wherever it is pasted, maintaining their appearance on every device.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              If a character renders as a small box instead of the intended style, it means the device or font does not support that specific Unicode block. Simpler styles like Bold and Small Caps have broader support across all devices. More decorative styles like Gothic or Bubble may not render correctly on very old devices or outdated apps. Always preview before publishing.
            </p>

          </div>
        </section>

        {/* ================= CURSIVE TEXT SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Cursive & Script Fonts: <span className="text-blue-600">Most Popular Style for Instagram and TikTok</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              Cursive or script-style fancy text is the most commonly used style across Instagram bios, TikTok names, and aesthetic captions. Characters like 𝓗𝓮𝓵𝓵𝓸 𝓦𝓸𝓻𝓵𝓭 come from the Mathematical Script block in Unicode (U+1D400 range). They look elegant, personal, and creative — exactly what people want their bios to feel like.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              Cursive Unicode text works on nearly every modern platform because it falls within a widely supported Unicode block. It is a safe choice if you want stylish text that renders correctly across iOS, Android, Windows, and Mac devices without any setup.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              You can use it for anything from a personal Instagram bio to a gaming clan name. It gives a handwritten calligraphy look without needing any design skills, font files, or apps. Just type, copy, and paste.
            </p>

          </div>
        </section>

        {/* ================= UNICODE FONT REFERENCE SECTION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Top Fancy Font Styles You Can{" "}
              <span className="text-blue-600">Copy & Paste Right Now</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              All styles below are generated using Unicode. They look like fonts but require no installation — the styled text works everywhere as plain text. Use the generator above to get any of these styles for your own text instantly.
            </p>

            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              Fancy Font Style Reference Table
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Style Name</th>
                    <th className="px-4 py-2 border-b">Preview</th>
                    <th className="px-4 py-2 border-b">Unicode Block</th>
                    <th className="px-4 py-2 border-b">Compatibility</th>
                    <th className="px-4 py-2 border-b">Best Use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Cursive Script", "𝓗𝓮𝓵𝓵𝓸", "U+1D400", "★★★★★", "Instagram bio, TikTok"],
                    ["Bold", "𝗛𝗲𝗹𝗹𝗼", "U+1D400", "★★★★★", "Captions, Twitter"],
                    ["Italic", "𝐻𝑒𝑙𝑙𝑜", "U+1D400", "★★★★★", "Bios, descriptions"],
                    ["Bold Italic", "𝑯𝒆𝒍𝒍𝒐", "U+1D400", "★★★★★", "Emphasis, hooks"],
                    ["Bubble / Circle", "Ⓗⓔⓛⓛⓞ", "U+2460", "★★★★☆", "Gaming names, Discord"],
                    ["Gothic / Blackletter", "𝔥𝔢𝔩𝔩𝔬", "U+1D400", "★★★★☆", "PUBG, Free Fire names"],
                    ["Small Caps", "ʜᴇʟʟᴏ", "U+1D00", "★★★★★", "Clean usernames"],
                    ["Strikethrough", "H̶e̶l̶l̶o̶", "U+0336", "★★★★★", "Tweets, creative posts"],
                    ["Monospace", "Ｈｅｌｌｏ", "U+FF21", "★★★★☆", "Tech vibes, Discord"],
                    ["Double Struck", "ℍ𝕖𝕝𝕝𝕠", "U+1D538", "★★★☆☆", "Math aesthetic, bios"],
                    ["Glitch / Zalgo", "H̷e̷l̷l̷o̷", "U+0300", "★★★★☆", "Horror themes, edgy names"],
                    ["Superscript", "ᴴᵉˡˡᵒ", "U+0000", "★★★★☆", "Subtle styling, footnotes"],
                  ].map(([name, preview, block, stars, use]) => (
                    <tr key={name} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b text-sm font-medium">{name}</td>
                      <td className="px-4 py-2 border-b text-base">{preview}</td>
                      <td className="px-4 py-2 border-b text-xs text-gray-500">{block}</td>
                      <td className="px-4 py-2 border-b text-xs">{stars}</td>
                      <td className="px-4 py-2 border-b text-xs text-gray-600">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* ================= HOW UNICODE WORKS SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How Unicode Fancy Fonts Work –{" "}
              <span className="text-blue-600">A Deep Dive</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Unicode is a universal encoding standard that assigns a unique code point to every character used across all languages and writing systems. It does not just cover normal letters — it includes thousands of look-alike characters that visually resemble bold, italic, cursive, and decorative fonts.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              When you use a fancy text generator, it maps each letter you type to a different Unicode character. For example, the regular letter "A" becomes "𝓐" (cursive) or "𝔸" (double-struck) depending on the selected style. These are completely different characters — not the same "A" with CSS styling on top.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Because they are real characters and not font formatting, they travel with the text wherever it is pasted. This is exactly why styled text works inside Instagram bios, Discord usernames, and game names — all places where changing the actual font is not allowed.
            </p>

            <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
              <li>
                <strong>Mathematical Alphanumeric Symbols (U+1D400 block):</strong> Covers bold, italic, script, fraktur, and double-struck styles. Most widely supported fancy font block.
              </li>
              <li>
                <strong>Enclosed Alphanumerics (U+2460 block):</strong> Provides circled and bubble letter styles used for gaming names and decorative text.
              </li>
              <li>
                <strong>Fullwidth Latin (U+FF21 block):</strong> Creates the wide aesthetic text seen in vaporwave and retro-style usernames.
              </li>
              <li>
                <strong>Combining Diacritics (U+0300 block):</strong> Used to create strikethrough, underline, and glitch/Zalgo effects that overlay characters.
              </li>
              <li>
                <strong>Phonetic Extensions (U+1D00 block):</strong> Powers small caps styles — a clean, professional-looking option with near-universal device support.
              </li>
            </ul>

          </div>
        </section>

        {/* ================= PLATFORM-SPECIFIC GUIDE ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Platform-Specific Guide: <span className="text-blue-600">Best Fancy Font for Each App</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-8">
              Not all font styles work equally well on every platform. Here is a quick reference for which styles perform best where — saving you time testing before you post.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-base">Instagram Bio & Name</h3>
                <p className="text-sm text-gray-600 mb-3">Instagram supports most Unicode blocks reliably. Cursive Script is the most popular choice for bios because it renders cleanly on both iOS and Android. Bold and Small Caps are great for structured, minimal bios. Pair with{" "}
                  <a href="/blank-space-instagram/" className="text-blue-600 underline">
                    blank space characters
                  </a>{" "}
                  to create clean line breaks and spacing inside your bio.
                </p>
                <p className="text-xs text-blue-700 font-medium">Best styles: 𝓒𝓾𝓻𝓼𝓲𝓿𝓮 • 𝗕𝗼𝗹𝗱 • ꜱᴍᴀʟʟ ᴄᴀᴘꜱ</p>
              </div>
              <div className="bg-white border border-gray-200 rounded p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-base">Discord Username & Nickname</h3>
                <p className="text-sm text-gray-600 mb-3">Discord renders most Unicode styles well on desktop and mobile. For usernames that show in chat, Bold and Monospace styles are most readable. For server nicknames, you can go bolder — Gothic and Bubble styles look great in member lists. Some users also add{" "}
                  <a href="/invisible-name-discord/" className="text-blue-600 underline">
                    invisible characters to Discord names
                  </a>{" "}
                  for extra customization.
                </p>
                <p className="text-xs text-blue-700 font-medium">Best styles: 𝗕𝗼𝗹𝗱 • 𝔊𝔬𝔱𝔥𝔦𝔠 • Ⓑⓤⓑⓑⓛⓔ</p>
              </div>
              <div className="bg-white border border-gray-200 rounded p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-base">TikTok Display Name</h3>
                <p className="text-sm text-gray-600 mb-3">TikTok supports most Unicode characters in display names. Cursive and Bold Italic styles are most popular because they look great in the feed and on profile pages. Your{" "}
                  <a href="/invisible-name-tiktok/" className="text-blue-600 underline">
                    TikTok name
                  </a>{" "}
                  appears next to every video — a styled name gets remembered faster than a plain one.
                </p>
                <p className="text-xs text-blue-700 font-medium">Best styles: 𝓒𝓾𝓻𝓼𝓲𝓿𝓮 • 𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄 • ꜱᴍᴀʟʟ ᴄᴀᴘꜱ</p>
              </div>
              <div className="bg-white border border-gray-200 rounded p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-base">PUBG, Free Fire & Mobile Games</h3>
                <p className="text-sm text-gray-600 mb-3">Most mobile games support a subset of Unicode in display names. Gothic (Blackletter) and Bold styles have the widest compatibility in games. Avoid Zalgo/Glitch styles in game names as they may get rejected by the platform filter. Always test a short version of the name before finalizing it in-game.</p>
                <p className="text-xs text-blue-700 font-medium">Best styles: 𝔊𝔬𝔱𝔥𝔦𝔠 • 𝗕𝗼𝗹𝗱 • Ⓑⓤⓑⓑⓛⓔ</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= FANCY VS INVISIBLE TEXT SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Fancy Text vs Invisible Text:{" "}
              <span className="text-blue-600">What Is the Difference?</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Many users confuse fancy text with invisible text. Both use Unicode characters, but they work in completely different ways and serve different purposes — understanding the difference helps you use the right tool for the right situation.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded p-5">
                <h3 className="font-bold text-blue-800 mb-2 text-sm">Fancy Text (This Tool)</h3>
                <p className="text-sm text-blue-700 leading-relaxed">Replaces normal letters with stylish Unicode look-alike characters. The result is fully visible, readable text that looks like a different font. The goal is to make text look more attractive, unique, or creative in bios, names, and captions.</p>
                <p className="text-xs text-blue-600 font-semibold mt-2">Example: 𝓗𝓮𝓵𝓵𝓸 𝓦𝓸𝓻𝓵𝓭</p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded p-5">
                <h3 className="font-bold text-gray-800 mb-2 text-sm">Invisible Text (Different Tool)</h3>
                <p className="text-sm text-gray-700 leading-relaxed">Uses zero-width or blank Unicode characters that take up space but render nothing on screen. The goal is to create a blank-looking username, empty message, or hidden spacing — not to change how letters look.</p>
                <p className="text-xs text-gray-600 font-semibold mt-2">Try it: <a href="/" className="text-blue-600 underline">Invisible Text Generator →</a></p>
              </div>
            </div>

            <p className="text-sm md:text-base leading-relaxed">
              Many users actually combine both — a styled name with invisible spacing for a completely unique layout effect. You can generate fancy text here, then use the{" "}
              <a href="/" className="text-blue-600 underline hover:text-blue-500">
                invisible text generator
              </a>{" "}
              to add zero-width characters between letters or at the start of a bio line for spacing that no other tool can produce.
            </p>

          </div>
        </section>
        {/* ================= NEW: SEARCHABILITY / DISCOVERABILITY ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4 text-black">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Why Fancy Text Sometimes{" "}
              <span className="text-blue-600">Doesn't Show Up in Search</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              This is worth knowing before you style a username or bio you actually want people to
              find: 𝓒𝓾𝓻𝓼𝓲𝓿𝓮 "hello" and regular "hello" are not the same characters underneath, even
              though a person reading them sees the same word. Search systems — whether it's a
              platform's internal search, Google, or a friend typing your name into a search box —
              generally match on the literal characters, not on what they visually resemble.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              In practice, this means someone searching for your normal username won't reliably find
              a profile using a fully styled version of that name, since the underlying text doesn't
              match. This matters most for things people need to be findable for — Discord usernames
              friends search by, business names, or anything meant to be looked up later.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              For bios, captions, or one-off posts this rarely matters, since nobody's searching for
              the exact wording anyway. It's really only a consideration when the fancy text replaces
              something functional, like a username or a page title, rather than decorative, like a
              caption or a bio line.
            </p>
          </div>
        </section>

        {/* ================= NEW: NON-LATIN / NUMBERS LIMITATION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4 text-black">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              What Doesn't Convert —{" "}
              <span className="text-blue-600">Non-Latin Text and Some Symbols</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Most fancy text styles are built on Unicode blocks that only cover the Latin alphabet —
              A through Z, upper and lowercase. If you type something in Hindi, Urdu, Arabic, Chinese,
              or another non-Latin script, those characters typically pass through unchanged, since
              there's no styled equivalent defined for them in the same Unicode block.
            </p>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Numbers behave differently depending on the style — some styles include styled digit
              equivalents (a stylized 0–9), while others leave numbers as-is even when the surrounding
              letters get fully converted. If a name or phrase mixes letters and numbers, it's worth
              checking the output carefully, since the two might end up in different visual styles
              side by side.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              Punctuation and spaces are usually left alone entirely across every style, which is
              actually useful — it means multi-word phrases keep their normal spacing rather than
              collapsing or breaking apart.
            </p>
          </div>
        </section>

        {/* ================= NEW: ACCESSIBILITY CONSIDERATION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4 text-black">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              A Consideration for{" "}
              <span className="text-blue-600">Screen Reader Users</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Since fancy text characters are technically different code points from regular letters,
              screen readers don't always announce them the same way. Depending on the software, a
              styled "Hello" might get read letter by letter, described by its Unicode name, or in
              some cases skipped entirely if the screen reader doesn't recognize the character block.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              This isn't a reason to avoid fancy text altogether, but it's worth keeping in mind for
              anything meant to be read by a wide audience — a business name, an important
              announcement, or contact information. For those cases, plain text paired with a styled
              decorative element around it tends to work better than styling the entire message.
            </p>
          </div>
        </section>

        {/* ================= NEW: NO AUTOMATIC UNDO ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4 text-black">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              There's No "Undo" Button —{" "}
              <span className="text-blue-600">Keep Your Original Text</span>
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-4">
              Converting text to a fancy style is a one-way operation. There's no built-in way to take
              𝓼𝓽𝔂𝓵𝓮𝓭 text and automatically turn it back into plain "styled" — the tool would have no
              way to know which regular letter each styled character originally came from without a
              separate reverse-lookup step.
            </p>

            <p className="text-sm md:text-base leading-relaxed">
              If you're styling something you might need to edit later — a long bio, a username you
              might rename, or text you'll need to search and replace — it's worth keeping the plain
              version saved somewhere separately, rather than relying on being able to convert the
              styled version back.
            </p>
          </div>
        </section>
        {/* ================= SAFE USE SECTION ================= */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 justify-center">

              {/* Left Column */}
              <div className="space-y-6 text-sm md:text-base">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Common Issues with Fancy Text &amp; How to Fix Them
                </h2>
                <p>
                  Some Unicode characters in fancy font styles are not supported by every app or font. On older devices or certain platforms, unsupported characters may appear as empty boxes or question marks instead of the intended style. If this happens, try a different style — Bold, Small Caps, and Italic have the widest compatibility across all devices.
                </p>
                <p>
                  Some platforms also restrict specific Unicode ranges in username fields. Gaming platforms in particular may only accept certain character sets, and platform filters can change with updates. If one style does not work in a username, try a simpler one from the generator — Bold and Gothic are usually safe choices.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold mt-6 mb-4">
                  Responsible Use of Fancy Text
                </h2>
                <p>
                  Fancy text should be used for personal expression and creative styling. Misuse such as impersonating other accounts or attempting to bypass platform moderation can lead to account restrictions or bans.
                </p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Preview styled text before publishing anywhere</li>
                  <li>Test on both mobile and desktop if layout matters</li>
                  <li>Avoid unsupported characters in form validation fields</li>
                  <li>Follow each platform's username and bio content rules</li>
                  <li>Do not use fancy text for spam, impersonation, or misleading content</li>
                </ul>
              </div>

              {/* Right Column: Image */}
              <div className="flex justify-center md:justify-end">
                <img
                  src="/UseOfFancyText.webp"
                  alt="Fancy text generator usage guide and best practices"
                  className="w-full max-w-xs md:max-w-sm h-auto object-contain border rounded"
                  loading="lazy"
                  width="400"
                  height="500"
                />
              </div>

            </div>
          </div>
        </section>

        {/* ================= KEYWORD-RICH LONG TAIL SECTION ================= */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">

            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Fancy Text for Every Use Case:{" "}
              <span className="text-blue-600">Platform & Style Guide</span>
            </h2>

            <div className="space-y-6 text-sm md:text-base leading-relaxed">

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Fancy Text Generator for Instagram Bio</h3>
                <p className="text-gray-700">
                  Instagram does not let you change the font in your bio — but Unicode characters let you create the same effect without breaking any rules. Use cursive or script styles for an elegant, aesthetic look. Use bold for a statement bio that draws attention. Combine with line breaks and{" "}
                  <a href="/blank-space-instagram/" className="text-blue-600 underline">
                    blank space Instagram characters
                  </a>{" "}
                  to structure your bio cleanly.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Cool Fonts Generator for Discord Username</h3>
                <p className="text-gray-700">
                  Your Discord username appears in every server and every message. A styled name with Gothic, Monospace, or Bubble Unicode text makes you instantly recognizable. Some users even stack fancy text with{" "}
                  <a href="/invisible-name-discord/" className="text-blue-600 underline">
                    invisible Discord name characters
                  </a>{" "}
                  for a name that looks completely blank in member lists — a popular trick in gaming servers.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Stylish Text Generator for TikTok Name</h3>
                <p className="text-gray-700">
                  A styled TikTok display name builds brand recognition across your videos. Cursive and Bold Italic styles are the most popular choices because they look professional and render correctly on all devices. For creators who want to stand out even more,{" "}
                  <a href="/invisible-name-tiktok/" className="text-blue-600 underline">
                    invisible name tricks for TikTok
                  </a>{" "}
                  can create blank or minimalist usernames that go viral in comment sections.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-2">Font Changer for PUBG & Free Fire Names</h3>
                <p className="text-gray-700">
                  Creative gaming names get noticed in lobbies and kill feeds. Gothic Blackletter and Bold Unicode styles are the most compatible with PUBG and Free Fire name filters. Use this fancy text generator to try multiple styles quickly — find one that looks great, passes the platform filter, and stands out in the game.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ================= FAQ SECTION ================= */}
        <section className="bg-gray-50 py-14 border-t" id="faq">
          <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT SIDE */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-black text-base leading-relaxed mb-4">
                Common questions about fancy text, Unicode fonts, and how to use them correctly across different platforms. If your question is not answered here, try the tool above — most answers become obvious after one use.
              </p>
            </div>

            {/* RIGHT SIDE - PURE HTML ACCORDION */}
            <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl">

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">What is a fancy text generator?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-300 text-sm border-t border-slate-700 pt-2">
                  A fancy text generator is a free online tool that converts normal letters into stylish Unicode characters. These characters look like different font styles — bold, cursive, gothic, bubble — but are actual text characters that copy and paste into any platform without installing fonts.
                </p>
              </details>

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">Why does fancy text work on Instagram and Discord?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Fancy text uses Unicode standard characters, not a font file. Every modern device and app supports Unicode natively, so the styled text looks identical for everyone who reads it — no font installation required on their end.
                </p>
              </details>

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">Is this fancy text generator free?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Yes, completely free. No account, no sign-up, no download, and no usage limits. Just type your text, copy the style you want, and paste it anywhere.
                </p>
              </details>

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">Why does fancy text show as boxes on some devices?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Some Unicode blocks are not supported by all device fonts. If boxes or question marks appear instead of the styled text, try a simpler style like Bold or Small Caps — these have much wider compatibility across older devices and apps.
                </p>
              </details>

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">Can I use fancy text in PUBG or Free Fire usernames?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Yes, many Unicode font styles work in PUBG and Free Fire display names. Some styles may get blocked depending on platform updates. Gothic and Bold styles generally have the best compatibility in games — try a few options if one does not work.
                </p>
              </details>

              <details className="group border-b border-slate-700 pb-4">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">Which fancy text style works best for Instagram bio?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Cursive Script (𝓗𝓮𝓵𝓵𝓸) and Bold (𝗛𝗲𝗹𝗹𝗼) have the widest support on Instagram. Cursive gives an elegant aesthetic feel, while Bold is clean and readable on every device. Both copy and paste without issues on iOS and Android.
                </p>
              </details>

              <details className="group">
                <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                  <h3 className="text-sm md:text-base">What is the difference between fancy text and invisible text?</h3>
                  <span className="transition-transform group-open:rotate-180 ml-2 shrink-0">▼</span>
                </summary>
                <p className="mt-4 text-slate-400 text-sm">
                  Fancy text replaces letters with stylish visible Unicode characters. Invisible text uses zero-width Unicode characters that take up space but show nothing on screen. Both use Unicode — just for completely different purposes. You can combine them for unique bio and username effects.
                </p>
              </details>

            </div>

          </div>
        </section>

      </section>
      <InvisibleFooter />
    </main>
  );
}