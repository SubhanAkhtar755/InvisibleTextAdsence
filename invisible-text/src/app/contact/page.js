// contact/page.jsx — InvisibleMsg.com  (Next.js App Router)
// ─────────────────────────────────────────────────────────────
// Updates vs previous version:
//  • Added "Legal, Privacy & Security Requests" section
//    - GDPR/CCPA-style data requests routed clearly
//    - Security/vulnerability disclosure path (responsible disclosure)
//  • Everything else kept as-is (already strong: FAQ schema, ContactPage
//    schema, breadcrumb, contact-reason grid, tips section, social links)
// ─────────────────────────────────────────────────────────────

import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import {
  FaEnvelope, FaFacebook, FaInstagram,
  FaCheckCircle, FaShieldAlt, FaBug,
  FaLightbulb, FaTools, FaClock, FaQuestionCircle,
} from "react-icons/fa";

// ─── METADATA ────────────────────────────────────────────────
export const metadata = {
  title: "Contact InvisibleMsg.com – Support, Bug Reports & Feedback",
  description:
    "Need help with invisible characters, blank text, or Unicode tools? Contact InvisibleMsg.com by email or social media. We reply personally within 1–3 business days.",
  alternates: {
    canonical: "https://invisiblemsg.com/contact/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact InvisibleMsg.com",
    url: "https://invisiblemsg.com/contact/",
    description:
      "Need help with invisible characters, blank text, or Unicode tools? Contact InvisibleMsg.com by email or social media. We reply personally within 1–3 business days.",
    inLanguage: "en-US",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How quickly will you reply?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Replies to all messages typically come within 1-3 business days. Every message is read personally, with no automated responses.",
        },
      },
      {
        "@type": "Question",
        name: "Do you reply on social media?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Direct messages on Facebook or Instagram are answered too, though email is usually faster.",
        },
      },
      {
        "@type": "Question",
        name: "Can I suggest a new Unicode character or tool?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Feature requests are welcome. Describing the Unicode character or tool needed helps it get reviewed for a future update.",
        },
      },
      {
        "@type": "Question",
        name: "Do you store the data I send through your tools?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. The invisible character and text tools process everything client-side in the browser, and the text copied or pasted is not stored or logged.",
        },
      },
      {
        "@type": "Question",
        name: "How do I report a security issue?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Email us with 'Security' in the subject line along with steps to reproduce the issue. We ask that you avoid public disclosure until a fix is confirmed.",
        },
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://invisiblemsg.com/contact/" },
    ],
  },
];

// ─── STATIC DATA ──────────────────────────────────────────────
const CONTACT_REASONS = [
  {
    icon: <FaTools className="text-blue-500 text-lg" />,
    title: "Tool Not Working",
    desc: "Invisible character not copying, the detector giving wrong results, or any tool behaving unexpectedly on your device or browser.",
  },
  {
    icon: <FaBug className="text-red-400 text-lg" />,
    title: "Bug Report",
    desc: "Found a technical error, broken layout, or something that looks wrong? Describe exactly what happened and we will investigate.",
  },
  {
    icon: <FaCheckCircle className="text-green-500 text-lg" />,
    title: "Platform Compatibility",
    desc: "An invisible character or fancy text style is not working on WhatsApp, Discord, Instagram, TikTok, or another platform we list as supported.",
  },
  {
    icon: <FaLightbulb className="text-yellow-500 text-lg" />,
    title: "Feature Suggestion",
    desc: "Have an idea for a new tool, a missing Unicode character category, or an improvement to an existing feature? We would love to hear it.",
  },
  {
    icon: <FaShieldAlt className="text-purple-500 text-lg" />,
    title: "Content Correction",
    desc: "Spotted incorrect information, an outdated platform note, or a documentation error? Please let us know so we can fix it promptly.",
  },
  {
    icon: <FaEnvelope className="text-blue-500 text-lg" />,
    title: "General Inquiry",
    desc: "Any other question about InvisibleMsg.com, our Unicode character tools, or how we handle privacy and user data.",
  },
];

const FAQ_ITEMS = [
  {
    q: "How quickly will you reply?",
    a: "We aim to respond to all messages within 1–3 business days. We read every message personally — no automated responses.",
  },
  {
    q: "Do you reply on social media?",
    a: "Yes. You can send us a direct message on Facebook or Instagram and we will get back to you, though email is usually faster.",
  },
  {
    q: "Can I suggest a new Unicode character or tool?",
    a: "Absolutely. Feature requests are welcome. Describe the Unicode character or tool you need and we will review it for a future update.",
  },
  {
    q: "Do you store the data I send through your tools?",
    a: "No. Our invisible character and text tools process everything client-side in your browser. We do not store or log the text you copy or paste.",
  },
  {
    q: "How do I report a security issue?",
    a: "Email us with \"Security\" in the subject line along with steps to reproduce the issue. Please avoid public disclosure until we confirm a fix.",
  },
];

// ─── PAGE COMPONENT ───────────────────────────────────────────
export default function Contact() {
  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      <div className="xl:px-[69px] mx-auto px-4 flex flex-col lg:flex-row gap-8 pb-9">
        {/* ── Main Content ── */}
        <article className="flex-1 min-w-0 text-black">
          {/* ── H1 ── */}
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
            Contact InvisibleMsg.com
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            <a href="mailto:info@invisiblemsg.com" className="text-blue-600 hover:underline font-medium">
              info@invisiblemsg.com
            </a>
            {" "}·{" "}Response time: 1–3 business days
          </p>

          {/* ── Intro — keyword-rich, substantive ── */}
          <section aria-labelledby="intro-heading" className="mb-10">
            <h2 id="intro-heading" className="sr-only">About Our Support</h2>
            <p className="text-base leading-relaxed mb-4 text-gray-700">
              Have a question about{" "}
              <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible characters</a>, blank
              text, or our Unicode tools? We are here to help. Whether you have found a bug, noticed that a character
              is not working on a specific platform, or want to suggest a new feature, we welcome every message.
            </p>
            <p className="text-base leading-relaxed text-gray-700">
              Every email is read and replied to personally by the InvisibleMsg.com team. There are no bots and no
              automated replies. If you are experiencing a technical issue, please include the details listed in the{" "}
              <a href="#tips" className="text-blue-600 hover:underline">tips section below</a> so we can help you
              faster.
            </p>
          </section>

          {/* ── Email Card ── */}
          <section className="mb-8" aria-labelledby="email-heading">
            <h2 id="email-heading" className="text-xl font-semibold text-blue-600 mb-4">Email Support</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg shrink-0">
                  <FaEnvelope className="text-white text-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">General Support &amp; Feedback</p>
                  <a href="mailto:info@invisiblemsg.com" className="text-xl font-semibold text-blue-600 hover:text-blue-700 transition">
                    info@invisiblemsg.com
                  </a>
                </div>
                <div className="sm:ml-auto flex items-center gap-2 text-sm text-gray-500 shrink-0">
                  <FaClock className="text-blue-400" />
                  <span>1–3 business days</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4 border-t border-blue-100 pt-4">
                For the fastest response, mention which tool you are using, your browser and operating system, and
                describe the issue in as much detail as possible.
              </p>
            </div>
          </section>

          {/* ── Social Media ── */}
          <section className="mb-10" aria-labelledby="social-heading">
            <h2 id="social-heading" className="text-xl font-semibold text-blue-600 mb-4">Contact via Social Media</h2>
            <p className="text-sm text-gray-600 mb-4">
              You can also reach us on Facebook or Instagram. Email is usually faster for technical issues, but
              social media messages are equally welcome.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://www.facebook.com/share/1NJsZnaoS8/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-gray-100 rounded-lg p-4 bg-white shadow-sm hover:border-blue-400 hover:shadow-md transition group"
                aria-label="Message us on Facebook"
              >
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <FaFacebook className="text-white text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 group-hover:text-blue-600 transition text-sm">Facebook Page</p>
                  <p className="text-xs text-gray-500">Send us a message on Facebook</p>
                </div>
              </a>

              <a
                href="https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 border border-gray-100 rounded-lg p-4 bg-white shadow-sm hover:border-pink-400 hover:shadow-md transition group"
                aria-label="Message us on Instagram @msginvisible"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shrink-0">
                  <FaInstagram className="text-white text-lg" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 group-hover:text-pink-600 transition text-sm">Instagram</p>
                  <p className="text-xs text-gray-500">@msginvisible</p>
                </div>
              </a>
            </div>
          </section>

          {/* ── What to Contact Us About ── */}
          <section className="mb-10" aria-labelledby="reasons-heading">
            <h2 id="reasons-heading" className="text-xl font-semibold text-blue-600 mb-2">What You Can Contact Us About</h2>
            <p className="text-gray-600 text-sm mb-6">
              We support all users of InvisibleMsg.com — whether you are using our invisible character copy tool, the
              Unicode detector, or the fancy text generator. Here are the most common reasons people reach out:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {CONTACT_REASONS.map((item) => (
                <div key={item.title} className="flex gap-4 border border-gray-100 rounded-lg p-4 bg-white shadow-sm">
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Tips for Faster Response ── */}
          <section id="tips" className="mb-10" aria-labelledby="tips-heading">
            <h2 id="tips-heading" className="text-xl font-semibold text-blue-600 mb-4">Tips for a Faster Response</h2>
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-6">
              <p className="text-sm text-gray-600 mb-4">
                The more detail you include, the quicker we can diagnose and fix the issue. Please try to include:
              </p>
              <ul className="space-y-3">
                {[
                  "The tool you are using — e.g. Invisible Character Copy, Unicode Detector, Fancy Text Generator.",
                  "Your browser and operating system — e.g. Chrome 124 on Windows 11, or Safari on iPhone 15.",
                  "The platform where the issue occurred — e.g. invisible character not sending on WhatsApp iOS 17.",
                  "What you expected vs. what actually happened — step-by-step if possible.",
                  "Screenshots — attach them to your email; they help us reproduce issues instantly.",
                ].map((tip) => (
                  <li key={tip} className="flex gap-3 text-gray-700 text-sm leading-relaxed">
                    <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ── Legal, Privacy & Security Requests ── */}
          <section className="mb-10" aria-labelledby="legal-security-heading">
            <h2 id="legal-security-heading" className="text-xl font-semibold text-blue-600 mb-4">
              Legal, Privacy &amp; Security Requests
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border border-gray-100 rounded-lg p-5 bg-white shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
                  <FaShieldAlt className="text-purple-500" /> Legal &amp; Data Requests
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-2">
                  For privacy questions, data requests (including GDPR or CCPA-style requests), or formal legal
                  notices, email us with <strong>"Privacy/Legal"</strong> in the subject line. See our{" "}
                  <a href="/privacy/" className="text-blue-600 hover:underline">Privacy Policy</a> and{" "}
                  <a href="/terms/" className="text-blue-600 hover:underline">Terms of Service</a> for full details.
                </p>
                <a href="mailto:info@invisiblemsg.com?subject=Privacy/Legal" className="text-blue-600 hover:underline text-xs font-medium">
                  info@invisiblemsg.com
                </a>
              </div>
              <div className="border border-gray-100 rounded-lg p-5 bg-white shadow-sm">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 flex items-center gap-2">
                  <FaBug className="text-red-400" /> Security Disclosure
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-2">
                  Found a security issue or vulnerability? Email us with <strong>"Security"</strong> in the subject
                  line and steps to reproduce. Please avoid public disclosure until we confirm a fix — we're happy to
                  credit responsible reports if you'd like.
                </p>
                <a href="mailto:info@invisiblemsg.com?subject=Security" className="text-blue-600 hover:underline text-xs font-medium">
                  info@invisiblemsg.com
                </a>
              </div>
            </div>
          </section>

          {/* ── FAQ Section — schema-backed, unique content ── */}
          <section className="mb-10" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="text-xl font-semibold text-blue-600 mb-2">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-600 mb-6">
              Quick answers to common questions about reaching the InvisibleMsg.com team.
            </p>
            <div className="space-y-4">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className="border border-gray-100 rounded-lg p-5 bg-white shadow-sm">
                  <div className="flex gap-3 items-start">
                    <FaQuestionCircle className="text-blue-400 mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.q}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── Privacy Note ── */}
          <section className="bg-gray-50 border border-gray-100 rounded-lg p-6" aria-labelledby="privacy-note-heading">
            <h2 id="privacy-note-heading" className="text-lg font-semibold text-blue-600 mb-3">Privacy &amp; Data</h2>
            <p className="text-gray-700 text-sm mb-3 leading-relaxed">
              When you email us, we use your address only to reply to your message. We do not add you to any mailing
              list or share your details with third parties. For full details on how InvisibleMsg.com handles data,
              see our{" "}
              <a href="/privacy/" className="text-blue-600 hover:underline">Privacy Policy</a>.
            </p>
            <a href="mailto:info@invisiblemsg.com" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition">
              <FaEnvelope />
              info@invisiblemsg.com
            </a>
          </section>
        </article>
      </div>

      <InvisibleFooter />
    </main>
  );
}