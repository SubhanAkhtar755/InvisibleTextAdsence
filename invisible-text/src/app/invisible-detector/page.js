// src/app/invisible-detector/page.jsx

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import InvisibleDetectorTool from "@/app/components/InvisibleDetectorTool";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static Generation (SSG) */
export const dynamic = "force-static";
export const revalidate = false;

/* ✅ SEO Metadata */
export const metadata = {
  title: "Invisible Character Detector | Remove Hidden Characters Online",
  description:
    "Use this invisible character detector to find, view, highlight, remove and replace hidden Unicode characters, zero width spaces, AI hidden characters and non printable text online.",
  keywords: [
    "remove invisible characters",
    "remove hidden characters",
    "invisible character detector",
    "remove ai hidden characters",
    "remove text detector",
    "invisible character checker",
    "hidden character checker",
    "chatgpt character detector",
    "chatgpt unicode detector",
    "hidden character detector",
    "show hidden characters online",
    "view non printable characters online",
    "invisible character viewer",
    "invisible character finder",
    "zero width character remover",
    "find hidden characters",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/invisible-detector/",
  }
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Character Detector",
    url: "https://invisiblemsg.com/invisible-detector/",
    description:
      "Use this invisible character detector to find, view, highlight, remove and replace hidden Unicode characters, zero width spaces, AI hidden characters and non printable text online.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Detect hidden Unicode characters",
      "View character position, code and name",
      "Remove invisible characters",
      "Replace invisible characters with space",
      "ChatGPT / AI hidden character detection"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Remove Hidden Characters Online",
    description:
      "Steps to detect, view, and clean hidden Unicode characters from pasted text using the invisible character detector.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Paste your text",
        text: "Paste a username, bio, caption, code line, AI response, document text, or copied paragraph into the input box. The detector checks it for hidden Unicode marks."
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "View the tagged preview",
        text: "The preview turns invisible characters into readable tags, showing the exact position and Unicode information instead of guessing where the blank mark is."
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Remove or replace",
        text: "Remove hidden characters completely for clean text, usernames, or code. Replace them with normal spaces when the paragraph should keep natural spacing."
      }
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is an invisible character detector?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is a tool that scans pasted text and finds hidden Unicode characters, zero width spaces, non printable marks, and blank characters that are not easy to see. It helps find illegal characters in text."
        }
      },
      {
        "@type": "Question",
        name: "How can I remove invisible characters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Paste your text into the detector, review the tagged preview, then click Remove Invisibles. Hidden marks can also be replaced with normal spaces instead of being deleted."
        }
      },
      {
        "@type": "Question",
        name: "Can this detect ChatGPT hidden characters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Text copied from ChatGPT or another AI writing tool can be pasted into the checker, which will show if hidden Unicode marks or unusual spaces are present."
        }
      },
      {
        "@type": "Question",
        name: "Can I view non printable characters online?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The invisible character viewer shows non printable characters as readable tags with Unicode code, name, category, and nearby context."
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
        name: "Invisible Character Detector",
        item: "https://invisiblemsg.com/invisible-detector/"
      }
    ]
  }
];

const featureCards = [
  {
    title: "Find Hidden Characters",
    text: "Paste any text and see if it contains zero width spaces, hidden Unicode marks, non printable characters or strange blank spaces.",
  },
  {
    title: "View Unicode Details",
    text: "The viewer shows position, U+ code, name, type and context, so you know exactly what was found before removing it.",
  },
  {
    title: "Remove or Replace",
    text: "Delete invisible characters completely or replace them with a normal space when you want the text to stay readable.",
  },
];

const useCases = [
  "Clean ChatGPT or AI generated text before publishing",
  "Check usernames, bios, captions and blank names",
  "Remove hidden characters from copied website content",
  "Fix strange spacing in forms, comments and documents",
  "Find zero width characters inside code or text snippets",
  "View non printable characters online before cleanup",
];

export default function InvisibleDetectorPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4  pb-6 text-center">
        <div className="  px-4 md:px-10 py-8">
          <p className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-xs md:text-sm font-semibold mb-4">
            Hidden Unicode Checker • Viewer • Remover
          </p>

          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            Invisible Character Detector to{" "}
            <span className="text-blue-600">
              Remove Hidden Characters Online
            </span>
          </h1>

          <p className="mt-4 text-sm md:text-base leading-relaxed max-w-5xl mx-auto text-gray-700">
            Sometimes text looks normal, but something inside it is not normal.
            A username may have a blank gap. A paragraph may not match in
            search. A form may reject your input. A copied AI response may carry
            hidden Unicode marks. This invisible character detector helps you
            find hidden characters, view them clearly, and clean the text before
            using it again.
          </p>

          <p className="mt-4 text-sm md:text-base leading-relaxed max-w-5xl mx-auto text-gray-700">
            Paste your text below to show hidden characters online. The tool can
            detect zero width spaces, non printable characters, NBSP, BOM, soft
            hyphen, bidi marks, word joiners and other  <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> characters
            that normal editing tools often miss.
          </p>

          <div className="grid md:grid-cols-3 gap-2 mt-8 text-sm">
            <div className="bg-gray-50 border border-[#4ADE80] rounded p-4">
              <strong className="text-blue-600">Detect</strong>
              <p className="mt-1 text-gray-700">
                Find hidden Unicode characters in pasted text.
              </p>
            </div>

            <div className="bg-gray-50 border border-[#4ADE80] rounded p-4">
              <strong className="text-blue-600">View</strong>
              <p className="mt-1 text-gray-700">
                See tags, positions, Unicode names and context.
              </p>
            </div>

            <div className="bg-gray-50 border border-[#4ADE80] rounded p-4">
              <strong className="text-blue-600">Clean</strong>
              <p className="mt-1 text-gray-700">
                Remove invisible characters or replace them with spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BLANK TEXT TEST ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
          Blank Message Copy Paste{" "}
          <span className="text-blue-600">for Testing Invisible Text</span>
        </h2>

        <p className="mt-3 text-sm md:text-base leading-relaxed max-w-4xl mx-auto text-gray-700">
          If you want to test blank text first, copy a blank character and paste
          it into the detector. This helps you see whether the blank space is a
          zero width character, normal space, NBSP, or another hidden Unicode
          mark.
        </p>
      </section>

      <CopyPasteBlank />

      {/* ================= TOOL SECTION ================= */}
      <section className="xl:px-[69px] mx-auto px-2 pb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* LEFT: Main Tool */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">
              <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-[#3B82F6] to-[#4ADE80]">
                <div>
                  <h2 className="text-white text-base md:text-lg font-semibold">
                    Invisible Character Detector, Viewer & Remover Online
                  </h2>
                  <p className="text-white/90 text-xs mt-1">
                    Paste text, detect hidden Unicode, remove or copy clean output.
                  </p>
                </div>

                <a
                  href="#"
                  target="_blank"
                  aria-label="External Link"
                  className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold"
                >
                  [ ]
                </a>
              </header>

              <p className="text-xs md:text-sm text-green-600 px-5 pt-4">
                <strong>Note:</strong> Preview tags are only for checking. They are
                not copied into your cleaned text.
              </p>

              <div className="p-1">
                <InvisibleDetectorTool />
              </div>
            </div>

          </div>
          {/* RIGHT: Sidebar */}
          <div className="w-full lg:w-[280px] shrink-0">
            <RightSidebar />
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Invisible Checker :
            <span className="text-blue-600"> Main Features</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
            A normal text editor shows letters and spaces, but it does not
            always show what is hidden between them. This hidden character
            checker gives you a cleaner way to inspect copied text before you
            publish, submit, save or reuse it.
          </p>

          <div className="grid md:grid-cols-3 gap-2">
            {featureCards.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 border border-[#4ADE80] rounded p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-700">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHAT IT FINDS ================= */}
      <section className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-2">
            <div className="md:col-span-3 bg-white border border-[#4ADE80] rounded p-6 shadow-sm">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
                What Hidden Characters{" "}
                <span className="text-blue-600">Can This Tool Find?</span>
              </h2>

              <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                This invisible character finder checks text for hidden marks
                that can affect spacing, display, filtering, search and copy
                paste behavior. These characters are real Unicode characters,
                even when they look empty on the screen.
              </p>

              <p className="text-sm md:text-base leading-relaxed text-gray-700">
                It can help find zero width space, zero width joiner, zero width
                non joiner, BOM, NBSP, soft hyphen, bidi controls, word joiner,
                variation selectors and non printable control characters. This
                makes it useful as an invisible character viewer, zero width
                character remover and hidden text detector.
              </p>
            </div>

            <div className="md:col-span-2 bg-white border border-[#4ADE80] rounded p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Common Characters
              </h3>

              <ul className="space-y-3 text-sm text-gray-700">
                <li>
                  <strong className="text-blue-600">ZWSP:</strong> Zero Width
                  Space
                </li>
                <li>
                  <strong className="text-blue-600">ZWNJ:</strong> Zero Width
                  Non Joiner
                </li>
                <li>
                  <strong className="text-blue-600">ZWJ:</strong> Zero Width
                  Joiner
                </li>
                <li>
                  <strong className="text-blue-600">NBSP:</strong> No Break
                  Space
                </li>
                <li>
                  <strong className="text-blue-600">BOM:</strong> Byte Order
                  Mark
                </li>
                <li>
                  <strong className="text-blue-600">RLM / LRM:</strong> Bidi
                  direction marks
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW TO USE ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            How to Remove Hidden Characters{" "}
            <span className="text-blue-600">Online</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-5 text-sm md:text-base leading-relaxed text-gray-700">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  1. Paste Your Text
                </h3>
                <p>
                  Paste a username, bio, caption, code line, AI response,
                  document text or copied paragraph into the input box. The
                  detector checks it for hidden Unicode marks.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  2. View the Tagged Preview
                </h3>
                <p>
                  The preview turns invisible characters into readable tags.
                  Instead of guessing where the blank mark is, you can see the
                  exact position and Unicode  <a href="/invisible-text-information/" className="text-blue-600 underline hover:text-blue-500">information</a>.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  3. Remove or Replace
                </h3>
                <p>
                  Remove hidden characters completely for clean text, usernames
                  or code. Replace them with normal spaces when you want a
                  paragraph to keep natural spacing.
                </p>
              </div>
            </div>

            <div className="bg-slate-800 rounded p-6 shadow-xl text-white">
              <h3 className="text-xl font-semibold mb-4">
                Best Cleanup Choice
              </h3>

              <div className="space-y-4 text-sm leading-relaxed">
                <div className="border-b border-slate-700 pb-4">
                  <strong className="text-green-400">Remove Invisibles</strong>
                  <p className="mt-2 text-slate-300">
                    Best for usernames, code, slugs, database values, tags and
                    clean plain text.
                  </p>
                </div>

                <div>
                  <strong className="text-green-400">
                    Replace Invisibles → Space
                  </strong>
                  <p className="mt-2 text-slate-300">
                    Best for paragraphs, emails, comments, descriptions and
                    readable content where spacing should stay natural.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AI / CHATGPT SECTION ================= */}
      <section className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">

          <div className="bg-white border border-[#4ADE80] rounded p-6 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
              Remove AI Hidden Characters{" "}
              <span className="text-blue-600">From Copied Text</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                  Many users search for a ChatGPT character detector or ChatGPT
                  Unicode detector because copied AI text sometimes behaves oddly
                  after it is pasted into websites, CMS editors, forms or social
                  platforms.
                </p>

                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  This tool does not guess whether your text is AI written. It
                  checks the actual characters inside the text. If hidden Unicode
                  marks are present, you can view them, remove them and copy a
                  cleaner version.
                </p>
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
                  Useful for SEO and Publishing
                </h3>

                <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                  Hidden characters inside headings, titles, keywords, slugs or
                  product names can make editing harder. They can also create
                  weird copy paste issues when the same text is reused in
                  spreadsheets, CMS fields or social media posts.
                </p>

                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  Before publishing important content, run it through the
                  invisible text detector once. If the text is clean, you can
                  move forward. If hidden marks appear, remove or replace them.
                </p>
              </div>
            </div>

            {/* BOTTOM FULL IMAGE */}
            <div className="mt-8 w-full">
              <img
                src="/invisiblecharacterdetector.webp"
                alt="Remove AI hidden characters from copied ChatGPT text"
                className="w-full h-90 rounded shadow-md border object-fit"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>
      {/* ================= WHY AI TOOLS EMBED HIDDEN CHARACTERS ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Why Does AI-Generated Text Sometimes Contain Hidden Characters?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            A question this tool gets asked a lot: why would a ChatGPT or AI writing
            response contain invisible Unicode marks in the first place, if a human
            never typed them? A few different mechanisms explain this, and they're
            worth telling apart since the fix differs depending on the cause.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 border border-[#4ADE80] rounded p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Content Watermarking
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Some AI platforms and detection services intentionally insert
                invisible characters — often specific zero-width sequences — as a
                tracking signature, to make text traceable back to a particular
                model or generation session later. This is a deliberate, if
                controversial, technique rather than a bug, and running text through
                a detector like this one is currently one of the few practical ways
                to confirm whether that kind of marking is present.
              </p>
            </div>

            <div className="bg-gray-50 border border-[#4ADE80] rounded p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Formatting Artifacts
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                More often, the cause is mundane: text copied out of a chat
                interface picks up formatting characters used internally to render
                markdown, line breaks, or spacing in the chat UI. These aren't
                intentional tracking marks — they're leftover rendering artifacts
                that survive the copy-paste step and show up as unexpected Unicode
                when the text is checked closely.
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-gray-700">
            Practically, the detector doesn't need to know which of these caused a
            given character to appear — the removal process is the same either way.
            But if you're publishing AI-assisted content at scale and want to
            confirm it's not carrying an unintended watermark, checking a sample
            through the tool before publishing is a reasonable habit.
          </p>
        </div>
      </section>

      {/* ================= SECURITY RISK: PROMPT INJECTION & PHISHING ================= */}
      <section className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            A Security Reason to Check: Hidden Instructions and Lookalike Text
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            Beyond formatting annoyances, invisible characters have a real security
            dimension worth knowing about, particularly as more workflows involve
            pasting text into AI tools or reviewing documents from unknown sources.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            Text embedded in a shared document, email, or web page can carry hidden
            instructions using invisible Unicode characters, positioned so they're
            invisible to a human reader but still get read as text by an AI system
            processing that content — a technique generally referred to as prompt
            injection. Running suspicious pasted content through a detector before
            feeding it into an AI tool or automated pipeline is a simple way to
            check for this kind of hidden payload before it has a chance to
            influence anything.
          </p>

          <p className="text-sm md:text-base leading-relaxed text-gray-700">
            A related but separate risk involves bidi (bidirectional) control
            characters, which can be used to visually reorder text so a filename,
            URL, or domain name displays differently than its actual underlying
            characters — a known technique in some phishing and homograph attacks.
            Pasting an unfamiliar link's display text into the detector reveals
            whether direction-control marks are altering what's actually shown
            versus what the raw characters really are.
          </p>
        </div>
      </section>

      {/* ================= WHEN INVISIBLE CHARACTERS ARE LEGITIMATE ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            When Hidden Characters Are Doing Their Job Correctly
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4 text-gray-700">
            The safety section above notes that not every invisible character is a
            problem — worth expanding on with specific, common examples, since
            removing the wrong one can visibly break text rather than clean it.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-gray-50 border border-[#4ADE80] rounded p-5 shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Emoji Sequences
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Combined emoji — a family emoji, a flag, or a skin-tone-modified
                gesture — are built from multiple individual emoji joined together
                with Zero Width Joiner (U+200D) characters. Removing the ZWJ splits
                one combined emoji back into several separate ones.
              </p>
            </div>

            <div className="bg-gray-50 border border-[#4ADE80] rounded p-5 shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Arabic, Persian &amp; Indic Scripts
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Zero Width Non-Joiner (U+200C) is a normal, necessary part of
                correctly rendering certain letter combinations in Persian, Arabic,
                and several Indic scripts — it controls whether adjacent letters
                visually connect. Stripping it from genuinely multilingual text can
                change how words render or read.
              </p>
            </div>

            <div className="bg-gray-50 border border-[#4ADE80] rounded p-5 shadow-sm">
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                Mixed-Direction Text
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Right-to-Left Mark and Left-to-Right Mark characters are the correct
                way to keep a Latin word or number readable inside a sentence
                written in Hebrew or Arabic. In genuinely bilingual content, these
                aren't hidden clutter — they're what keeps the layout correct.
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed text-gray-700 mt-6">
            As a general rule: for plain English usernames, slugs, and code, removing
            everything the detector flags is almost always safe. For any text that
            mixes scripts, includes emoji, or was written in a right-to-left
            language, it's worth reviewing what got flagged before hitting Remove.
          </p>
        </div>
      </section>
      {/* ================= USE CASES ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            When Should You Use a{" "}
            <span className="text-blue-600">Hidden Character Detector?</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-8 text-gray-700">
            Use the checker when text looks right but acts wrong. This happens
            often with copied content, blank names, AI drafts, web forms,
            comments, code snippets and text copied from rich editors.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
            {useCases.map((item) => (
              <div
                key={item}
                className="bg-gray-50 border border-[#4ADE80] rounded p-5 shadow-sm"
              >
                <p className="text-sm text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TABLE ================= */}
      <section className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Hidden Unicode Characters{" "}
            <span className="text-blue-600">Reference Table</span>
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6 text-gray-700">
            These are common characters that may appear invisible or hard to
            notice in normal text. The detector can help you find and clean
            them quickly.
          </p>

          <div className="overflow-x-auto bg-white border border-[#4ADE80] rounded shadow-sm">
            <table className="w-full text-left text-sm text-black">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 border-b">Tag</th>
                  <th className="px-4 py-3 border-b">Name</th>
                  <th className="px-4 py-3 border-b">Unicode</th>
                  <th className="px-4 py-3 border-b">Common Issue</th>
                </tr>
              </thead>

              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">ZWSP</td>
                  <td className="px-4 py-3 border-b">Zero Width Space</td>
                  <td className="px-4 py-3 border-b">U+200B</td>
                  <td className="px-4 py-3 border-b">
                    Hidden gaps inside words
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">ZWNJ</td>
                  <td className="px-4 py-3 border-b">
                    Zero Width Non Joiner
                  </td>
                  <td className="px-4 py-3 border-b">U+200C</td>
                  <td className="px-4 py-3 border-b">
                    Joining and text rendering issues
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">ZWJ</td>
                  <td className="px-4 py-3 border-b">Zero Width Joiner</td>
                  <td className="px-4 py-3 border-b">U+200D</td>
                  <td className="px-4 py-3 border-b">
                    Emoji or character joining changes
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">NBSP</td>
                  <td className="px-4 py-3 border-b">No Break Space</td>
                  <td className="px-4 py-3 border-b">U+00A0</td>
                  <td className="px-4 py-3 border-b">
                    Looks like normal space but behaves differently
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">BOM</td>
                  <td className="px-4 py-3 border-b">
                    Zero Width No Break Space
                  </td>
                  <td className="px-4 py-3 border-b">U+FEFF</td>
                  <td className="px-4 py-3 border-b">
                    File or pasted text issues
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 border-b">SHY</td>
                  <td className="px-4 py-3 border-b">Soft Hyphen</td>
                  <td className="px-4 py-3 border-b">U+00AD</td>
                  <td className="px-4 py-3 border-b">
                    Hidden hyphenation inside words
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= SAFETY ================= */}
      <section className="bg-white py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-start">

            <div className="bg-slate-800 rounded p-6 shadow-xl text-white">
              <h3 className="text-xl font-semibold mb-4">
                Good Cleanup Habits
              </h3>

              <ul className="list-disc list-inside space-y-3 text-sm text-slate-300">
                <li>Keep the original text if you are checking moderation cases.</li>
                <li>Use replace with space for normal paragraphs.</li>
                <li>Use remove for code, slugs, names and exact-match fields.</li>
                <li>Check AI generated text before publishing.</li>
                <li>Do not remove valid language marks blindly.</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">
                View First, Then{" "}
                <span className="text-blue-600">Clean Carefully</span>
              </h2>

              <p className="text-sm md:text-base leading-relaxed text-gray-700 mb-4">
                Not every invisible character is bad. Some are used in
                multilingual text, emoji sequences, right to left writing or
                special formatting. That is why the viewer matters. It lets you
                see what is hidden before you remove anything.
              </p>

              <p className="text-sm md:text-base leading-relaxed text-gray-700">
                For normal English text, usernames, code and copied AI content,
                most unexpected zero width or non printable characters can be
                removed safely. For language specific text, check the context
                before deleting direction marks or joiners.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-14 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Frequently Asked Questions
            </h2>

            <p className="text-black text-base leading-relaxed">
              These answers cover the most common problems users face while
              checking invisible text, hidden characters, AI copied content and
              zero width Unicode marks.
            </p>
          </div>

          <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl">
            <details className="group border-b border-slate-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>What is an invisible character detector?</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-slate-300 border-t border-slate-700 pt-3">
                It is a tool that scans pasted text and finds hidden Unicode
                characters, zero width spaces, non printable marks and blank
                characters that are not easy to see. It helps find illegal characters in text.
              </p>
            </details>

            <details className="group border-b border-slate-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>How can I remove invisible characters?</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-slate-300 border-t border-slate-700 pt-3">
                Paste your text into the detector, review the tagged preview,
                then click Remove Invisibles. You can also replace hidden marks
                with normal spaces.
              </p>
            </details>

            <details className="group border-b border-slate-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can this detect ChatGPT hidden characters?</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-slate-300 border-t border-slate-700 pt-3">
                Yes. Paste text copied from ChatGPT or another AI writing tool.
                The checker will show if hidden Unicode marks or unusual spaces
                are present.
              </p>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Can I view non printable characters online?</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <p className="mt-4 text-slate-300 border-t border-slate-700 pt-3">
                Yes. The invisible character viewer shows non printable
                characters as readable tags with Unicode code, name, category
                and nearby context.
              </p>
            </details>
          </div>
        </div>
      </section>

      <InvisibleFooter />
    </main>
  );
}