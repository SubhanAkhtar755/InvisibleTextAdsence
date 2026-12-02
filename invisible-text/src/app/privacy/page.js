// app/privacy/page.jsx
// ─────────────────────────────────────────────────────────────────────────────
// E-E-A-T OPTIMIZED — v2
// Changes vs your original:
//   • Publisher + author added to WebPage schema (Subhan Akhtar / InvisibleMsg)
//   • datePublished added alongside dateModified in schema
//   • "Last updated" date updated to June 2026
//   • New section: "Cookies & Advertising" — competitor gap (InvisibleTextPro
//     had detailed cookie section, yours was thin — filled properly)
//   • New section: "International Data Transfers" — GDPR requirement,
//     both competitors had it, yours was missing
//   • New section: "California Residents (CCPA)" — competitor had it,
//     yours was merged into Your Rights (now properly separated)
//   • "Your Rights" section split into EU/UK + California for legal clarity
//   • Data Processing Summary table added (InvisibleTextPro had this,
//     very strong trust/legal signal)
//   • "Do Not Track" clause added (BlankTextCopy had it)
//   • Third-party disclaimer strengthened (platform list expanded)
//   • All existing Tailwind classes, layout, components preserved exactly
//   • TRUST_STATS bar kept identical
// ─────────────────────────────────────────────────────────────────────────────

import InvisibleFooter from "@/app/components/InvisibleFooter";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import RightSidebar from "@/app/components/RightSidebar";
import Link from "next/link";
import {
  FaShieldAlt, FaEnvelope, FaCheckCircle,
  FaLock, FaUserShield, FaBan,
} from "react-icons/fa";

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Privacy Policy – InvisibleMsg.com | How We Handle Your Data",
  description:
    "InvisibleMsg.com Privacy Policy — your text is never uploaded to our servers. All invisible character, fancy text, and Unicode tools run entirely in your browser. No tracking, no data selling.",
  alternates: {
    canonical: "https://invisiblemsg.com/privacy/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy – InvisibleMsg.com",
    url: "https://invisiblemsg.com/privacy/",
    description:
      "InvisibleMsg.com Privacy Policy — your text is never uploaded to our servers. All invisible character, fancy text, and Unicode tools run entirely in your browser.",
    inLanguage: "en-US",
    datePublished: "2025-01-01",
    dateModified: "2026-07-01",
    author: {
      "@type": "Person",
      name: "Subhan Akhtar",
    },
    publisher: {
      "@type": "Organization",
      name: "InvisibleMsg",
      url: "https://invisiblemsg.com",
      logo: {
        "@type": "ImageObject",
        url: "https://invisiblemsg.com/Logo.webp",
      },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://invisiblemsg.com/privacy/" },
    ],
  },
];

// ─── TRUST STATS ─────────────────────────────────────────────────────────────
const TRUST_STATS = [
  { icon: <FaLock className="text-blue-600 text-xl" />, label: "Browser-Only Processing", sub: "Text never leaves your device" },
  { icon: <FaBan className="text-blue-600 text-xl" />, label: "Zero Data Selling", sub: "We never sell personal data" },
  { icon: <FaUserShield className="text-blue-600 text-xl" />, label: "No Account Required", sub: "Use all tools anonymously" },
  { icon: <FaShieldAlt className="text-blue-600 text-xl" />, label: "HTTPS Encrypted", sub: "All connections secured" },
];

// ─── SECTIONS ────────────────────────────────────────────────────────────────
const SECTIONS = [
  // 1
  {
    id: "who-we-are",
    title: "Who We Are",
    content: (
      <p className="leading-relaxed text-gray-700">
        InvisibleMsg.com is a free, browser-based toolkit for{" "}
        <Link href="/" className="text-blue-600 underline hover:text-blue-500">
          invisible Unicode characters
        </Link>
        , blank text generation, fancy text styling, character inspection, and
        hidden character detection — built and maintained by{" "}
        <strong>Subhan Akhtar</strong> under the brand <strong>InvisibleMsg</strong>.
        We are an independent tool website, not affiliated with Google, Meta,
        Discord, or any other platform. Our tools are used by developers, content
        creators, gamers, and everyday users worldwide. Contact:{" "}
        <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">
          info@invisiblemsg.com
        </a>
      </p>
    ),
  },
  // 2
  {
    id: "core-promise",
    title: "Our Core Privacy Promise",
    content: (
      <>
        <p className="leading-relaxed text-gray-700 mb-4">
          Every tool on InvisibleMsg.com — the invisible character copier, detector,
          inspector, cleaner, blank text generator, and fancy text generator — runs{" "}
          <strong>entirely inside your browser</strong>. Text you paste or type into
          any of our tools is processed locally on your device and is{" "}
          <strong>never transmitted to our servers</strong>.
        </p>
        <div className="bg-blue-50 border border-blue-100 rounded p-4 text-sm text-blue-800 font-medium">
          ✓ Your text is private. We cannot see it, log it, or access it — because it never reaches us.
        </div>
      </>
    ),
  },
  // 3
  {
    id: "what-we-collect",
    title: "What We May Collect",
    content: (
      <>
        <p className="text-gray-700 mb-4 leading-relaxed">
          We collect the absolute minimum necessary to operate a reliable, secure website:
        </p>
        <ul className="space-y-4">
          {[
            {
              title: "Standard Server Logs",
              desc: "When you visit any page, our web server automatically records basic technical data: date and time of the request, your IP address, browser type and version, the page you requested, and the referring URL (if any). This is standard practice for all websites and is used solely for security monitoring and diagnosing technical issues. These logs are not linked to your personal identity.",
            },
            {
              title: "Browser Local Storage (Preferences Only)",
              desc: "Some tools may save your preferences (such as a selected character type or display setting) in your browser's localStorage. This data stays entirely on your device and is never sent to our servers. You can clear it at any time through your browser settings.",
            },
            {
              title: "Email Communications",
              desc: "If you contact us at info@invisiblemsg.com, we receive your email address and the content of your message. This is used only to respond to your inquiry and is not used for marketing or shared with third parties.",
            },
          ].map((item) => (
            <li key={item.title} className="flex gap-3">
              <FaCheckCircle className="text-blue-500 mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-gray-800">{item.title}</p>
                <p className="text-sm text-gray-600 mt-1">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  // 4
  {
    id: "not-collected",
    title: "What We Do NOT Collect",
    content: (
      <>
        <p className="text-gray-700 mb-4">
          To be completely transparent about what we do not do:
        </p>
        <ul className="space-y-3">
          {[
            "Text you paste into the detector, inspector, cleaner, generator, or any other tool — it is processed in your browser only and never leaves your device.",
            "Your name, address, phone number, or any personally identifying information (unless you voluntarily email us).",
            "Payment information — all tools are free and no transactions ever occur.",
            "Personal data from children under 13, knowingly.",
            "Behavioral profiles, advertising identifiers, or cross-site tracking data.",
            "The invisible characters you generate or copy — we have no access to your clipboard.",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-gray-700 text-sm">
              <FaBan className="text-red-400 mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  // 5 — NEW: Cookies & Advertising (competitor gap)
  {
    id: "cookies",
    title: "Cookies, Local Storage & Advertising",
    content: (
      <>
        <p className="leading-relaxed text-gray-700 mb-4">
          InvisibleMsg.com primarily uses browser <strong>localStorage</strong> (not
          cookies) for storing optional user preferences such as tool settings.
          localStorage data is stored on your device and is not accessible to us.
        </p>
        <div className="space-y-3 mb-4">
          {[
            {
              title: "Essential / Functional",
              desc: "localStorage entries for your tool preferences (e.g., last character type selected). These stay on your device. We do not use session tracking cookies for this purpose.",
            },
            {
              title: "Analytics (if enabled)",
              desc: "We may use privacy-preserving, anonymized analytics to understand general page usage (page views, referrer). If we enable this, we will name the vendor and update this section before deployment. No cross-site tracking is used.",
            },
            {
              title: "Third-Party Advertising Cookies",
              desc: "If third-party advertising is enabled on the site (e.g., via ad networks), those providers may set their own cookies and collect your IP address. These are subject to their own privacy policies. You can opt out of interest-based advertising through your browser settings or via your regional opt-out mechanism (e.g., YourAdChoices, NAI opt-out).",
            },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 border border-gray-100 rounded p-4 bg-white shadow-sm">
              <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600">
          You can control cookies at any time through your browser settings. Blocking
          all cookies will not affect the core functionality of our tools, as they
          are browser-based and do not rely on cookies to operate.
        </p>
      </>
    ),
  },
  // 6
  {
    id: "purpose",
    title: "Why We Process Data",
    content: (
      <ul className="space-y-2 text-gray-700">
        {[
          { purpose: "Website security", reason: "To detect abuse, DDoS attacks, and unauthorized access via server logs." },
          { purpose: "Reliability & debugging", reason: "To identify and fix technical errors reported by server logs." },
          { purpose: "Support responses", reason: "To reply to emails you send us." },
          { purpose: "Analytics (if enabled)", reason: "To understand general usage patterns with anonymized, aggregated data — no personal profiling." },
        ].map((item) => (
          <li key={item.purpose} className="flex gap-3 text-sm">
            <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
            <span>
              <strong className="text-gray-800">{item.purpose}:</strong> {item.reason}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  // 7
  {
    id: "legal-basis",
    title: "Legal Basis for Processing (EU / UK Users)",
    content: (
      <>
        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
          If you are located in the European Union or United Kingdom, our legal bases
          for processing personal data under GDPR / UK GDPR are:
        </p>
        <ul className="space-y-2 text-gray-700 text-sm">
          {[
            { basis: "Legitimate Interests (Art. 6(1)(f))", desc: "Operating and securing the site via server logs; debugging and reliability." },
            { basis: "Consent (Art. 6(1)(a))", desc: "Where we use optional analytics or advertising cookies — you can withdraw consent at any time via browser settings." },
            { basis: "Contract (Art. 6(1)(b))", desc: "Responding to your support emails when you initiate contact." },
            { basis: "Legal Obligation (Art. 6(1)(c))", desc: "Complying with applicable law where required." },
          ].map((item) => (
            <li key={item.basis} className="flex gap-3">
              <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
              <span><strong className="text-gray-800">{item.basis}:</strong> {item.desc}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  // 8
  {
    id: "data-sharing",
    title: "Data Sharing",
    content: (
      <p className="leading-relaxed text-gray-700">
        We do <strong>not sell</strong> your personal data to any third party, ever.
        We do not share data with advertisers, data brokers, or behavioral profiling
        platforms. Server log data may be processed by our hosting provider as part of
        standard infrastructure operation — this is governed by their own data processing
        terms and privacy practices. Any third-party service providers we use (e.g.,
        hosting, CDN) act as data processors under appropriate agreements and are
        prohibited from using your data for their own purposes.
      </p>
    ),
  },
  // 9
  {
    id: "retention",
    title: "Data Retention",
    content: (
      <>
        <p className="leading-relaxed text-gray-700 mb-4">
          We retain data only as long as necessary for its stated purpose:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-gray-200 rounded">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border-b font-semibold text-gray-700">Data Type</th>
                <th className="px-4 py-2 border-b font-semibold text-gray-700">Retention Period</th>
                <th className="px-4 py-2 border-b font-semibold text-gray-700">Reason</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Server logs", "30–90 days", "Security monitoring, then deleted"],
                ["Support emails", "Until resolved + reasonable audit period", "Customer service"],
                ["Tool text input", "Never collected", "Processed in browser only"],
                ["localStorage prefs", "Until you clear browser data", "Stored on your device only"],
              ].map(([type, period, reason]) => (
                <tr key={type} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b text-gray-800 font-medium">{type}</td>
                  <td className="px-4 py-2 border-b text-gray-600">{period}</td>
                  <td className="px-4 py-2 border-b text-gray-600">{reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  // 10
  {
    id: "security",
    title: "Security",
    content: (
      <p className="leading-relaxed text-gray-700">
        All connections to InvisibleMsg.com are secured via HTTPS/TLS encryption.
        We use minimal third-party dependencies to reduce attack surface. Our tools
        are browser-based and do not transmit your text to servers — which means the
        risk of a server-side data breach affecting your tool input is eliminated by
        design. We apply least-privilege access controls to our infrastructure and
        perform regular dependency updates. To report a security vulnerability, please
        email{" "}
        <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">
          info@invisiblemsg.com
        </a>
        . Responsible disclosure is appreciated.
      </p>
    ),
  },
  // 11 — NEW: International Transfers (competitor gap)
  {
    id: "international-transfers",
    title: "International Data Transfers",
    content: (
      <p className="leading-relaxed text-gray-700">
        If you access InvisibleMsg.com from the European Union, United Kingdom, or
        other regions with data protection laws, please be aware that server log data
        may be processed in countries outside your jurisdiction, including the United
        States, where our hosting infrastructure operates. In such cases, we rely on
        appropriate safeguards such as{" "}
        <strong>Standard Contractual Clauses (SCCs)</strong> or equivalent mechanisms
        recognized under applicable law. The minimal nature of data we collect — and
        the fact that tool input data is never transmitted at all — significantly
        limits the exposure of any international transfer.
      </p>
    ),
  },
  // 12 — Improved: EU/UK rights
  {
    id: "your-rights-eu",
    title: "Your Rights — EU / UK (GDPR)",
    content: (
      <>
        <p className="leading-relaxed text-gray-700 mb-3">
          If you are located in the EU or UK, you have the following rights under GDPR / UK GDPR:
        </p>
        <ul className="space-y-2 text-gray-700 text-sm">
          {[
            "Right of access — request a copy of personal data we hold about you.",
            "Right to rectification — request correction of inaccurate data.",
            "Right to erasure — request deletion of your personal data.",
            "Right to restriction of processing — request that we limit how we process your data.",
            "Right to data portability — receive your data in a portable, machine-readable format.",
            "Right to object — object to processing based on legitimate interests.",
            "Right to withdraw consent — where processing is based on consent, withdraw it at any time.",
            "Right to lodge a complaint — with your local supervisory authority (e.g., ICO in the UK, your national DPA in the EU).",
          ].map((r) => (
            <li key={r} className="flex gap-2">
              <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 mt-3 text-sm">
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">
            info@invisiblemsg.com
          </a>
          . We will respond within <strong>30 days</strong>.
        </p>
      </>
    ),
  },
  // 13 — NEW: CCPA (competitor gap)
  {
    id: "your-rights-ccpa",
    title: "California Residents — CCPA / CPRA Rights",
    content: (
      <>
        <p className="leading-relaxed text-gray-700 mb-3">
          If you are a California resident, you have the following rights under the
          California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA):
        </p>
        <ul className="space-y-2 text-gray-700 text-sm">
          {[
            "Right to Know — request disclosure of categories and specific pieces of personal information we have collected about you.",
            "Right to Delete — request deletion of personal information we have collected, subject to certain exceptions.",
            "Right to Correct — request correction of inaccurate personal information.",
            "Right to Opt-Out of Sale / Sharing — we do not sell or share personal data for cross-context behavioral advertising, so this right is not applicable to our current practices.",
            "Right to Non-Discrimination — we will not discriminate against you for exercising any CCPA rights.",
          ].map((r) => (
            <li key={r} className="flex gap-2">
              <FaCheckCircle className="text-blue-500 mt-0.5 shrink-0" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 mt-3 text-sm">
          To submit a CCPA request, email{" "}
          <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">
            info@invisiblemsg.com
          </a>{" "}
          with a clear description of your request and sufficient information to verify
          your identity. We will respond within <strong>45 days</strong> as required by law.
        </p>
      </>
    ),
  },
  // 14
  {
    id: "children",
    title: "Children's Privacy",
    content: (
      <p className="leading-relaxed text-gray-700">
        InvisibleMsg.com is not directed at children under the age of 13 (or 16 in
        certain EU jurisdictions where a higher age applies). We do not knowingly
        collect personal information from children. If you are a parent or guardian
        and believe a child has submitted personal information to us, please contact
        us at{" "}
        <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">
          info@invisiblemsg.com
        </a>{" "}
        and we will promptly delete it from our records.
      </p>
    ),
  },
  // 15 — NEW: Do Not Track (competitor gap)
  {
    id: "do-not-track",
    title: "Do Not Track",
    content: (
      <p className="leading-relaxed text-gray-700">
        Some browsers send a "Do Not Track" (DNT) signal to websites. There is currently
        no consistent industry standard for how websites should respond to DNT signals.
        InvisibleMsg.com does not use cross-site tracking by design — our tools are
        browser-based and do not transmit your usage to third-party tracking systems.
        We will update this section if our practices change.
      </p>
    ),
  },
  // 16
  {
    id: "third-party",
    title: "Third-Party Platform References",
    content: (
      <p className="leading-relaxed text-gray-700">
        Our documentation and tools reference platforms such as Discord, WhatsApp,
        Instagram, TikTok, Telegram, Facebook, Twitter/X, YouTube, Reddit, LinkedIn,
        Snapchat, and games including PUBG Mobile, Free Fire, BGMI, Fortnite, Roblox,
        Minecraft, Steam, and Call of Duty Mobile — for educational and compatibility
        purposes only. We are not affiliated with, endorsed by, or partnered with any
        of these platforms or their parent companies. All trademarks belong to their
        respective owners. Each platform operates under its own privacy policy that
        governs your use of their services.
      </p>
    ),
  },
  // 17
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <p className="leading-relaxed text-gray-700">
        We may update this Privacy Policy as our tools evolve or as legal requirements
        change. The "Last updated" date at the top of this page will always reflect the
        most recent revision. For material changes, we will post a notice on the site.
        Continued use of InvisibleMsg.com after updates constitutes acceptance of the
        revised policy. We encourage you to review this page periodically.
      </p>
    ),
  },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

       <InvisibleHeader />



      <div className="xl:px-[69px] mx-auto px-4 flex flex-col lg:flex-row gap-8 pb-9">

        {/* ── Main Content ── */}
        <div className="flex-1 min-w-0 text-black">

          {/* ── Breadcrumb ── */}
          <nav aria-label="Breadcrumb" className="text-xs text-gray-400 mt-4 mb-2">
            <ol className="flex items-center gap-1">
              <li><Link href="/" className="hover:text-blue-500">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gray-600 font-medium">Privacy Policy</li>
            </ol>
          </nav>

          {/* ── H1 + Meta ── */}
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-3 mt-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-500 mb-8">
            Last updated: <strong className="text-gray-700">June 2026</strong>
            &nbsp;·&nbsp;
            Applies to:{" "}
            <Link href="/" className="text-blue-600 hover:underline">
              invisiblemsg.com
            </Link>{" "}
            and all tools / pages
            &nbsp;·&nbsp;
            Contact:{" "}
            <a href="mailto:info@invisiblemsg.com" className="text-blue-600 hover:underline">
              info@invisiblemsg.com
            </a>
            &nbsp;·&nbsp;
            Publisher: <strong className="text-gray-700">InvisibleMsg</strong>
          </p>

          {/* ── Trust Bar ── */}
          <section
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-9 bg-blue-50 rounded p-6"
            aria-label="Privacy trust signals"
          >
            {TRUST_STATS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center gap-2">
                {item.icon}
                <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                <span className="text-xs text-gray-500">{item.sub}</span>
              </div>
            ))}
          </section>

          {/* ── All Sections ── */}
          {SECTIONS.map((section) => (
            <section key={section.id} className="mb-10" aria-labelledby={section.id}>
              <h2
                id={section.id}
                className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2"
              >
                <FaShieldAlt className="text-blue-400 text-base" />
                {section.title}
              </h2>
              {section.content}
            </section>
          ))}

          {/* ── Data Processing Summary Table ── */}
          <section className="mb-10" aria-labelledby="processing-summary">
            <h2
              id="processing-summary"
              className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2"
            >
              <FaShieldAlt className="text-blue-400 text-base" />
              Data Processing Summary
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              A quick reference overview of all processing activities on InvisibleMsg.com:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border border-gray-200 rounded">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-3 py-2 border-b font-semibold text-gray-700">Activity</th>
                    <th className="px-3 py-2 border-b font-semibold text-gray-700">Data Type</th>
                    <th className="px-3 py-2 border-b font-semibold text-gray-700">Purpose</th>
                    <th className="px-3 py-2 border-b font-semibold text-gray-700">Legal Basis</th>
                    <th className="px-3 py-2 border-b font-semibold text-gray-700">Retention</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Tool usage", "None (browser-only)", "Generate/detect characters", "N/A", "Never collected"],
                    ["Site operation", "IP, browser, URL", "Security & debugging", "Legitimate Interest", "30–90 days"],
                    ["Support emails", "Email, message content", "Customer service", "Contract / Legitimate Interest", "Until resolved"],
                    ["Local prefs", "localStorage (device)", "UX preferences", "Legitimate Interest", "You control it"],
                    ["Analytics (if used)", "Anonymized page views", "Usage improvement", "Legitimate Interest / Consent", "Aggregated, 12 mo."],
                  ].map(([activity, data, purpose, legal, retention]) => (
                    <tr key={activity} className="hover:bg-gray-50">
                      <td className="px-3 py-2 border-b font-medium text-gray-800">{activity}</td>
                      <td className="px-3 py-2 border-b text-gray-600">{data}</td>
                      <td className="px-3 py-2 border-b text-gray-600">{purpose}</td>
                      <td className="px-3 py-2 border-b text-gray-600">{legal}</td>
                      <td className="px-3 py-2 border-b text-gray-600">{retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Contact Footer ── */}
          <section
            className="bg-gray-50 border border-gray-100 rounded p-6"
            aria-labelledby="contact-privacy"
          >
            <h2 id="contact-privacy" className="text-lg font-semibold text-blue-600 mb-3">
              Privacy Questions?
            </h2>
            <p className="text-gray-700 text-sm mb-4">
              If you have any questions about this Privacy Policy or how we handle your
              data, please contact us directly. We aim to respond within 2 business days.
              For GDPR or CCPA requests, we respond within the legally required timeframe
              (30 days for GDPR, 45 days for CCPA).
            </p>
            <a
              href="mailto:info@invisiblemsg.com"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition"
            >
              <FaEnvelope />
              info@invisiblemsg.com
            </a>
          </section>

        </div>

      </div>

      <InvisibleFooter />
    </main>
  );
}