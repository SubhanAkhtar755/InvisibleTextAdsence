import CaseConverter from "@/app/components/CaseConverter";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Random Case Generator & Alternating Case Converter – Free Tool",
  description:
    "Convert text to rAnDoM cAsE or AlTeRnAtInG cAsE free, plus UPPERCASE, Title Case, InVeRsE Case, camelCase, PascalCase, kebab-case, and Base64. Tested 2026, no sign-up needed.",
  keywords: [
    "random case generator",
    "random case converter",
    "alternating case generator",
    "alternating case converter",
    "spongebob case",
    "mocking text",
    "troutspeak",
    "sarcasm text generator",
    "text case converter",
    "random capitalization",
    "case converter online",
    "inverse case converter",
    "camelcase converter",
    "pascalcase converter",
    "kebab case converter",
    "text capitalizer",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/random-case-generator",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Random Case & Alternating Case Generator",
    url: "https://invisiblemsg.com/random-case-generator/",
    description:
      "Convert text to random case, alternating case, UPPERCASE, Title Case, Inverse Case, camelCase, PascalCase, kebab-case, snake_case, URL-escaped, and Base64, free with no sign-up.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Random case (SpongeBob / mocking text) generator",
      "Alternating case (aLtErNaTiNg) generator",
      "Inverse case (flips every letter's case)",
      "UPPERCASE, lowercase, Sentence case, Title Case",
      "camelCase, PascalCase, kebab-case, slug-case, snake_case",
      "URL escaping, Base64 encode/decode",
      "Remove extra spaces, remove line breaks, remove hidden watermark characters",
      "Live character, word, sentence, and paragraph count",
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Generate Random or Alternating Case Text",
    description: "Simple steps to convert any text into random or alternating case.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Paste your text",
        text: "Type or paste the text you want to convert into the input box.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Pick a style",
        text: "Choose Random Case, Alternating Case, or any other conversion option.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Copy the result",
        text: "Click Copy Result and paste it anywhere — Discord, Reddit, Instagram, or a text field.",
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is random case text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Random case is a text style where each letter is independently set to uppercase or lowercase at random, producing a chaotic, unpredictable look with no fixed pattern.",
        },
      },
      {
        "@type": "Question",
        name: "What is alternating case text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alternating case strictly flips every other letter between uppercase and lowercase, starting from the first character, producing a regular up-down rhythm like AlTeRnAtInG.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between random case and alternating case?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alternating case follows a strict mechanical pattern with a predictable rhythm, while random case assigns each letter's case independently, so the result looks more scrambled and irregular.",
        },
      },
      {
        "@type": "Question",
        name: "What is SpongeBob case or mocking text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "SpongeBob case, also called mocking text, is another name for random or alternating case text used to imitate the mocking SpongeBob SquarePants meme, signaling sarcasm or dismissal of a statement.",
        },
      },
      {
        "@type": "Question",
        name: "Where did the alternating case meme come from?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The format grew out of the mocking SpongeBob meme that spread on Twitter and Reddit around 2017, where mixed-case text represented an ironic, sing-song repetition of something someone said.",
        },
      },
      {
        "@type": "Question",
        name: "What is Troutspeak?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Troutspeak is an older internet nickname for alternating case text, predating the SpongeBob meme, used in forums and early chat rooms to give writing a mocking or joking tone.",
        },
      },
      {
        "@type": "Question",
        name: "Is this random case generator free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the tool is completely free with no sign-up required and no limit on how many times it can be used.",
        },
      },
      {
        "@type": "Question",
        name: "Does the converter work on mobile devices?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the tool runs entirely in the browser and works on Android, iOS, tablets, and desktop browsers without installing anything.",
        },
      },
      {
        "@type": "Question",
        name: "Does random or alternating case affect numbers and punctuation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, only alphabetic characters are changed. Numbers, spaces, punctuation, and emoji pass through unchanged.",
        },
      },
      {
        "@type": "Question",
        name: "Why does the random case output change every time I click?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Each letter is re-randomized independently on every conversion, so even the same input text produces a different result almost every time.",
        },
      },
      {
        "@type": "Question",
        name: "Can I choose whether alternating case starts with uppercase or lowercase?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The generator starts with an uppercase letter by default. Manually swapping the first character afterward produces the lowercase-first variant instead.",
        },
      },
      {
        "@type": "Question",
        name: "Does this work with emojis and special characters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, emoji and special characters are preserved exactly as entered. Only letters A through Z are affected by the case conversion.",
        },
      },
      {
        "@type": "Question",
        name: "Does it work with multiple lines of text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, line breaks are kept in place, and the Retain Line Breaks option can be toggled on for platforms like Instagram that otherwise collapse blank lines.",
        },
      },
      {
        "@type": "Question",
        name: "Why use random or alternating case instead of typing it manually?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Manually tracking which letter should be upper or lower is slow and error-prone; a single missed key breaks the pattern, while the generator produces a correct result instantly every time.",
        },
      },
      {
        "@type": "Question",
        name: "Is random or alternating case appropriate for professional messages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Both styles read as sarcastic or mocking, so they are best kept to informal contexts like Discord, Reddit, or group chats rather than professional or customer-facing communication.",
        },
      },
      {
        "@type": "Question",
        name: "What is slug-case used for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Slug-case converts text into lowercase, hyphen-separated words with no punctuation, the format commonly used in URLs and file names.",
        },
      },
      {
        "@type": "Question",
        name: "What is snake_case used for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Snake_case converts text into lowercase, underscore-separated words, a naming convention widely used for variables and database fields in programming.",
        },
      },
      {
        "@type": "Question",
        name: "What does the Remove AI Watermarks option do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It strips invisible zero-width Unicode characters that are sometimes embedded in AI-generated or copied text as hidden markers, leaving only the visible text behind.",
        },
      },
      {
        "@type": "Question",
        name: "Can random case text be used to test software?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, developers and QA testers use random and mixed-case strings to check whether forms, search functions, and APIs handle case-sensitive input correctly.",
        },
      },
      {
        "@type": "Question",
        name: "Does case conversion work in languages other than English?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It works in any language with distinct uppercase and lowercase letters, such as those using Latin, Greek, or Cyrillic scripts. Scripts without case distinction, like Chinese, Japanese, Korean, or Arabic, are left unchanged.",
        },
      },
      {
        "@type": "Question",
        name: "What is Inverse Case?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Inverse case flips the existing capitalization of every letter — uppercase letters become lowercase and lowercase letters become uppercase — unlike random or alternating case, which ignore the original casing entirely.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between camelCase and PascalCase?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "camelCase starts with a lowercase letter and capitalizes the first letter of every following word, commonly used for variable and function names. PascalCase capitalizes the first letter of every word including the first, commonly used for class and component names.",
        },
      },
      {
        "@type": "Question",
        name: "What is kebab-case used for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kebab-case converts text into lowercase, hyphen-separated words, the same format as slug-case, and is commonly used in URLs, file names, and HTML or CSS attribute naming.",
        },
      },
      {
        "@type": "Question",
        name: "Is my text saved when I use the converter?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, all conversion happens locally in the browser and nothing typed into the tool is stored or logged.",
        },
      },
    ],
  },

  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Random Case Generator",
        item: "https://invisiblemsg.com/random-case-generator/",
      },
    ],
  },
];

export default function RandomCasePage() {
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
            Random Case &amp; Alternating Case Generator –{" "}
            <span className="text-blue-600">rAnDoM cAsE, AlTeRnAtInG cAsE &amp; More</span>
          </h1>
          <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px]">
            A free tool that turns any text into random case, alternating case (aLtErNaTiNg),
            UPPERCASE, Title Case, slug-case, and more — tested in 2026 for memes, sarcasm,
            usernames, and quick text formatting on Discord, Reddit, Instagram, and TikTok.
          </p>
          <p className="mt-3 text-sm md:text-base leading-relaxed xl:px-[69px]">
            Paste your text below, pick a style, and copy the result. Every click on Random
            Case gives a new scrambled output — no two results are ever the same.
          </p>
        </section>

        {/* ═══════════════════════════════════════════════════════
            TOOL + SIDEBAR
        ═══════════════════════════════════════════════════════ */}
        <section className="xl:px-[69px] mx-auto px-2 pb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <div className="flex-1 min-w-0">
              <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
                <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]">
                  <h2 className="text-white text-base md:text-lg font-semibold">
                    Random / Alternating Case Converter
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
                  <strong>Note:</strong> Random Case gives a new scrambled result on every
                  click. Alternating Case always follows the same up-down pattern.
                </p>
                <div className="p-1">
                  <CaseConverter />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-[280px] shrink-0">
              <RightSidebar />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            WHAT IS RANDOM / ALTERNATING CASE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              What Is <span className="text-blue-600">Random &amp; Alternating Case?</span>
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed">
              <p>
                Random case text changes each letter to either uppercase or lowercase, chosen
                at random with no pattern — every letter gets an independent 50/50 chance.
                Alternating case is stricter: it flips every other letter in a fixed rhythm
                starting from the first character, producing a predictable up-down look.
              </p>
              <p>
                Example of random case — <strong>Input:</strong> this is random case text{" "}
                <strong>→ Output:</strong> tHiS Is rAnDoM cAsE tExT. Example of alternating
                case — <strong>Input:</strong> this is alternating case{" "}
                <strong>→ Output:</strong> tHiS Is aLtErNaTiNg cAsE.
              </p>
              <p>
                Both styles ignore normal grammar rules — sentence starts, proper nouns, and
                capitalization conventions are all ignored. This is what makes the text read
                as deliberately chaotic rather than a typo.
              </p>
              <p>
                Online, this style is also known as mocking text, SpongeBob text, spongebob
                case, or Troutspeak — names that come from the popular "mocking SpongeBob"
                meme, where mixed-case writing represents a sarcastic, sing-song repetition of
                something someone said.
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            WHY IT MATTERS — STAT CALLOUTS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-blue-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Why <span className="text-blue-600">Case Conversion</span> Matters
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-8 max-w-3xl">
              Random and alternating case are two of the most-used meme text styles online.
              Here is why people reach for them, across humor, design, and development.
            </p>
            <div className="grid md:grid-cols-3 gap-5 mb-8">
              {[
                {
                  number: "2017",
                  label: "The year the mocking SpongeBob meme popularized alternating case as an internet-wide sarcasm signal",
                  color: "bg-blue-600",
                },
                {
                  number: "12",
                  label: "Text conversion styles available in this single generator, more than most single-purpose tools",
                  color: "bg-green-500",
                },
                {
                  number: "50/50",
                  label: "The odds each letter gets of being upper or lowercase in true random case text",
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
                <h3 className="text-base font-semibold text-gray-900 mb-2">For memes and sarcasm</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Quoting someone back in random or alternating case is the text equivalent of
                  the mocking SpongeBob voice — it signals "I find this ridiculous" without
                  writing out a full reply, and it is instantly recognizable across Discord and
                  Reddit communities.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">For usernames</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  A random or alternating case username stands out in gaming lobbies and
                  forums and is harder for others to copy exactly, since the mixed
                  capitalization is not something most people type by hand.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">For design and typography</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Streetwear branding, poster typography, and album art occasionally use
                  mechanical alternating case as a deliberate aesthetic choice signaling
                  irreverence, independent of the meme's sarcastic origin.
                </p>
              </div>
              <div className="bg-white border border-blue-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">For developers and QA</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Random-case strings are a quick way to stress-test whether a form, search
                  function, or API treats uppercase and lowercase input consistently, since
                  many systems handle the two differently.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            RANDOM VS ALTERNATING VS OTHER CASE STYLES — COMPARISON
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Which Case Style Should I Use?
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">
              Every style in the generator serves a different purpose. Here is a practical
              guide to picking the right one.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  style: "Random Case",
                  use: "Memes, sarcasm, mocking replies",
                  best: "tHiS Is rAnDoM",
                },
                {
                  style: "Alternating Case",
                  use: "Predictable meme rhythm, quoting someone",
                  best: "AlTeRnAtInG",
                },
                {
                  style: "Inverse Case",
                  use: "Quick flip of existing capitalization",
                  best: "InVeRsE oF tHiS",
                },
                {
                  style: "UPPERCASE",
                  use: "Headings, alerts, emphasis",
                  best: "THIS IS UPPERCASE",
                },
                {
                  style: "Title Case",
                  use: "Headings, names, book titles",
                  best: "This Is Title Case",
                },
                {
                  style: "camelCase",
                  use: "JavaScript variables, function names",
                  best: "thisIsCamelCase",
                },
                {
                  style: "PascalCase",
                  use: "Class names, React components",
                  best: "ThisIsPascalCase",
                },
                {
                  style: "kebab-case",
                  use: "URLs, HTML/CSS attributes",
                  best: "this-is-kebab-case",
                },
                {
                  style: "snake_case",
                  use: "Variable names, database fields",
                  best: "this_is_snake_case",
                },
              ].map((item) => (
                <div
                  key={item.style}
                  className="bg-white border border-[#4ADE80] rounded-lg p-5 shadow-sm flex flex-col gap-2"
                >
                  <h3 className="text-base font-semibold text-gray-900">{item.style}</h3>
                  <p className="text-xs text-gray-500">{item.use}</p>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">Example:</span>{" "}
                    <code className="bg-gray-100 px-1 rounded text-xs">{item.best}</code>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            PLATFORM COMPATIBILITY
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Where People Use It — <span className="text-blue-600">Platform by Platform</span>
            </h2>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
              Random and alternating case paste cleanly as plain text almost everywhere. Here
              is how each platform tends to use it.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200 rounded text-black text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border-b">Platform</th>
                    <th className="px-4 py-2 border-b">Common use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Discord", "Mocking replies, joking with friends, blank-adjacent styling"],
                    ["Reddit", "Meme comments and sarcastic quote-replies"],
                    ["Twitter / X", "Sarcastic quote-tweets and mocking replies"],
                    ["Instagram", "Playful captions and attention-grabbing bios"],
                    ["TikTok", "Humor comments and reaction text"],
                    ["WhatsApp / Telegram", "Joking messages between friends"],
                    ["Gaming platforms", "Stylized, hard-to-copy usernames"],
                    ["Design tools (Figma, Canva)", "Stylized headers and mockup text"],
                  ].map(([platform, use]) => (
                    <tr key={platform} className="hover:bg-gray-50">
                      <td className="px-4 py-2 border-b font-medium">{platform}</td>
                      <td className="px-4 py-2 border-b text-gray-600">{use}</td>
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
              Tool Features — <span className="text-blue-600">What You Can Do</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-10 max-w-3xl">
              This generator combines meme-style conversions, developer-focused formats, and
              cleanup options in one place, so you don't need three separate tools.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Conversion options</h3>
                <p className="text-sm leading-relaxed mb-3">
                  UPPER CASE, lower case, Sentence case, Title Case, RAndoM cASe, and
                  AlTeRnAtE CaSe — the six styles people reach for most for memes, headings,
                  and everyday formatting.
                </p>
                <p className="text-sm font-medium text-blue-600">
                  <strong>Best for:</strong> Memes, social captions, headings.
                </p>
              </div>
              <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Technical options</h3>
                <p className="text-sm leading-relaxed mb-3">
                  slug-case and snake_case for URLs and code, URL%20Escaped for query strings,
                  and Base64 encode/decode for quick data conversion — no separate developer
                  tool needed.
                </p>
                <p className="text-sm font-medium text-blue-600">
                  <strong>Best for:</strong> Developers, QA testing, URLs.
                </p>
              </div>
              <div className="bg-white p-6 rounded shadow-sm border border-[#4ADE80]">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Refinement options</h3>
                <p className="text-sm leading-relaxed mb-3">
                  Retain line breaks for Instagram, remove extra spaces, remove line breaks
                  entirely, or strip hidden zero-width watermark characters from pasted text —
                  stack any combination on top of your chosen case style.
                </p>
                <p className="text-sm font-medium text-blue-600">
                  <strong>Best for:</strong> Cleaning up pasted or AI-generated text.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            USE CASES
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Practical Use Cases — <span className="text-blue-600">What People Actually Do With This</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                {
                  title: "Mocking replies and sarcasm",
                  body: "Quoting someone's statement back in random or alternating case is the internet's shorthand for the mocking SpongeBob voice — a way of signaling 'I find this ridiculous' on Discord, Reddit, and Twitter without writing a rebuttal.",
                },
                {
                  title: "Meme creation",
                  body: "Random and alternating case text pairs well with reaction images and gifs, giving the meme its recognizable scrambled-caption look.",
                },
                {
                  title: "Attention-grabbing social posts",
                  body: "A random-case caption or comment stands out immediately in a feed full of normal-case text, which is why creators use it for humor and emphasis on Instagram and TikTok.",
                },
                {
                  title: "Unique usernames",
                  body: "A random or alternating case username is distinctive and harder to copy exactly, making it a common styling choice on gaming platforms and forums.",
                },
                {
                  title: "Case-sensitivity testing",
                  body: "Developers and QA engineers paste random-case strings into forms, search boxes, and API fields to check whether the system handles mixed-case input correctly.",
                },
                {
                  title: "Design mockups and typography",
                  body: "Designers use alternating case for stylized posters, thumbnails, and streetwear-style typography where a mechanical, irreverent look fits the creative direction.",
                },
              ].map((item) => (
                <div key={item.title} className="bg-gray-50 border border-[#4ADE80] rounded-lg p-5 shadow-sm">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            HOW TO USE
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              How to Use the <span className="text-blue-600">Case Converter</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Three steps</h3>
                <ol className="space-y-3 text-sm md:text-base leading-relaxed">
                  {[
                    "Type or paste your text into the input box.",
                    "Pick a conversion option — Random Case, Alternating Case, or any of the other ten styles.",
                    "Click Copy Result and paste the output anywhere you need it.",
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
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Want a different result?</h3>
                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  Random Case reshuffles every letter independently, so clicking it again on
                  the same input produces a new output almost every time. Alternating Case
                  always follows the same fixed up-down pattern, so it produces the same
                  result for the same input every time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            TROUBLESHOOTING
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-white py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Common Questions — <span className="text-blue-600">Troubleshooting</span>
            </h2>
            <div className="space-y-4">
              {[
                {
                  problem: "The text pastes back in normal case on some platforms",
                  cause: "A small number of apps normalize or auto-correct capitalization on paste.",
                  fix: "Paste into a plain-text field first (like Notes or a chat draft) to confirm the formatting held, then copy from there into the target app.",
                },
                {
                  problem: "Random Case gives a different result every time I click",
                  cause: "This is expected — each letter is re-randomized independently on every conversion.",
                  fix: "If you need a specific fixed result, use Alternating Case instead, which always follows the same pattern for the same input.",
                },
                {
                  problem: "Numbers or emoji look unchanged after conversion",
                  cause: "Case conversion only affects alphabetic characters (A–Z); this is expected behavior.",
                  fix: "No fix needed — numbers, punctuation, and emoji are meant to pass through unchanged.",
                },
                {
                  problem: "Base64 decoding shows an error",
                  cause: "The pasted string is not valid Base64 — it may contain extra spaces, line breaks, or be truncated.",
                  fix: "Remove any extra whitespace from the string first, or re-copy the full Base64 string from its original source.",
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
            FOR DEVELOPERS
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-16 border-t">
          <div className="xl:px-[69px] mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              For Developers — <span className="text-blue-600">Case Testing &amp; Encoding</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
              Random-case strings are a fast, informal way to check whether a system treats
              uppercase and lowercase input consistently — useful for form validation, search
              matching, and login fields that should be case-insensitive.
            </p>
            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">Case-insensitive comparison</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  When comparing user input against a stored value, normalize both sides to
                  the same case first so a random-case string like "UsErNaMe" still matches
                  "username".
                </p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-green-400 overflow-x-auto">
                  <div className="text-gray-400">// Case-insensitive match</div>
                  <div>{"const matches ="}</div>
                  <div>&nbsp;&nbsp;{"input.toLowerCase() === "}</div>
                  <div>&nbsp;&nbsp;{"stored.toLowerCase();"}</div>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-5">
                <h3 className="text-base font-semibold text-gray-900 mb-2">Base64 in the browser</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  The Base64 options in this tool use the same encoding approach as the
                  browser's built-in functions, wrapped to safely handle Unicode text.
                </p>
                <div className="bg-gray-900 rounded p-3 text-xs font-mono text-green-400 overflow-x-auto">
                  <div className="text-gray-400">// Encode Unicode-safe Base64</div>
                  <div>{"btoa(unescape("}</div>
                  <div>&nbsp;&nbsp;{"encodeURIComponent(text)"}</div>
                  <div>{"));"}</div>
                </div>
              </div>
            </div>
            <p className="text-sm md:text-base leading-relaxed text-gray-700">
              <strong>A note on watermarking:</strong> some tools embed  <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible zero-width</a>
              Unicode characters into generated text as a hidden marker. The Remove AI
              Watermarks option in this generator strips the common ranges used for this
              (U+200B–U+200F, U+2060–U+206F, U+FEFF, and a few visually-blank characters),
              leaving only the visible text.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════
            FAQ
        ═══════════════════════════════════════════════════════ */}
        <section className="bg-gray-50 py-14 border-t">
          <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                Common questions about random case, alternating case, mocking text, and the
                other conversion options in this tool — updated for 2026.
              </p>
            </div>

            <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl">
              {[
                {
                  q: "What is random case text?",
                  a: "Random case is a text style where each letter is independently set to uppercase or lowercase at random, producing a chaotic look with no fixed pattern.",
                },
                {
                  q: "What is alternating case text?",
                  a: "Alternating case strictly flips every other letter between uppercase and lowercase starting from the first character, producing a regular, predictable rhythm like AlTeRnAtInG.",
                },
                {
                  q: "What is the difference between random case and alternating case?",
                  a: "Alternating case follows a strict mechanical pattern, while random case assigns each letter's case independently, making the result look more scrambled and irregular.",
                },
                {
                  q: "What is SpongeBob case or mocking text?",
                  a: "SpongeBob case, also called mocking text, is another name for random or alternating case used to imitate the mocking SpongeBob SquarePants meme and signal sarcasm.",
                },
                {
                  q: "Where did the alternating case meme come from?",
                  a: "It grew out of the mocking SpongeBob meme that spread on Twitter and Reddit around 2017, where mixed-case text represented an ironic repetition of something someone said.",
                },
                {
                  q: "What is Troutspeak?",
                  a: "Troutspeak is an older nickname for alternating case text, predating the SpongeBob meme, used in forums and early chat rooms for a mocking or joking tone.",
                },
                {
                  q: "Is this random case generator free to use?",
                  a: "Yes, the tool is completely free with no sign-up required and no usage limits.",
                },
                {
                  q: "Does the converter work on mobile devices?",
                  a: "Yes, it runs entirely in the browser and works on Android, iOS, tablets, and desktop without installing anything.",
                },
                {
                  q: "Does random or alternating case affect numbers and punctuation?",
                  a: "No, only letters are changed. Numbers, spaces, punctuation, and emoji pass through unchanged.",
                },
                {
                  q: "Why does the random case output change every time I click?",
                  a: "Each letter is re-randomized independently on every conversion, so the same input almost never produces the same result twice.",
                },
                {
                  q: "Can I choose whether alternating case starts with uppercase or lowercase?",
                  a: "The generator starts with uppercase by default. Manually swapping the first character afterward gives the lowercase-first variant.",
                },
                {
                  q: "Does this work with emojis and special characters?",
                  a: "Yes, emoji and special characters are preserved exactly as entered; only letters A–Z are affected.",
                },
                {
                  q: "Does it work with multiple lines of text?",
                  a: "Yes, line breaks are kept. Toggle Retain Line Breaks for platforms like Instagram that otherwise collapse blank lines.",
                },
                {
                  q: "Why use this instead of typing random case manually?",
                  a: "Manually tracking each letter's case is slow and error-prone — one missed key breaks the pattern — while the generator gets it right instantly every time.",
                },
                {
                  q: "Is random or alternating case appropriate for professional messages?",
                  a: "No, both styles read as sarcastic or mocking and are best kept to informal contexts like Discord, Reddit, or group chats.",
                },
                {
                  q: "What is slug-case used for?",
                  a: "Slug-case converts text into lowercase, hyphen-separated words with no punctuation — the format used in URLs and file names.",
                },
                {
                  q: "What is snake_case used for?",
                  a: "Snake_case converts text into lowercase, underscore-separated words, a common naming convention for variables and database fields.",
                },
                {
                  q: "What does the Remove AI Watermarks option do?",
                  a: "It strips invisible zero-width Unicode characters sometimes embedded in AI-generated or copied text as hidden markers, leaving only the visible text.",
                },
                {
                  q: "Can random case text be used to test software?",
                  a: "Yes, developers and QA testers use random-case strings to check whether forms, search functions, and APIs handle case-sensitive input correctly.",
                },
                {
                  q: "Does case conversion work in languages other than English?",
                  a: "It works in any language with distinct uppercase and lowercase letters, such as Latin, Greek, or Cyrillic scripts. Scripts without case distinction are left unchanged.",
                },
                {
                  q: "What is Inverse Case?",
                  a: "Inverse case flips the existing capitalization of every letter — uppercase becomes lowercase and lowercase becomes uppercase — unlike random or alternating case, which ignore the original casing.",
                },
                {
                  q: "What is the difference between camelCase and PascalCase?",
                  a: "camelCase starts with a lowercase letter and capitalizes the first letter of every following word — used for variables and function names. PascalCase capitalizes every word including the first — used for class and component names.",
                },
                {
                  q: "What is kebab-case used for?",
                  a: "Kebab-case converts text into lowercase, hyphen-separated words, the same format as slug-case, commonly used in URLs, file names, and HTML or CSS attributes.",
                },
                {
                  q: "Is my text saved when I use the converter?",
                  a: "No, all conversion happens locally in the browser and nothing typed into the tool is stored or logged.",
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