import InvisibleGenerator from "@/app/components/InvisibleGenerator";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import CopyPasteBlank from "@/app/components/CopyPasteBlank";
import RightSidebar from "@/app/components/RightSidebar";

/* ✅ Force Static */
export const dynamic = "force-static";
export const revalidate = false;

export const metadata = {
  title: "Blank Space Character HTML — Copy & Paste Codes for Web Developers (2026)",
  description:
    "Copy HTML entities and Unicode codes for blank space characters: &nbsp;, &#x3164;, &#x2800;, &#x3000;, &#x200B;. Compatibility guide, code examples, and troubleshooting for 2026.",
  alternates: {
    canonical: "https://invisiblemsg.com/blank-space-character-html/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invisible Text Generator",
    url: "https://invisiblemsg.com/blank-space-character-html/",
    description:
      "Copy HTML entities and Unicode codes for blank space characters: &nbsp;, &#x3164;, &#x2800;, &#x3000;, &#x200B;. Compatibility guide, code examples, and troubleshooting for 2026.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: [
      "HTML entity generator",
      "Unicode escape code generator",
      "Blank space character generator",
      "Copy with one click"
    ]
  },

  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I add a blank space in HTML?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use &nbsp; for a non-breaking space, or &#x3000; for a wide space. For multiple spaces, the entity can be repeated, such as &nbsp;&nbsp;&nbsp;."
        }
      },
      {
        "@type": "Question",
        name: "Which blank space character works everywhere?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "&nbsp; has universal browser support, is safe in every CMS, and renders well in email clients and screen readers, making it the most reliable choice overall."
        }
      },
      {
        "@type": "Question",
        name: "How do I insert an invisible character in HTML?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A numeric character reference such as &#x3164; (Hangul Filler) or &#x200B; (Zero Width Space) can be used directly in markup. Testing in target browsers and CMS first is recommended, since some editors strip these on save."
        }
      },
      {
        "@type": "Question",
        name: "Why does my HTML remove extra spaces?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "HTML's whitespace-collapsing rules treat consecutive spaces, tabs, and line breaks as a single space by default. To preserve multiple spaces, &nbsp; can be used repeatedly, or the content wrapped in a pre tag, or white-space: pre applied in CSS."
        }
      },
      {
        "@type": "Question",
        name: "What's the difference between &nbsp; and a regular space?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A regular space can be collapsed by HTML and is a valid point for the browser to wrap a line. &nbsp; renders the same visually but is never collapsed and prevents a line break at that point, useful for keeping a label and value together."
        }
      },
      {
        "@type": "Question",
        name: "Can I use invisible characters in email templates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It's risky. Characters like &#x200B; are often stripped by email clients such as Outlook and mobile mail apps. For email, &nbsp; and table-based padding or cellpadding are far more reliable for spacing."
        }
      },
      {
        "@type": "Question",
        name: "How do I create tab-like spacing in HTML?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Repeating &emsp; (for example &emsp;&emsp; for a double-tab width) works, or wrapping the text in a pre tag to preserve literal tab characters. For layout-level tab-stops, CSS Grid with fixed-width columns is more robust."
        }
      },
      {
        "@type": "Question",
        name: "Are invisible characters good for SEO?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Invisible characters should never be used to hide text, stuff keywords, or manipulate content for search engines, as doing so can be flagged as deceptive. They should be used only for legitimate formatting, with all visible, meaningful content kept in normal readable text."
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
        name: "Blank Space Character HTML",
        item: "https://invisiblemsg.com/blank-space-character-html/"
      }
    ]
  }
];

export default function BlankSpaceCharacterHtml() {
  return (
    <main className="min-h-screen bg-gray-50 text-black">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ================= HERO ================= */}
      <section className="xl:px-[69px] mx-auto px-4 pb-6 text-center text-black">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          Blank Space Character <span className="text-blue-600">HTML 2026</span>
        </h1>

        <p className="mt-6 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          When writing HTML, normal spaces often collapse, leaving your layout different from
          what you typed. Blank space character HTML entities and Unicode codes solve this by
          giving you precise, reliable spacing that browsers won't collapse.
        </p>

        <p className="mt-4 text-sm md:text-base leading-relaxed xl:px-[69px] mx-auto">
          On this page, you can quickly copy working HTML entities and Unicode codes like{" "}
          <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code>,{" "}
          <code className="bg-gray-200 px-1 rounded">&amp;#x3164;</code>, and{" "}
          <code className="bg-gray-200 px-1 rounded">&amp;#x200B;</code>, along with compatibility
          notes, code examples, and troubleshooting for 2026.
        </p>
      </section>

      <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight text-center">
        <span className="text-blue-600">Invisible Character Copy And Paste</span> for HTML &amp; CSS
      </h2>
      <p className="text-center text-black">
        The easiest way to get HTML entities and Unicode spacing codes is with a dedicated generator.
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
                  Invisible Character Generator HTML/CSS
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

      {/* ================= WHAT ARE BLANK SPACE CHARACTERS IN HTML ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            What Are Blank Space Character HTML Codes?
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Blank space character HTML codes are special entities and Unicode characters that
            create spacing in web pages where normal spaces would otherwise be collapsed.
            By default, HTML reduces multiple consecutive spaces down to a single space,
            making precise spacing control impossible without these techniques.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Common applications include:
          </p>

          <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2 mb-4">
            <li>Creating precise spacing in text layouts</li>
            <li>Preventing line breaks at specific points (e.g. between a title and a name)</li>
            <li>Adding invisible characters for formatting or placeholders</li>
            <li>Controlling whitespace in web forms and inputs</li>
            <li>Email template spacing that works consistently across clients</li>
          </ul>

          <p className="text-sm md:text-base leading-relaxed">
            There are three broad categories: <strong>visible spaces</strong> (
            <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code>,{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;ensp;</code>,{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;emsp;</code>) that create visible gaps,{" "}
            <strong>invisible characters</strong> (
            <code className="bg-gray-200 px-1 rounded">&amp;#x3164;</code>,{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;#x2800;</code>) for hidden formatting,
            and <strong>CSS alternatives</strong> like{" "}
            <code className="bg-gray-200 px-1 rounded">white-space</code>, margin, and padding.
          </p>
        </div>
      </section>

      {/* ================= COMPLETE REFERENCE TABLE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Complete HTML Spacing Reference (2026)
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            Here are the most useful HTML entities and Unicode characters for spacing, with their
            width and typical use case:
          </p>

          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Entity / Code</th>
                  <th className="text-left p-3 border-b">Name</th>
                  <th className="text-left p-3 border-b">Width</th>
                  <th className="text-left p-3 border-b">Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code></td>
                  <td className="p-3">Non-breaking space</td>
                  <td className="p-3">Standard</td>
                  <td className="p-3">Prevent line breaks; most compatible option</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;ensp;</code></td>
                  <td className="p-3">En space</td>
                  <td className="p-3">0.5em</td>
                  <td className="p-3">Medium gap between words or items</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;emsp;</code></td>
                  <td className="p-3">Em space</td>
                  <td className="p-3">1em</td>
                  <td className="p-3">Wide gap, paragraph-style indentation</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;thinsp;</code></td>
                  <td className="p-3">Thin space</td>
                  <td className="p-3">0.2em</td>
                  <td className="p-3">Narrow gap, fine typography</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x3164;</code></td>
                  <td className="p-3">Hangul Filler</td>
                  <td className="p-3">~1 char</td>
                  <td className="p-3">Fully invisible character, hidden formatting</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x2800;</code></td>
                  <td className="p-3">Braille Pattern Blank</td>
                  <td className="p-3">~1 char</td>
                  <td className="p-3">Invisible, but accessible to braille displays</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x3000;</code></td>
                  <td className="p-3">Ideographic Space</td>
                  <td className="p-3">Wide (CJK)</td>
                  <td className="p-3">Wide spacing for international/CJK content</td>
                </tr>
                <tr>
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x200B;</code></td>
                  <td className="p-3">Zero Width Space</td>
                  <td className="p-3">0 (hidden)</td>
                  <td className="p-3">Allow line-break points in long words/URLs</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm md:text-base leading-relaxed">
            <strong>Rule of thumb:</strong> use <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code>{" "}
            for anything that needs to be readable, accessible, and survive across CMS platforms
            and email clients. Reach for Unicode codes like{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;#x3164;</code> only when you specifically
            need a hidden/invisible character, and test thoroughly.
          </p>
        </div>
      </section>

      {/* ================= HTML METHODS ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            HTML Methods to Add Blank Spaces
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-start">

            {/* LEFT COLUMN */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                <span className="text-blue-600">1. HTML Entity Approach</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-3">
                The most compatible method — works everywhere, including older browsers, CMS
                platforms, and email clients.
              </p>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto mb-6">
                {`<p>This&nbsp;&nbsp;is a sentence with extra spaces.</p>
<p>Word&ensp;Word — Word&emsp;Word</p>
<p>Thin&thinsp;Space example</p>`}
              </pre>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                <span className="text-blue-600">2. Unicode Character Method</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-3">
                Use numeric character references for invisible or wide spacing characters:
              </p>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`<p>Start&#x3164;End <!-- Hangul Filler (invisible) --></p>
<p>Text&#x2800;Text <!-- Braille Blank --></p>
<p>Word&#x3000;Word <!-- Ideographic Wide Space --></p>`}
              </pre>
            </div>

            {/* RIGHT COLUMN */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                <span className="text-blue-600">3. CSS &amp; Structural Options</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-3">
                For most layout spacing needs, CSS is more maintainable than character entities:
              </p>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto mb-6">
                {`<pre>
Line 1
    Line 2 (with indents)
</pre>

<span style="white-space: pre;">Text   Text</span>
<div style="margin-left: 20px;">Indented content</div>`}
              </pre>

              <p className="text-sm md:text-base leading-relaxed mb-3">
                Useful CSS properties for spacing:
              </p>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li><code className="bg-gray-200 px-1 rounded">white-space: pre</code> — preserves all spacing exactly as typed</li>
                <li><code className="bg-gray-200 px-1 rounded">white-space: nowrap</code> — prevents line wrapping</li>
                <li><code className="bg-gray-200 px-1 rounded">margin</code> / <code className="bg-gray-200 px-1 rounded">padding</code> — visual spacing without characters</li>
                <li><code className="bg-gray-200 px-1 rounded">letter-spacing</code> — controls character spacing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMPATIBILITY GUIDE ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            HTML Blank Space Compatibility Guide
          </h2>

          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Method</th>
                  <th className="text-left p-3 border-b">Browser Support</th>
                  <th className="text-left p-3 border-b">CMS / Editor Safety</th>
                  <th className="text-left p-3 border-b">Email Client</th>
                  <th className="text-left p-3 border-b">Accessibility</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code></td>
                  <td className="p-3 text-green-600">✅ Universal</td>
                  <td className="p-3 text-green-600">✅ Always safe</td>
                  <td className="p-3 text-green-600">✅ Excellent</td>
                  <td className="p-3 text-green-600">✅ Screen reader friendly</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x3164;</code></td>
                  <td className="p-3 text-green-600">✅ Most browsers</td>
                  <td className="p-3 text-yellow-600">⚠️ May be stripped</td>
                  <td className="p-3 text-yellow-600">⚠️ Limited</td>
                  <td className="p-3 text-yellow-600">⚠️ Hidden from readers</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x2800;</code></td>
                  <td className="p-3 text-green-600">✅ Good support</td>
                  <td className="p-3 text-green-600">✅ Usually safe</td>
                  <td className="p-3 text-green-600">✅ Good</td>
                  <td className="p-3 text-green-600">✅ Braille compatible</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x3000;</code></td>
                  <td className="p-3 text-green-600">✅ Universal</td>
                  <td className="p-3 text-green-600">✅ Safe</td>
                  <td className="p-3 text-green-600">✅ Good</td>
                  <td className="p-3 text-green-600">✅ Standard spacing</td>
                </tr>
                <tr>
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">&amp;#x200B;</code></td>
                  <td className="p-3 text-yellow-600">⚠️ Sometimes stripped</td>
                  <td className="p-3 text-red-600">❌ Often removed</td>
                  <td className="p-3 text-red-600">❌ Poor</td>
                  <td className="p-3 text-yellow-600">⚠️ Invisible</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Content Management Systems</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li><strong>WordPress:</strong> supports all HTML entities; may strip some raw Unicode in the visual editor</li>
                <li><strong>Drupal:</strong> good Unicode support, respects HTML entities</li>
                <li><strong>Shopify:</strong> safe with standard entities; test Unicode characters in theme code</li>
                <li><strong>Squarespace:</strong> limited Unicode support — stick to standard entities</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Email Clients</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li><strong>Gmail:</strong> excellent support for standard entities</li>
                <li><strong>Outlook:</strong> mixed Unicode support — prefer standard entities</li>
                <li><strong>Apple Mail:</strong> good Unicode character support</li>
                <li><strong>Mobile clients:</strong> variable support — test thoroughly before sending</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= REAL WORLD EXAMPLES ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Real-World Code Examples
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">E-commerce Product Listing</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`<div class="product">
  <h3>Product Name</h3>
  <p>Price:&nbsp;$29.99&emsp;&emsp;Stock:&nbsp;5&nbsp;left</p>
  <p>Size:&nbsp;M&nbsp;&nbsp;|&nbsp;&nbsp;Color:&nbsp;Blue</p>
</div>`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Contact Information</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`<address>
  John&nbsp;Smith<br>
  123&nbsp;Main&nbsp;Street<br>
  City,&nbsp;State&nbsp;12345<br>
  Phone:&nbsp;(555)&nbsp;123-4567
</address>`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Navigation Menu Spacing</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`<nav>
  <a href="/">Home</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="/about">About</a>&nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="/contact">Contact</a>
</nav>`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Form Label Alignment</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`<form>
  <label>First&nbsp;Name:&nbsp;&nbsp;</label>
  <input type="text" name="firstname"><br>
  <label>Email&nbsp;Address:</label>
  <input type="email" name="email">
</form>`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CSS UNICODE CODES ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            CSS Unicode Escape Codes
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            In stylesheets and CSS-generated content (like <code className="bg-gray-200 px-1 rounded">content: "\\..."</code>),
            you'll often need Unicode escape sequences rather than HTML entities:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">CSS Escape</th>
                  <th className="text-left p-3 border-b">Name</th>
                  <th className="text-left p-3 border-b">Typical Use</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">\0000A0</code></td>
                  <td className="p-3">No-Break Space</td>
                  <td className="p-3">Visible spacing in <code className="bg-gray-100 px-1 rounded">content</code> pseudo-elements</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">\2060</code></td>
                  <td className="p-3">Word Joiner</td>
                  <td className="p-3">Invisible joiner that prevents line breaks</td>
                </tr>
                <tr>
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">\200E</code></td>
                  <td className="p-3">Left-to-Right Mark</td>
                  <td className="p-3">Subtle directional spacer for mixed-direction text</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
            {`.label::after {
  content: "\\0000A0";
}

.no-wrap-join {
  content: "\\2060";
}`}
          </pre>
        </div>
      </section>

      {/* ================= TROUBLESHOOTING ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 text-black">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Common HTML Spacing Problems &amp; Solutions
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-10">

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Multiple Spaces Being Collapsed</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-2">
                <strong>Problem:</strong> HTML reduces multiple spaces to a single space.
              </p>
              <pre className="bg-gray-900 text-green-400 text-xs rounded p-3 overflow-x-auto">
                {`<!-- Wrong -->
<p>Text     with     spaces</p>

<!-- Right -->
<p>Text&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;with&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;spaces</p>`}
              </pre>
            </div>

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Unwanted Line Breaks</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-2">
                <strong>Problem:</strong> text wraps in awkward places, splitting labels from values.
              </p>
              <pre className="bg-gray-900 text-green-400 text-xs rounded p-3 overflow-x-auto">
                {`<p>Mr.&nbsp;John Smith</p>
<p>Phone:&nbsp;555-1234</p>`}
              </pre>
            </div>

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">CMS Stripping Invisible Characters</span>
              </h3>
              <p className="text-sm md:text-base leading-relaxed mb-2">
                <strong>Solutions:</strong>
              </p>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed">
                <li>Use standard HTML entities instead of raw Unicode</li>
                <li>Switch to CSS-based spacing methods</li>
                <li>Use <code className="bg-gray-200 px-1 rounded">&lt;pre&gt;</code> tags for exact spacing</li>
                <li>Implement custom CSS classes for consistent spacing</li>
              </ul>
            </div>

            <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Inconsistent Cross-Browser Rendering</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs rounded p-3 overflow-x-auto">
                {`/* Ensure consistent spacing */
.consistent-spacing {
  white-space: pre-wrap;
  font-family: monospace;
  letter-spacing: 0;
}`}
              </pre>
            </div>
          </div>

          <div className="bg-gray-50 border rounded border-[#4ADE80] p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              <span className="text-blue-600">Email Template Spacing Issues</span>
            </h3>
            <p className="text-sm md:text-base leading-relaxed mb-3">
              <strong>Problem:</strong> inconsistent spacing across email clients.{" "}
              <strong>Solution:</strong> use table-based layouts with padding instead of relying
              on entities for layout spacing:
            </p>
            <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
              {`<table cellspacing="0" cellpadding="0">
  <tr>
    <td style="padding-right: 20px;">Content</td>
    <td>More content</td>
  </tr>
</table>`}
            </pre>
          </div>
        </div>
      </section>

      {/* ================= BEST PRACTICES ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
            Best Practices for HTML Blank Spaces
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Accessibility</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Use <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code> for meaningful spacing that should be announced</li>
                <li>Avoid excessive invisible characters that confuse screen readers</li>
                <li>Test with screen reading software</li>
                <li>Provide alt text for spatial layouts</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">SEO Impact</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>Don't use invisible characters to manipulate keyword density</li>
                <li>Maintain a readable content structure</li>
                <li>Use semantic HTML alongside spacing techniques</li>
                <li>Never hide text content with invisible characters</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Performance</span>
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base leading-relaxed space-y-2">
                <li>CSS-based spacing often performs better than character-based</li>
                <li>Minimize excessive HTML entities</li>
                <li>Use CSS classes for repeated spacing patterns</li>
                <li>Compress HTML when using many spacing characters</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* ================= JSX / REACT HANDLING ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Using Blank Spaces in JSX / React
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            One thing most HTML guides don't cover: writing{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code> directly inside JSX
            doesn't work the way it does in plain HTML. JSX treats <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code>{" "}
            as literal text — React renders the characters{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code> on the page instead of a
            space, because JSX doesn't parse HTML entities the same way an .html file does.
            This is a common reason a spacing fix that works in a static HTML file breaks
            silently after being ported into a React component.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            The fix is to use the actual Unicode escape inside a JavaScript expression,
            since JSX expressions inside curly braces are parsed as JavaScript, not HTML:
          </p>

          <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto mb-4">
            {`// Wrong — renders the literal text "&nbsp;" on screen
<p>Price:&nbsp;$29.99</p>

// Right — renders an actual non-breaking space
<p>Price:{'\\u00A0'}$29.99</p>

// Also works — JSX text content can include a raw Unicode char directly
<p>Price:{"\u00A0"}$29.99</p>`}
          </pre>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Based on how JSX whitespace rules work, another detail worth knowing is that
            JSX collapses whitespace between elements on separate lines by default —
            similar to HTML, but with its own specific rules around newlines and indentation.
            A non-breaking space inside a template literal or string is not affected by
            this collapsing, since it's treated as a JavaScript string value rather than
            raw JSX whitespace.
          </p>

          <p className="text-sm md:text-base leading-relaxed">
            For Tailwind-based projects (as used throughout this site), CSS-based spacing —{" "}
            <code className="bg-gray-200 px-1 rounded">gap</code>,{" "}
            <code className="bg-gray-200 px-1 rounded">space-x-*</code>,{" "}
            <code className="bg-gray-200 px-1 rounded">mr-*</code> — is generally preferable
            to inline Unicode characters for layout spacing, and the Unicode escape approach
            above should be reserved for cases where a literal non-breaking character inside
            text content is specifically needed, such as preventing a price and currency
            symbol from wrapping onto separate lines.
          </p>
        </div>
      </section>

      {/* ================= MARKDOWN HANDLING ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Blank Spaces in Markdown
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Markdown — used in README files, many CMS content fields, and static site
            generators — has its own whitespace rules that are different from both raw
            HTML and JSX, and most HTML-focused guides skip this entirely.
          </p>

          <p className="text-sm md:text-base leading-relaxed mb-4">
            Standard Markdown collapses multiple spaces within a line down to one, exactly
            like HTML does, since most Markdown processors compile down to HTML anyway. But
            Markdown adds its own special case: two or more trailing spaces at the end of a
            line create a line break when rendered — a detail that's easy to lose
            accidentally, since most code editors trim trailing whitespace on save.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div className="bg-gray-50 border rounded p-5">
              <h3 className="text-base font-bold text-gray-900 mb-3">In Markdown source</h3>
              <pre className="bg-gray-900 text-green-400 text-xs rounded p-3 overflow-x-auto">
                {`Line one··
Line two`}
              </pre>
              <p className="text-xs text-gray-500 mt-2">
                (·· represents two trailing spaces — invisible in most editors)
              </p>
            </div>
            <div className="bg-gray-50 border rounded p-5">
              <h3 className="text-base font-bold text-gray-900 mb-3">Reliable alternative</h3>
              <pre className="bg-gray-900 text-green-400 text-xs rounded p-3 overflow-x-auto">
                {`Line one\\
Line two`}
              </pre>
              <p className="text-xs text-gray-500 mt-2">
                A backslash at line-end forces a break in most Markdown flavors, without relying on invisible trailing spaces
              </p>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed">
            For preserving multiple spaces inside a line of Markdown, the same HTML
            entities from the reference table above still work, since Markdown renderers
            generally pass raw HTML entities straight through to the compiled output —{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code> in a Markdown file
            behaves the same as it would in a plain HTML file. Raw Unicode characters like{" "}
            <code className="bg-gray-200 px-1 rounded">&amp;#x200B;</code>, however, are more
            likely to be silently stripped by static site generators during the Markdown-to-HTML
            build step, so it's worth checking the rendered output rather than assuming it survived.
          </p>
        </div>
      </section>

      {/* ================= CSS WHITE-SPACE PROPERTY COMPARISON ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            CSS <code className="bg-gray-200 px-1 rounded">white-space</code> — Full Property Comparison
          </h2>

          <p className="text-sm md:text-base leading-relaxed mb-6">
            The article above uses <code className="bg-gray-200 px-1 rounded">white-space: pre</code>{" "}
            for a couple of examples, but that's only one of six values this property accepts.
            Based on how each value handles collapsing and wrapping differently, picking the
            right one avoids reaching for <code className="bg-gray-200 px-1 rounded">&amp;nbsp;</code>{" "}
            entities in cases where a single CSS rule would do the same job more reliably.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm md:text-base border border-gray-200 rounded">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Value</th>
                  <th className="text-left p-3 border-b">Collapses Spaces?</th>
                  <th className="text-left p-3 border-b">Wraps Lines?</th>
                  <th className="text-left p-3 border-b">Honors Newlines?</th>
                  <th className="text-left p-3 border-b">Typical Use</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">normal</code></td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">No</td>
                  <td className="p-3">Default browser behavior</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">nowrap</code></td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">No</td>
                  <td className="p-3">No</td>
                  <td className="p-3">Single-line labels, badges</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">pre</code></td>
                  <td className="p-3">No</td>
                  <td className="p-3">No</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Code blocks, exact spacing</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">pre-wrap</code></td>
                  <td className="p-3">No</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Preformatted text that still needs to wrap on small screens</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">pre-line</code></td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">User-submitted text where line breaks matter but extra spaces don't</td>
                </tr>
                <tr>
                  <td className="p-3"><code className="bg-gray-100 px-1 rounded">break-spaces</code></td>
                  <td className="p-3">No</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Yes</td>
                  <td className="p-3">Preserves trailing spaces even at a wrapped line end — useful for diff/code viewers</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm md:text-base leading-relaxed">
            <code className="bg-gray-200 px-1 rounded">pre-line</code> is the one most often
            overlooked: it's the closest CSS equivalent to how Markdown-style line breaks
            behave, since it respects newline characters in the source while still
            collapsing repeated spaces and allowing normal responsive wrapping — often a
            better fit than <code className="bg-gray-200 px-1 rounded">pre-wrap</code> for
            rendering user-submitted comments or descriptions that include line breaks.
          </p>
        </div>
      </section>
      {/* ================= ALTERNATIVE METHODS ================= */}
      <section className="bg-white py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-4 text-black">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            Alternative Spacing Methods (Recommended for New Projects)
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">CSS-Based Spacing</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`.text-spacing {
  margin-right: 2em;
  padding-left: 1em;
  letter-spacing: 0.1em;
}`}
              </pre>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                <span className="text-blue-600">Flexbox / Grid Layout</span>
              </h3>
              <pre className="bg-gray-900 text-green-400 text-xs md:text-sm rounded p-4 overflow-x-auto">
                {`.spaced-container {
  display: flex;
  justify-content: space-between;
  gap: 20px;
}`}
              </pre>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed mt-6">
            For layout and visual spacing, CSS Flexbox, Grid, margin, and padding are almost
            always preferable to spacing characters — they're easier to maintain, more
            accessible, and behave consistently across responsive breakpoints.
          </p>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-gray-50 py-16 border-t">
        <div className="xl:px-[69px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="text-blue-600">FAQ —</span> Blank Space Character HTML
            </h2>

            <p className="text-base leading-relaxed">
              Here are clear, short answers to the questions developers usually ask about
              HTML spacing characters, invisible characters, and email/CMS compatibility.
            </p>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="bg-white rounded-xl p-6 space-y-4 shadow-xl border border-gray-200">

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>How do I add a blank space in HTML?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  Use <code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code> for a non-breaking
                  space, or <code className="bg-gray-100 px-1 rounded">&amp;#x3000;</code> for a wide
                  space. For multiple spaces, repeat the entity:{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;nbsp;&amp;nbsp;&amp;nbsp;</code>.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>Which blank space character works everywhere?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  <code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code> has universal browser
                  support, is safe in every CMS, and renders well in email clients and screen
                  readers — making it the most reliable choice overall.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>How do I insert an invisible character in HTML?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  Use a numeric character reference such as{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;#x3164;</code> (Hangul Filler) or{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;#x200B;</code> (Zero Width Space)
                  directly in your markup. Test in your target browsers and CMS first, as some
                  editors strip these on save.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>Why does my HTML remove extra spaces?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  HTML's whitespace-collapsing rules treat consecutive spaces, tabs, and line
                  breaks as a single space by default. To preserve multiple spaces, use{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code> repeatedly, or wrap
                  the content in a <code className="bg-gray-100 px-1 rounded">&lt;pre&gt;</code> tag
                  or apply <code className="bg-gray-100 px-1 rounded">white-space: pre</code> in CSS.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>What's the difference between &amp;nbsp; and a regular space?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  A regular space can be collapsed by HTML and is a valid point for the browser to
                  wrap a line. <code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code> renders
                  the same visually but is never collapsed and prevents a line break at that point —
                  useful for keeping a label and value, or a number and unit, together.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>Can I use invisible characters in email templates?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  It's risky. Characters like{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;#x200B;</code> are often stripped
                  by email clients such as Outlook and mobile mail apps. For email,{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;nbsp;</code> and table-based
                  padding/cellpadding are far more reliable for spacing.
                </p>
              </div>
            </details>

            <details className="group border-b border-gray-200 pb-4">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>How do I create tab-like spacing in HTML?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  Repeat <code className="bg-gray-100 px-1 rounded">&amp;emsp;</code> (e.g.{" "}
                  <code className="bg-gray-100 px-1 rounded">&amp;emsp;&amp;emsp;</code> for a
                  double-tab width), or wrap the text in a{" "}
                  <code className="bg-gray-100 px-1 rounded">&lt;pre&gt;</code> tag to preserve
                  literal tab characters. For layout-level tab-stops, CSS Grid with fixed-width
                  columns is more robust.
                </p>
              </div>
            </details>

            <details className="group">
              <summary className="cursor-pointer list-none flex justify-between items-center text-gray-900 font-medium">
                <h3>Are invisible characters good for SEO?</h3>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              <div className="mt-4 text-gray-700 border-t border-gray-200 pt-3">
                <p>
                  No — invisible characters should never be used to hide text, stuff keywords, or
                  manipulate content for search engines. Doing so can be flagged as deceptive by
                  search engines. Use them only for legitimate formatting (like preventing awkward
                  line breaks), and keep all visible, meaningful content in normal readable text.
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