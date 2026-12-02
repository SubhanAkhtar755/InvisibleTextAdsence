import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "How to Send Invisible Text & Invisible Ink – Complete Guide",
  description:
    "Learn how to send invisible text and invisible ink messages with Unicode or HTML/CSS. Step-by-step guide for TikTok, Instagram, WhatsApp, and more.",
  alternates: {
    canonical: "https://invisiblemsg.com/invisible-text-information/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/invisible-text-information/",
    description:
      "Learn how to send invisible text and invisible ink messages with Unicode or HTML/CSS. Step-by-step guide for TikTok, Instagram, WhatsApp, and more.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "Zero-width space generator",
      "Invisible Text creator",
      "Blank message sender",
      "Invisible ink explanation",
      "HTML & CSS hidden text methods",
      "Copy with one click"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How Blank, Invisible, and Empty Characters Differ",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Blank text and empty text are not the same thing. Basically, empty text means nothing is written at all, but on the other hand, invisible text contains hidden characters. Empty Text: No character is written, it is completely empty. Blank Text: Space or Unicode characters are written. Invisible Characters: These are zero-width characters. They are not visible, but the system detects them as real text."
        }
      },
      {
        "@type": "Question",
        name: "Mixing Invisible Characters with Normal Text",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Invisible text can also be inserted inside normal text. When sending a message with long extra space, Unicode characters are used because the system usually removes extra spaces typed with a normal keyboard. However, excessive use of invisible text can sometimes break the page layout. It is commonly used to create extra spaces, format bios, adjust text alignment, and create hidden breaks."
        }
      },
      {
        "@type": "Question",
        name: "Do Screen Readers Detect Invisible Text?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sometimes screen readers detect Unicode characters, especially if they affect spacing. Text hidden using opacity or CSS methods may also be visible in accessibility tools. That is why it is important to consider accessibility when using invisible text."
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
        name: "Invisible Text Information",
        item: "https://invisiblemsg.com/invisible-text-information/"
      }
    ]
  }
];


export default function InvisibleTextInformation() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">

 {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* HERO */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          How to Send Invisible Text  <span className="text-blue-600">& Invisible Ink</span>
        </h1>
        <p className="mt-4     xl:px-[69px] mx-auto">
          Invisible text and invisible ink are two different ways of hiding messages. Many users search how invisible ink works, how to send an invisible message, and how to make text invisible, but they often get confused between these methods.
        </p>
        <p className="mt-4     xl:px-[69px] mx-auto">
          Invisible text usually works with special Unicode characters such as zero-width spaces. These characters do not show any visible space on the screen but are still recognized as real text. It is commonly used in blank names, WhatsApp messages, Facebook comments, adjusting layouts, and creating <a href="/invisible-name-tiktok/" className="text-blue-600 underline hover:text-blue-500">TikTok bios</a>.        </p>
        <p className="mt-4     xl:px-[69px] mx-auto">
          On the other hand, invisible ink is a hiding effect. The text exists normally but appears blurred and is revealed after an action or interaction.        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        Blank message Copy Paste  <span className="text-blue-600">2026</span>
      </h2>
      <CopyPasteBlank />
      {/* ================= TOOL SECTION ================= */}
      <section className="xl:px-[69px] mx-auto px-2 pb-12">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* LEFT: Main Tool */}
          <div className="flex-1 min-w-0">
            <div className="bg-white border border-[#4ADE80] shadow-xl rounded overflow-hidden">

              <header className="flex justify-between items-center px-5 py-4 bg-gradient-to-r from-blue-500 to-green-400">
                <h2 className="text-white text-base md:text-lg font-semibold">
                  Make Invisible Text Generator | Guide
                </h2>
                <a href="#" target="-blank" aria-label="External Link" className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center shadow border text-white font-bold" >[  ]</a>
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
      {/* DIFFERENCE SECTION */}
      <section className="bg-white py-16 border-t text-black">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Invisible Text vs Invisible Ink  <span className="text-blue-600">– Key Differences</span>
          </h2>
          <p className="mb-4">When users try to hide text online, they usually think there is only one method. However, invisible text and <a href="/invisible-ink-for-iphone/" className="text-blue-600 underline hover:text-blue-500">invisible ink</a> serve different purposes. One method uses Unicode characters, while the other works in a completely different way. <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible text</a> is created using special hidden characters, whereas invisible ink appears as normal text but looks blurred or hidden until an interaction reveals it on the screen.</p>
          <table className="w-full border border-[#4ADE80] text-left text-black">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">Feature</th>
                <th className="p-2 border">Invisible Text</th>
                <th className="p-2 border">Invisible Ink</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border">How it works</td>
                <td className="p-2 border">Uses Unicode characters</td>
                <td className="p-2 border">Uses visual masking or blur effect</td>
              </tr>
              <tr>
                <td className="p-2 border">Visibility</td>
                <td className="p-2 border">Looks completely blank</td>
                <td className="p-2 border">Text is hidden visually</td>
              </tr>
              <tr>
                <td className="p-2 border">Technical base</td>
                <td className="p-2 border">Zero-width or special characters</td>
                <td className="p-2 border">Visual display effect</td>
              </tr>
              <tr>
                <td className="p-2 border">Permanence</td>
                <td className="p-2 border">Stays until manually removed</td>
                <td className="p-2 border">Hidden until revealed</td>
              </tr>
              <tr>
                <td className="p-2 border">Use case</td>
                <td className="p-2 border">Blank usernames, spacing, formatting</td>
                <td className="p-2 border">Temporary hidden messages</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-4">Invisible ink only creates a visual effect that changes how the message appears on the screen. It does not modify the actual text structure.</p>
        </div>
      </section>

      {/* UNICODE GUIDE */}
      <section className="bg-gray-50 py-16 border-t text-black">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            How to Send Invisible Text  <span className="text-blue-600">(Unicode Method)</span>
          </h2>
          <p className="mb-4">Invisible text is actually not a normal blank space. It is built with special Unicode characters that show nothing on the screen, but the system still detects them as real text. These characters are called zero-width characters because they do not have any visible width.</p>
          <p className="mb-4">When you send invisible text, it cannot be typed manually on the keyboard. Instead, you use a Unicode input method or an invisible text generator tool. In the generator tool, you can copy zero-width spaces and other blank characters, then paste them in different places like <a href="/invisible-name-discord/" className="text-blue-600 underline hover:text-blue-500">discord bios</a>, Snapchat messages, and <a href="/blank-space-instagram/" className="text-blue-600 underline hover:text-blue-500">Instagram usernames</a>. Portuguese speakers can read this guide in their language here: <a href="/br/caractere-invisivel/" className="text-blue-600 underline hover:text-blue-500">Espaço Invisível</a>.</p>
          <p>This method is mostly used for adjusting layouts, adding spacing in designs, and creating blank usernames, as discussed above. However, one important thing is that some platforms detect and remove invisible characters. So it is better to test the text in a preview before using it.</p>
          {/* FULL-WIDTH BOTTOM IMAGE */}
          <div className="mt-10 w-full">
            <img
              src="/invisibleTextInformation.webp" // apni full-width image path yahan lagayen
              alt="How to guide , invisible text explain"
              className="w-full h-auto object-cover border"
              loading="lazy"
            />
          </div>
        </div>

      </section>

      {/* INVISIBLE INK EXPLANATION */}
      <section className="bg-white py-16 border-t text-black">
        <div className="xl:px-[69px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            How Invisible Ink Style Text Works
          </h2>

          <p className="mb-4">
            Invisible ink style text does not depend on Unicode. It does not use any zero-width or <a href="https://www.scribd.com/document/1012700830/Invisible-Text-Generator-Copy-Blank" className="text-blue-600 underline hover:text-blue-500" target="_blank">hidden characters</a>. It only works as a visual-level effect.
          </p>
          <p className="mb-4">In this method, the text is written normally and a visual effect is applied, such as blur, mask, or overlay. When the user performs an action like hover, click, or tap, the text is revealed and becomes visible on the screen.</p>
          <p className="mb-4">The text is normally written in the system; it is not deleted or changed. It is only temporarily hidden from display.</p>
          <p className="mb-2"><strong>These techniques are mostly used for:</strong></p>
          <ol className="list-disc list-inside space-y-1 0"><li>Creating a privacy effect</li><li>Showing surprise messages</li><li>Interactive UI design</li><li>Frontend animations</li></ol>
        </div>
      </section>

      {/* HTML CSS */}
      <section className="bg-gray-50 py-20 border-t text-black">
        <div className="xl:px-[69px] mx-auto px-4">

          <div className=" mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Make Text Invisible <span className="text-blue-600"> Using HTML & CSS</span>
            </h2>
            <p className="xl:px-[69px]  text-gray-700 mb-3">
              Make text invisible using HTML and CSS is totally different in unicode methods. Here the text normally written in HTML, But the CSS hide the text in the screen. Its means the text was appear in code, but user was not seen this.
            </p>
            <p className="text-sm text-blue-600 font-medium">
              Note: HTML & CSS method only hides text visually. It does not create real invisible characters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-1">



            {/* Using visibility */}
            <div className="bg-white rounded-xl shadow-sm border border-[#4ADE80] p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">
                Using visibility: hidden;
              </h3>

              <ul className="list-disc pl-5 mb-4 space-y-1 text-gray-700 text-sm">
                <li>Text is Invisible</li>
                <li>But the Space was already taken in the page</li>
              </ul>

              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
                {`.hidden {
  visibility: hidden;
}`}
              </pre>
            </div>
            {/* Using color */}
            <div className="bg-white rounded-xl shadow-sm border border-[#4ADE80] p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">
                Using color: transparent;
              </h3>

              <ul className="list-disc pl-5 mb-4 space-y-1 text-gray-700 text-sm">
                <li>Text is not visible, why not the color is transparent</li>
                <li>But select the text to highlight it</li>
              </ul>

              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
                {`.hidden {
  color: transparent;
}`}
              </pre>
            </div>


            {/* Using display */}
            <div className="bg-white rounded-xl shadow-sm border border-[#4ADE80] p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">
                Using display: none;
              </h3>

              <ul className="list-disc pl-5 mb-4 space-y-1 text-gray-700 text-sm">
                <li>Text was completely remove on the page</li>
                <li>Also remove the layout space</li>
                <li>And screen reader also not read this</li>
              </ul>

              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
                {`.hidden {
  display: none;
}`}
              </pre>
            </div>
            {/* Using opacity */}
            <div className="bg-white rounded-xl shadow-sm border border-[#4ADE80] p-6 hover:shadow-md transition">
              <h3 className="font-semibold text-lg mb-3 text-blue-600">
                Using opacity: 0;
              </h3>

              <ul className="list-disc pl-5 mb-4 space-y-1 text-gray-700 text-sm">
                <li>Text was transparent</li>
                <li>Space also exists</li>
                <li>Screen reader detect this text</li>
              </ul>

              <pre className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm overflow-x-auto">
                {`<p class="hidden">Hidden Text</p>

.hidden { opacity: 0; }`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t py-14">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Common Questions <span className="text-blue-600"> About Invisible Text</span>
            </h2>
            <p className="text-black text-base leading-relaxed">
              Clear the practical confusions about invisible text with some common questions that most users search on Google and other platforms.
            </p>
          </div>

          {/* RIGHT SIDE - ACCORDION */}
          <div className="bg-slate-800 rounded p-6 space-y-4 shadow-xl ">

            <details className="group border-b border-slate-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Q: How Blank, Invisible, and Empty Characters Differ</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <div className="mt-4 text-white border-t pt-2 space-y-2">
                <p>
                  Blank text and empty text are not the same thing. Basically, empty text means nothing is written at all, but on the other hand, invisible text contains hidden characters.
                </p>
                <ul className="list-disc pl-6">
                  <li><strong>Empty Text:</strong> No character is written. It is completely empty.</li>
                  <li><strong>Blank Text:</strong> Space or Unicode characters are written.</li>
                  <li><strong>Invisible Characters:</strong> These are zero-width characters. They are not visible, but the system detects them as real text.</li>
                </ul>
              </div>
            </details>

            <details className="group border-b border-slate-700 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Q: Mixing Invisible Characters with Normal Text</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <div className="mt-4 text-white border-t pt-2 space-y-2">
                <p>
                  Invisible text can also be inserted inside normal text. When sending a message with long extra space, Unicode characters are used because the system usually removes extra spaces typed with a normal keyboard.
                </p>
                <p>
                  However, excessive use of invisible text can sometimes break the page layout.
                </p>
                <p className="font-medium text-gray-800">
                  It is commonly used to:
                </p>
                <ul className="list-disc pl-6">
                  <li>Create extra spaces</li>
                  <li>Format bios</li>
                  <li>Adjust text alignment</li>
                  <li>Create hidden breaks</li>
                </ul>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-white font-medium">
                <h3>Q: Do Screen Readers Detect Invisible Text?</h3>
                <span className="transition-transform group-open:rotate-180">
                  ▼
                </span>
              </summary>
              <div className="mt-4 text-white border-t pt-2">
                <p>
                  Sometimes screen readers detect Unicode characters, especially if they affect spacing. Text hidden using opacity or CSS methods may also be visible in accessibility tools.
                </p>
                <p>
                  That is why it is important to consider accessibility when using invisible text.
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