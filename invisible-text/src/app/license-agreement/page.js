// app/license-agreement/page.jsx
// ─────────────────────────────────────────────────────────────────────────────
// LICENSE AGREEMENT — matches privacy policy style exactly
// Same structure: trust bar, icon sections, sidebar, schema, metadata
//
// Update: added "Governing Law & Dispute Resolution" and "Entire Agreement &
// Severability" sections for consistency with the Terms of Service page
// (both now reference United States governing law).
// ─────────────────────────────────────────────────────────────────────────────

import InvisibleFooter from "@/app/components/InvisibleFooter";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import RightSidebar from "@/app/components/RightSidebar";
import {
  FaShieldAlt,
  FaEnvelope,
  FaCheckCircle,
  FaLock,
  FaUserShield,
  FaBan,
  FaGavel,
  FaFileContract,
  FaStore,
  FaTools,
  FaStar,
  FaExclamationTriangle,
  FaUniversity,
  FaHandshake,
  FaPhone,
  FaListUl,
} from "react-icons/fa";

// ─── METADATA ────────────────────────────────────────────────────────────────
export const metadata = {
  title: "License Agreement – InvisibleMsg.com | Terms of Use",
  description:
    "InvisibleMsg.com License Agreement — free for personal use, no signup required. Unicode characters you generate are yours to use anywhere. Read our full licensing terms.",
  alternates: {
    canonical: "https://invisiblemsg.com/license-agreement/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "License Agreement – InvisibleMsg.com",
    url: "https://invisiblemsg.com/license-agreement/",
    description:
      "InvisibleMsg.com License Agreement — free for personal use, no signup required. Unicode characters you generate are yours to use anywhere. Read our full licensing terms.",
    inLanguage: "en-US",
    dateModified: "2026-06-01",
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "License Agreement", item: "https://invisiblemsg.com/license-agreement/" },
    ],
  },
];

// ─── TRUST STATS ─────────────────────────────────────────────────────────────
const TRUST_STATS = [
  { icon: <FaLock className="text-blue-600 text-xl" />, label: "Free Forever", sub: "No payment, no signup" },
  { icon: <FaCheckCircle className="text-blue-600 text-xl" />, label: "Characters Are Yours", sub: "Unicode can't be owned" },
  { icon: <FaUserShield className="text-blue-600 text-xl" />, label: "No Account Needed", sub: "Use all tools anonymously" },
  { icon: <FaShieldAlt className="text-blue-600 text-xl" />, label: "Personal Use = Always OK", sub: "Commercial use: contact us" },
];

// ─── SECTIONS ────────────────────────────────────────────────────────────────
const SECTIONS = [
  {
    id: "introduction",
    icon: <FaFileContract className="text-blue-400 text-base" />,
    title: "Introduction",
    content: (
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p>
          This License Agreement ("Agreement") governs your use of InvisibleMsg's invisible
          Unicode character generation tools, copy-paste utilities, blank text generators,
          and all related services available at{" "}
          <a href="/" className="text-blue-600 underline hover:text-blue-500">invisiblemsg.com</a>. By
          accessing or using our services, you agree to be bound by the terms of this Agreement.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded p-4 text-sm space-y-1">
          <p><strong className="text-gray-800">Licensor:</strong> InvisibleMsg</p>
          <p><strong className="text-gray-800">Website:</strong>{" "}
            <a href="/" className="text-blue-600 underline hover:text-blue-500">https://invisiblemsg.com</a>
          </p>
          <p><strong className="text-gray-800">Contact:</strong>{" "}
            <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">info@invisiblemsg.com</a>
          </p>
        </div>
        <p>
          This Agreement works alongside our{" "}
          <a href="/terms/" className="text-blue-600 underline hover:text-blue-500">Terms of Service</a>{" "}
          and{" "}
          <a href="/privacy/" className="text-blue-600 underline hover:text-blue-500">Privacy Policy</a>.
          Please read all three documents before using our tools.
        </p>
      </div>
    ),
  },
  {
    id: "definitions",
    icon: <FaGavel className="text-blue-400 text-base" />,
    title: "Definitions",
    content: (
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p>For the purposes of this Agreement, the following definitions apply:</p>
        <ul className="space-y-3">
          {[
            ['"Service"', "The InvisibleMsg website, tools, generators, and related services for producing and copying invisible Unicode characters."],
            ['"Software"', "Our character generation tools, code, and algorithms that power the Service."],
            ['"Generated Content"', "The invisible Unicode characters produced by our Service when you use the generator."],
            ['"User Content"', "Any text, data, or information you input into our Service."],
            ['"Commercial Use"', "Use for business purposes, profit generation, or commercial advantage of any kind."],
            ['"Personal Use"', "Non-commercial use by an individual for their own private purposes."],
          ].map(([term, def]) => (
            <li key={term} className="flex gap-3">
              <FaCheckCircle className="text-blue-500 mt-1 shrink-0" />
              <div>
                <span className="font-semibold text-gray-800">{term}</span>
                <span className="text-sm text-gray-600 ml-2">{def}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    id: "grant",
    icon: <FaHandshake className="text-blue-400 text-base" />,
    title: "Grant of License",
    content: (
      <div className="space-y-5 text-gray-700 leading-relaxed">
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-3">3.1 Free Service License</h3>
          <p className="mb-4 text-sm">
            Subject to the terms of this Agreement, we grant you a limited, non-exclusive,
            non-transferable, revocable license to use our Service for the following:
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="text-sm font-semibold text-green-800 mb-2">✅ Personal Use Rights</p>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Generate invisible Unicode characters freely</li>
                <li>• Copy and use generated characters for personal purposes</li>
                <li>• Access our educational content and platform guides</li>
                <li>• Share generated characters with others non-commercially</li>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-200 rounded p-4">
              <p className="text-sm font-semibold text-green-800 mb-2">✅ Platform Usage Rights</p>
              <ul className="space-y-1 text-sm text-green-700">
                <li>• Use characters in gaming (PUBG, Free Fire, Discord, Roblox)</li>
                <li>• Use characters on social media (Instagram, TikTok, WhatsApp)</li>
                <li>• Use characters in web forms and applications</li>
                <li>• Use characters for text formatting and creative purposes</li>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">3.2 Commercial Use</h3>
          <p className="text-sm">
            For commercial use — including integrating our tools into paid products, using
            our Service for business operations, or redistributing generated characters
            commercially — you must obtain explicit written permission. Contact us via{" "}
            <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">info@invisiblemsg.com</a>{" "}
            to discuss commercial licensing terms.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "restrictions",
    icon: <FaBan className="text-blue-400 text-base" />,
    title: "License Restrictions",
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p className="text-sm">Under this Agreement, you may <strong>not</strong> do any of the following:</p>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { title: "❌ Copy or Redistribute Our Tools", items: ["Reproduce or distribute our software or algorithms", "Create derivative works based on our proprietary technology", "Reverse engineer or decompile our software", "Scrape or extract our character database"] },
            { title: "❌ Commercial Redistribution", items: ["Sell, rent, or sublicense our Service to third parties", "Create competing services using our technology", "Package our tools with other software commercially", "Use our Service to provide paid services without permission"] },
            { title: "❌ Misrepresentation", items: ["Claim ownership of our software", "Remove or modify copyright notices", "Present our Service as your own creation", "Use our branding or trademarks without permission"] },
            { title: "❌ Technical Abuse", items: ["Attempt to hack or disrupt our systems", "Use automated tools to scrape our content excessively", "Circumvent our security measures", "Interfere with other users' access to our Service"] },
          ].map((block) => (
            <div key={block.title} className="bg-red-50 border border-red-200 rounded p-4">
              <p className="text-sm font-semibold text-red-800 mb-2">{block.title}</p>
              <ul className="space-y-1 text-sm text-red-700">
                {block.items.map((item) => (<li key={item}>• {item}</li>))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "ip",
    icon: <FaShieldAlt className="text-blue-400 text-base" />,
    title: "Intellectual Property Rights",
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">5.1 Our Proprietary Rights</h3>
          <p className="text-sm">
            We retain full ownership of our Software, website content, design, branding,
            and the curated collection of Unicode character compatibility data that powers
            our Service.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded p-4">
          <h3 className="text-base font-semibold text-blue-900 mb-2">5.2 Important: Unicode Characters Are Not Copyrightable</h3>
          <p className="text-sm text-blue-800">
            Unicode characters themselves — including Zero-Width Space (U+200B), Hangul
            Filler (U+3164), Braille Blank (U+2800), Non-Breaking Space (U+00A0), and all
            others — are part of the open Unicode standard and cannot be owned or
            copyrighted by anyone. You have full rights to use any character generated by
            our Service on any platform, for any purpose, without attribution to us.
          </p>
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">5.3 Your Content</h3>
          <p className="text-sm">
            You retain full ownership of any text or data you input into our Service. We do
            not claim any rights over your input content. We process your input solely to
            deliver the requested character generation result and do not store or retain
            your input beyond what is needed.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "tiers",
    icon: <FaStar className="text-blue-400 text-base" />,
    title: "License Tiers",
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border border-[#4ADE80] rounded p-5 bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded">Current</span>
              <h3 className="text-base font-semibold text-gray-900">Free Tier</h3>
            </div>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>Unlimited invisible character generation</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>All character types — ZWSP, NBSP, Hangul Filler, Braille Blank, and more</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>Custom-length string builder (1–100 characters)</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>Live preview and test box</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>Platform guides for all supported apps</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>No signup required — fully anonymous</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-green-500 mt-0.5 shrink-0" /><span>Personal and non-commercial use</span></li>
            </ul>
          </div>
          <div className="border border-gray-200 rounded p-5 bg-gray-50">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-gray-200 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded">Coming Soon</span>
              <h3 className="text-base font-semibold text-gray-400">Pro Tier</h3>
            </div>
            <ul className="space-y-1 text-sm text-gray-400">
              <li className="flex gap-2"><FaCheckCircle className="text-gray-300 mt-0.5 shrink-0" /><span>API access for developers</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-gray-300 mt-0.5 shrink-0" /><span>Bulk generation up to 1,000 characters</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-gray-300 mt-0.5 shrink-0" /><span>Advanced platform compatibility updates</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-gray-300 mt-0.5 shrink-0" /><span>Priority support</span></li>
              <li className="flex gap-2"><FaCheckCircle className="text-gray-300 mt-0.5 shrink-0" /><span>Commercial use permissions included</span></li>
            </ul>
            <p className="text-xs text-gray-400 mt-3">Contact us for early access or commercial licensing inquiries.</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "warranties",
    icon: <FaExclamationTriangle className="text-blue-400 text-base" />,
    title: "Warranties and Disclaimers",
    content: (
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p className="text-sm">
          We provide our Service "as is" without warranties of any kind. Specifically, we
          make no guarantees regarding:
        </p>
        <ul className="space-y-2">
          {[
            "Continuous or uninterrupted availability of the Service",
            "Compatibility of generated characters with all platforms or applications",
            "Specific outcomes from using generated characters on third-party platforms",
            "Compliance with third-party platform terms of service",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm">
              <FaBan className="text-red-400 mt-0.5 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="bg-blue-50 border border-blue-100 rounded p-4 text-sm text-blue-800">
          <strong>Platform Compatibility Note:</strong> We test our characters on major
          platforms regularly. However, platforms like Instagram, Discord, PUBG, and TikTok
          update their validation rules periodically. We are not affiliated with any of
          these platforms and cannot control their policies. Always test characters using
          our preview box before using them publicly.
        </div>
      </div>
    ),
  },
  {
    id: "termination",
    icon: <FaTools className="text-blue-400 text-base" />,
    title: "License Duration and Termination",
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">Termination by You</h3>
            <p className="text-sm">
              You may terminate this License at any time by stopping use of our Service.
              No cancellation steps are required for the free tier since no account or
              payment is involved.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">Termination by Us</h3>
            <p className="text-sm">
              We may terminate your access if you violate this Agreement, abuse our tools,
              engage in prohibited commercial use without permission, or violate applicable
              laws.
            </p>
          </div>
        </div>
        <p className="text-sm">
          Upon termination, your right to use our Service ceases. However, any Unicode
          characters you have already generated and copied are yours to keep and use
          freely — Unicode characters themselves are not subject to this Agreement.
        </p>
      </div>
    ),
  },
  {
    id: "liability",
    icon: <FaGavel className="text-blue-400 text-base" />,
    title: "Limitation of Liability",
    content: (
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p className="text-sm">
          To the maximum extent permitted by law, InvisibleMsg's total liability for any
          claims arising from your use of the Service shall not exceed the amount you paid
          for the Service (which is zero for free tier users).
        </p>
        <p className="text-sm">
          We are not liable for indirect, consequential, or punitive damages, including
          loss of data, account suspensions on third-party platforms, formatting issues in
          third-party applications, or any outcome resulting from platform policy changes.
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded p-4 text-sm text-gray-600">
          <strong>Third-Party Disclaimer:</strong> We are not affiliated with, endorsed
          by, or connected to Instagram, Discord, WhatsApp, TikTok, PUBG Mobile, Free
          Fire, Roblox, Fortnite, or any other platform mentioned on this site. All
          trademarks belong to their respective owners.
        </div>
      </div>
    ),
  },
  {
    id: "governing-law",
    icon: <FaGavel className="text-blue-400 text-base" />,
    title: "Governing Law & Dispute Resolution",
    content: (
      <div className="space-y-3 text-gray-700 leading-relaxed">
        <p className="text-sm">
          This License Agreement is governed by and construed in accordance with the laws
          of the United States, without regard to conflict of law principles — consistent
          with our{" "}
          <a href="/terms/" className="text-blue-600 underline hover:text-blue-500">Terms of Service</a>.
        </p>
        <p className="text-sm">
          We encourage resolving any licensing concerns informally first by contacting{" "}
          <a href="mailto:info@invisiblemsg.com" className="text-blue-600 underline hover:text-blue-500">info@invisiblemsg.com</a>.
          Any dispute that cannot be resolved informally will be handled on an individual
          basis and not as part of a class action, collective action, or representative
          proceeding, to the fullest extent permitted by applicable law.
        </p>
      </div>
    ),
  },
  {
    id: "special",
    icon: <FaUniversity className="text-blue-400 text-base" />,
    title: "Special Provisions",
    content: (
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <div className="grid md:grid-cols-3 gap-3">
          {[
            { title: "Educational Use", body: "Academic institutions and educators may use our Service freely for classroom instruction and research. Citation is appreciated but not required for Unicode characters themselves." },
            { title: "Open Source Projects", body: "Non-commercial open source projects may freely reference and integrate our tool. Contact us if you need guidance on integration or want to collaborate." },
            { title: "Accessibility Projects", body: "Projects focused on assistive technology and screen reader compatibility receive special consideration. We are committed to ensuring our characters work across accessibility tools." },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-[#4ADE80] rounded p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "misc",
    icon: <FaListUl className="text-blue-400 text-base" />,
    title: "Entire Agreement & Severability",
    content: (
      <ul className="space-y-3 text-gray-700 text-sm leading-relaxed list-disc pl-5">
        <li><strong>Entire Agreement:</strong> This License Agreement, together with our Terms of Service and Privacy Policy, constitutes the complete agreement regarding your use of our Service.</li>
        <li><strong>Severability:</strong> If any provision of this Agreement is found unenforceable, the remaining provisions remain in full force.</li>
        <li><strong>No Waiver:</strong> Our failure to enforce any provision does not constitute a waiver of that provision or any other provision.</li>
      </ul>
    ),
  },
  {
    id: "updates",
    icon: <FaFileContract className="text-blue-400 text-base" />,
    title: "Updates to This Agreement",
    content: (
      <p className="leading-relaxed text-gray-700 text-sm">
        We may update this License Agreement from time to time. For material changes, we
        will update the "Last Updated" date at the top of this page. Continued use of our
        Service after changes constitutes your acceptance of the updated terms. We
        encourage you to review this page periodically. If you disagree with a material
        change, your remedy is to stop using the Service.
      </p>
    ),
  },
];

// ─── PAGE COMPONENT ───────────────────────────────────────────────────────────
export default function LicensePage() {
  return (
    <main className="min-h-screen bg-white">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      <div className="xl:px-[69px] mx-auto px-4 flex flex-col lg:flex-row gap-8 pb-9">
        <div className="flex-1 min-w-0 text-black">
          {/* ── H1 + Meta ── */}
          <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-3">License Agreement</h1>
          <p className="text-sm text-gray-500 mb-8">
            Effective Date: <strong className="text-gray-700">January 2025</strong> &nbsp;·&nbsp;
            Last Updated: <strong className="text-gray-700">June 2026</strong> &nbsp;·&nbsp;
            Applies to: <a href="/" className="text-blue-600 hover:underline">invisiblemsg.com</a> and all tools/pages &nbsp;·&nbsp;
            Contact: <a href="mailto:info@invisiblemsg.com" className="text-blue-600 hover:underline">info@invisiblemsg.com</a>
          </p>

          {/* ── Trust Bar ── */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-9 bg-blue-50 rounded p-6" aria-label="License trust signals">
            {TRUST_STATS.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center gap-2">
                {item.icon}
                <span className="font-semibold text-gray-800 text-sm">{item.label}</span>
                <span className="text-xs text-gray-500">{item.sub}</span>
              </div>
            ))}
          </section>

          {/* ── Quick Summary ── */}
          <section className="bg-blue-50 border border-blue-100 rounded p-5 mb-9" aria-label="Plain English summary">
            <h2 className="text-base font-semibold text-blue-900 mb-3">Quick Summary (Plain English)</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: "✅", title: "Free forever", body: "All tools are free. No signup. No payment. No hidden limits for personal use." },
                { icon: "✅", title: "Characters are yours", body: "Unicode characters cannot be owned by anyone. Copy from our tool, use anywhere — no attribution needed." },
                { icon: "⚠️", title: "Commercial use = contact us", body: "Building a product with our tools or reselling our service? Reach out first." },
              ].map((item) => (
                <div key={item.title} className="text-sm text-blue-800">
                  <p className="text-lg mb-1">{item.icon}</p>
                  <p className="font-semibold mb-1">{item.title}</p>
                  <p className="text-blue-700">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── All Sections ── */}
          {SECTIONS.map((section) => (
            <section key={section.id} className="mb-10" aria-labelledby={section.id}>
              <h2 id={section.id} className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
                {section.icon}
                {section.title}
              </h2>
              {section.content}
            </section>
          ))}

          {/* ── Contact Footer ── */}
          <section className="bg-gray-50 border border-gray-100 rounded p-6" aria-labelledby="contact-license">
            <h2 id="contact-license" className="text-lg font-semibold text-blue-600 mb-3">License Questions?</h2>
            <p className="text-gray-700 text-sm mb-4">
              If you have questions about this License Agreement, commercial use, or any
              other licensing inquiry, contact us directly. We aim to respond within
              48–72 hours.
            </p>
            <a href="mailto:info@invisiblemsg.com" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition">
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