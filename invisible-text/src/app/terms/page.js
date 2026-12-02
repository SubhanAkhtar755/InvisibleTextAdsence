import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import {
  FaCheckCircle,
  FaBan,
  FaBalanceScale,
  FaEnvelope,
  FaShieldAlt,
  FaTools,
  FaUserCheck,
  FaGlobe,
  FaListUl,
  FaAd,
  FaGavel,
  FaUserClock,
} from "react-icons/fa";

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Terms of Service – InvisibleMsg.com | Usage Rules & Guidelines",
  description:
    "Terms of Service for InvisibleMsg.com — rules for using our invisible character, blank text, fancy text generator, and Unicode tools. Free to use, browser-based, no account required.",
  alternates: {
    canonical: "https://invisiblemsg.com/terms/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service – InvisibleMsg.com",
    url: "https://invisiblemsg.com/terms/",
    description:
      "Terms of Service for InvisibleMsg.com — rules for using our invisible character, blank text, fancy text generator, and Unicode tools. Free to use, browser-based, no account required.",
    inLanguage: "en-US",
    dateModified: "2026-07-01",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://invisiblemsg.com/terms/" },
    ],
  },
];

// ─── TRUST STATS ─────────────────────────────────────────────────────────────
const TRUST_STATS = [
  { icon: <FaTools className="text-blue-600 text-xl" />, label: "Free to Use", sub: "All tools, no payment ever" },
  { icon: <FaUserCheck className="text-blue-600 text-xl" />, label: "No Registration", sub: "Use anonymously, always" },
  { icon: <FaGlobe className="text-blue-600 text-xl" />, label: "Browser-Based", sub: "Your text stays on your device" },
  { icon: <FaShieldAlt className="text-blue-600 text-xl" />, label: "Responsible Use", sub: "Clear guidelines below" },
];

// ─── TABLE OF CONTENTS ────────────────────────────────────────────────────────
const TOC = [
  { id: "acceptance", label: "1. Acceptance of Terms" },
  { id: "eligibility", label: "2. Eligibility & Age Requirements" },
  { id: "what-we-provide", label: "3. What We Provide" },
  { id: "no-account", label: "4. No Account, Client-Side Processing" },
  { id: "permitted-use", label: "5. Permitted Use" },
  { id: "prohibited-use", label: "6. Prohibited Use" },
  { id: "ip", label: "7. Intellectual Property" },
  { id: "platform-responsibility", label: "8. Third-Party Platform Responsibility" },
  { id: "ads", label: "9. Advertising & Monetization" },
  { id: "disclaimer", label: "10. Disclaimer of Warranties" },
  { id: "liability", label: "11. Limitation of Liability" },
  { id: "indemnification", label: "12. Indemnification" },
  { id: "termination", label: "13. Suspension & Termination" },
  { id: "governing-law", label: "14. Governing Law & Disputes" },
  { id: "misc", label: "15. Miscellaneous" },
  { id: "changes", label: "16. Changes to These Terms" },
];

// ─── PERMITTED USES ───────────────────────────────────────────────────────────
const PERMITTED = [
  {
    title: "Text Formatting & Creative Customization",
    desc: "Using invisible characters or fancy text to style social media bios, usernames, posts, or creative projects in compliance with each platform's rules.",
  },
  {
    title: "Educational & Research Purposes",
    desc: "Learning how Unicode whitespace characters (e.g. U+200B Zero-Width Space, U+00A0 Non-Breaking Space) work, testing character behavior across platforms, or studying text encoding.",
  },
  {
    title: "Development & QA Testing",
    desc: "Using the inspector, detector, and cleaner tools to identify zero-width characters causing bugs in code, APIs, or string comparisons.",
  },
  {
    title: "Platform-Compliant Profile Styling",
    desc: "Applying blank characters or fancy text to profile names and bios where the platform permits it and it does not mislead or deceive other users.",
  },
  {
    title: "Content Cleaning",
    desc: "Removing hidden or invisible characters from pasted content, AI-generated text, or copied data using our cleaner and inspector tools.",
  },
];

// ─── PROHIBITED USES ─────────────────────────────────────────────────────────
const PROHIBITED = [
  {
    title: "Impersonation or Deception",
    desc: "Using invisible characters or look-alike Unicode to impersonate real people, brands, or official accounts in a way that misleads other users.",
  },
  {
    title: "Bypassing Platform Moderation",
    desc: "Using our tools to circumvent spam filters, content moderation systems, keyword blockers, or security mechanisms on any platform.",
  },
  {
    title: "Hiding Malicious Content",
    desc: "Embedding invisible characters to conceal harmful links, abusive language, phishing text, or any content that would otherwise be blocked or removed.",
  },
  {
    title: "Platform Terms Violations",
    desc: "Applying invisible text or fancy Unicode in ways that violate the Terms of Service or Community Guidelines of any third-party platform.",
  },
  {
    title: "Infrastructure Abuse",
    desc: "Automated scraping, overloading our servers, or attempting to reverse-engineer, exploit, or attack InvisibleMsg.com's systems.",
  },
  {
    title: "Illegal Activity",
    desc: "Any use of our tools that violates applicable local, national, or international laws or regulations.",
  },
];

export default function Terms() {
  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      <div className="xl:px-[69px] mx-auto px-4 flex flex-col lg:flex-row gap-8 pb-9">
        <div className="flex-1 min-w-0 text-black">
          {/* ── H1 + Meta ── */}
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-3">Terms of Service</h1>
          <p className="text-sm text-gray-500 mb-1">
            Last updated: <strong className="text-gray-700">July 2026</strong> &nbsp;·&nbsp; Applies to:{" "}
            <a href="/" className="text-blue-600 hover:underline">invisiblemsg.com</a> and all tools/pages &nbsp;·&nbsp;
            Contact: <a href="mailto:info@invisiblemsg.com" className="text-blue-600 hover:underline">info@invisiblemsg.com</a>
          </p>
          <p className="text-xs text-gray-400 mb-8">
            This page is written in plain English and reviewed for accuracy. It does not constitute legal advice.
          </p>

          {/* ── Trust Bar ── */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 bg-blue-50 rounded p-6" aria-label="Key facts about InvisibleMsg terms">
            {TRUST_STATS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center gap-2">
                {item.icon}
                <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                <span className="text-xs text-gray-500">{item.sub}</span>
              </div>
            ))}
          </section>

          {/* ── Table of Contents ── */}
          <nav aria-label="Table of contents" className="mb-12 border border-gray-100 rounded p-5 bg-gray-50">
            <h2 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <FaListUl className="text-blue-500" /> On this page
            </h2>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
              {TOC.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-blue-600 hover:underline">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ── 1. Acceptance ── */}
          <section className="mb-10" aria-labelledby="acceptance">
            <h2 id="acceptance" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaBalanceScale className="text-blue-400 text-base" /> 1. Acceptance of Terms
            </h2>
            <p className="leading-relaxed text-gray-700">
              By accessing or using InvisibleMsg.com — including any tool, page, or resource on this website — you
              agree to be bound by these Terms of Service. If you do not agree with any part of these Terms, please
              discontinue use of the website immediately. We may update these Terms at any time; the date at the top
              of this page reflects the most recent revision. Continued use of the website after an update
              constitutes acceptance of the revised Terms.
            </p>
          </section>

          {/* ── 2. Eligibility ── */}
          <section className="mb-10" aria-labelledby="eligibility">
            <h2 id="eligibility" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaUserClock className="text-blue-400 text-base" /> 2. Eligibility & Age Requirements
            </h2>
            <p className="leading-relaxed text-gray-700 mb-3">
              InvisibleMsg.com is intended for general audiences. You must be at least 13 years old to use this
              website. If you are between 13 and 18 years old, you should use this website under the guidance of a
              parent or guardian. If you are a resident of the European Union or European Economic Area, you must be
              at least 16 years old, or have verifiable parental consent, to use this website.
            </p>
            <p className="leading-relaxed text-gray-700">
              By using InvisibleMsg.com, you confirm that you meet these age requirements and that you have the
              legal capacity to agree to these Terms.
            </p>
          </section>

          {/* ── 3. What We Provide ── */}
          <section className="mb-10" aria-labelledby="what-we-provide">
            <h2 id="what-we-provide" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaTools className="text-blue-400 text-base" /> 3. What We Provide
            </h2>
            <p className="leading-relaxed text-gray-700 mb-4">
              InvisibleMsg.com offers a free, browser-based toolkit for working with Unicode text characters. Our
              current tools include:
            </p>
            <ul className="space-y-2 text-gray-700 text-sm">
              {[
                { name: "Invisible Character Copy", href: "/", desc: "One-click copy of zero-width space (U+200B), non-breaking space (U+00A0), zero-width joiner (U+200D), and other invisible Unicode characters." },
                { name: "Invisible Character Detector", href: "/invisible-detector/", desc: "Detects hidden or zero-width characters in any pasted text." },
                { name: "Fancy Text Generator", href: "/fancy-text-generator/", desc: "Converts plain text into stylish Unicode fonts for social media and messaging platforms." },
              ].map((tool) => (
                <li key={tool.name} className="flex gap-3">
                  <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
                  <span>
                    <a href={tool.href} className="font-semibold text-blue-600 hover:underline">{tool.name}</a>
                    {" — "}{tool.desc}
                  </span>
                </li>
              ))}
            </ul>
            <p className="leading-relaxed text-gray-700 mt-4">
              All tools run entirely in your browser. No account is required. Text you paste into any tool is not
              transmitted to our servers.
            </p>
          </section>

          {/* ── 4. No Account Required ── */}
          <section className="mb-10" aria-labelledby="no-account">
            <h2 id="no-account" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaUserCheck className="text-blue-400 text-base" /> 4. No Account, Client-Side Processing
            </h2>
            <p className="leading-relaxed text-gray-700">
              We do not require user registration, sign-in, or account creation to use any tool on InvisibleMsg.com.
              All tools are freely accessible without providing personal information. Text processed by our tools
              runs locally in your browser and is not stored or logged on our servers. For full details, see our{" "}
              <a href="/privacy/" className="text-blue-600 underline hover:text-blue-500">Privacy Policy</a>.
            </p>
          </section>

          {/* ── 5. Permitted Use ── */}
          <section className="mb-10" aria-labelledby="permitted-use">
            <h2 id="permitted-use" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaCheckCircle className="text-blue-400 text-base" /> 5. Permitted Use
            </h2>
            <p className="text-gray-700 mb-4">You are permitted to use InvisibleMsg.com tools for any of the following lawful purposes:</p>
            <div className="grid md:grid-cols-2 gap-4">
              {PERMITTED.map((item) => (
                <div key={item.title} className="border border-blue-100 rounded p-4 bg-white shadow-sm">
                  <p className="font-semibold text-gray-800 text-sm mb-1">{item.title}</p>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 6. Prohibited Use ── */}
          <section className="mb-10" aria-labelledby="prohibited-use">
            <h2 id="prohibited-use" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaBan className="text-blue-400 text-base" /> 6. Prohibited Use
            </h2>
            <p className="text-gray-700 mb-4">The following uses are strictly prohibited and may result in access restrictions or legal action:</p>
            <div className="grid md:grid-cols-2 gap-4">
              {PROHIBITED.map((item) => (
                <div key={item.title} className="border border-red-100 rounded p-4 bg-white shadow-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <FaBan className="text-red-400 text-xs shrink-0" />
                    <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                  </div>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── 7. Intellectual Property ── */}
          <section className="mb-10" aria-labelledby="ip">
            <h2 id="ip" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaShieldAlt className="text-blue-400 text-base" /> 7. Intellectual Property
            </h2>
            <p className="leading-relaxed text-gray-700 mb-3">
              The website design, written content, tool logic, and code of InvisibleMsg.com are owned by InvisibleMsg
              and are protected under applicable intellectual property laws. You are granted a limited,
              non-exclusive, non-transferable, revocable license to use the tools on this website for personal and
              professional lawful purposes.
            </p>
            <p className="leading-relaxed text-gray-700">
              Unicode characters themselves are not owned by us and are freely usable; what is protected is our
              specific implementation, design, and content. You may not copy, reproduce, distribute, or resell any
              part of this website without prior written permission. Third-party brand names, platform names, and
              trademarks referenced on this site (such as Instagram, WhatsApp, Discord, or TikTok) belong to their
              respective owners. InvisibleMsg is not affiliated with or endorsed by any referenced platform.
            </p>
          </section>

          {/* ── 8. Platform Responsibility ── */}
          <section className="mb-10" aria-labelledby="platform-responsibility">
            <h2 id="platform-responsibility" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaGlobe className="text-blue-400 text-base" /> 8. Third-Party Platform Responsibility
            </h2>
            <p className="leading-relaxed text-gray-700 mb-3">
              When you use{" "}
              <a href="/" className="text-blue-600 underline hover:text-blue-500">invisible characters</a>, blank
              text, or fancy Unicode fonts on third-party platforms such as Instagram, WhatsApp, Discord, TikTok,
              Telegram, Facebook, X (Twitter), YouTube, Reddit, LinkedIn, or in games such as Free Fire, PUBG, or
              Roblox, you are solely responsible for ensuring your usage complies with that platform's Terms of
              Service and Community Guidelines.
            </p>
            <p className="leading-relaxed text-gray-700">
              InvisibleMsg.com is not responsible for any account restrictions, suspensions, or bans imposed by
              third-party platforms as a result of how you use characters obtained from our tools. Platform behavior
              regarding Unicode characters can change at any time without notice, and we cannot guarantee
              compatibility with any specific platform.
            </p>
          </section>

          {/* ── 9. Advertising & Monetization ── */}
          <section className="mb-10" aria-labelledby="ads">
            <h2 id="ads" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaAd className="text-blue-400 text-base" /> 9. Advertising & Monetization
            </h2>
            <p className="leading-relaxed text-gray-700 mb-3">
              InvisibleMsg.com is a free website supported, in part, by advertising, including Google AdSense and
              similar advertising networks. These networks may use cookies or similar technologies to display
              relevant ads; details are available in our{" "}
              <a href="/privacy/" className="text-blue-600 underline hover:text-blue-500">Privacy Policy</a>.
            </p>
            <p className="leading-relaxed text-gray-700">
              Some pages on this website may also contain affiliate links. If you click such a link and make a
              purchase, we may earn a commission at no additional cost to you. We only reference tools, platforms,
              or resources that we believe are relevant to our users. Advertising and affiliate relationships do not
              influence the accuracy or independence of our educational content.
            </p>
          </section>

          {/* ── 10. Disclaimer ── */}
          <section className="mb-10" aria-labelledby="disclaimer">
            <h2 id="disclaimer" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaBalanceScale className="text-blue-400 text-base" /> 10. Disclaimer of Warranties
            </h2>
            <div className="bg-gray-50 border border-gray-200 rounded p-5 text-gray-700 text-sm leading-relaxed">
              <p className="mb-3">
                InvisibleMsg.com is provided <strong>"as is"</strong> and <strong>"as available"</strong> without
                warranties of any kind, either express or implied, including warranties of merchantability, fitness
                for a particular purpose, or non-infringement.
              </p>
              <p>
                We do not guarantee that tools will function identically on all platforms or browsers at all times.
                Unicode rendering varies by platform, device, and operating system. We make no warranty that any
                invisible character or fancy text will work as expected on any specific third-party platform, as
                platform behavior is outside our control.
              </p>
            </div>
          </section>

          {/* ── 12. Indemnification ── */}
          <section className="mb-10" aria-labelledby="indemnification">
            <h2 id="indemnification" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaShieldAlt className="text-blue-400 text-base" /> 12. Indemnification
            </h2>
            <p className="leading-relaxed text-gray-700">
              You agree to indemnify and hold harmless InvisibleMsg.com, its operators, and affiliates from any
              claims, damages, liabilities, or expenses (including reasonable legal fees) arising from your misuse
              of the website, your violation of these Terms, or your violation of any third-party platform's terms
              through the use of characters obtained from our tools.
            </p>
          </section>

          {/* ── 13. Termination ── */}
          <section className="mb-10" aria-labelledby="termination">
            <h2 id="termination" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaBan className="text-blue-400 text-base" /> 13. Suspension & Termination
            </h2>
            <p className="leading-relaxed text-gray-700">
              Since no account is required, there is nothing for us to "terminate" on an individual basis. However,
              we reserve the right to block or restrict access to InvisibleMsg.com — via technical or legal means —
              for any user or IP address engaged in prohibited activity, infrastructure abuse, or violation of these
              Terms. Provisions that by their nature should survive such restriction (intellectual property,
              disclaimers, limitation of liability, indemnification) will continue to apply.
            </p>
          </section>

          {/* ── 14. Governing Law ── */}
          <section className="mb-10" aria-labelledby="governing-law">
            <h2 id="governing-law" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaGavel className="text-blue-400 text-base" /> 14. Governing Law & Disputes
            </h2>
            <p className="leading-relaxed text-gray-700 mb-3">
              These Terms are governed by and construed in accordance with the laws of the United States, without
              regard to its conflict of law principles. We encourage resolving any concerns informally first by
              contacting <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">info@invisiblemsg.com</a>.
            </p>
            <p className="leading-relaxed text-gray-700">
              Any dispute that cannot be resolved informally shall be handled on an individual basis and not as part
              of a class action, collective action, or representative proceeding, to the fullest extent permitted by
              applicable law.
            </p>
          </section>

          {/* ── 15. Miscellaneous ── */}
          <section className="mb-10" aria-labelledby="misc">
            <h2 id="misc" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaListUl className="text-blue-400 text-base" /> 15. Miscellaneous
            </h2>
            <ul className="space-y-3 text-gray-700 text-sm leading-relaxed list-disc pl-5">
              <li><strong>Entire Agreement:</strong> These Terms, together with our Privacy Policy, constitute the entire agreement between you and InvisibleMsg.com.</li>
              <li><strong>Severability:</strong> If any provision of these Terms is found unenforceable, the remaining provisions remain in full force.</li>
              <li><strong>No Waiver:</strong> Our failure to enforce any provision does not constitute a waiver of that provision.</li>
              <li><strong>Force Majeure:</strong> We are not liable for delays or failures caused by circumstances beyond our reasonable control, including outages, natural disasters, or government actions.</li>
            </ul>
          </section>

          {/* ── 16. Changes to Terms ── */}
          <section className="mb-9" aria-labelledby="changes">
            <h2 id="changes" className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
              <FaShieldAlt className="text-blue-400 text-base" /> 16. Changes to These Terms
            </h2>
            <p className="leading-relaxed text-gray-700">
              We reserve the right to update these Terms of Service at any time. When we do, the "Last updated" date
              at the top of this page will be revised. For significant changes, we will make a reasonable effort to
              highlight them on this page. Continued use of InvisibleMsg.com after any revision constitutes your
              acceptance of the new Terms.
            </p>
          </section>

          {/* ── Contact Footer ── */}
          <section className="mb-9 bg-gray-50 border border-gray-100 rounded p-6" aria-labelledby="contact-terms">
            <h2 id="contact-terms" className="text-lg font-semibold text-blue-600 mb-3">Questions About These Terms?</h2>
            <p className="text-gray-700 text-sm mb-4">
              If you have any questions or concerns about these Terms of Service, please contact us. We aim to
              respond within 2 business days.
            </p>
            <a href="mailto:info@invisiblemsg.com" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition">
              <FaEnvelope /> info@invisiblemsg.com
            </a>
          </section>
        </div>
      </div>

      <InvisibleFooter />
    </main>
  );
}