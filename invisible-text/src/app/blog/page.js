import Link from "next/link";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import { blogs, categories } from "@/lib/blogData";

// ─── METADATA ─────────────────────────────────────────────────────────────────
export const metadata = {
  title: "Invisible Text Blog | Blank Space, Unicode & Invisible Character Guides",
  description:
    "Explore invisible text guides, blank space tutorials, Unicode tricks and invisible character resources for Discord, WhatsApp, Instagram, TikTok and gaming usernames.",
  keywords: [
    "invisible text blog",
    "blank space copy paste",
    "invisible character guide",
    "discord invisible text",
    "free fire blank space",
    "unicode invisible character",
    "empty message trick",
    "invisible nickname",
    "blank unicode character",
    "invisible text generator blog",
  ],
  alternates: {
    canonical: "https://invisiblemsg.com/blog/",
  },
};

// ─── SCHEMA ──────────────────────────────────────────────────────────────────
const schemas = [
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "InvisibleMsg Blog",
    url: "https://invisiblemsg.com/blog/",
    description:
      "Explore invisible text guides, blank space tutorials, Unicode tricks and invisible character resources for Discord, WhatsApp, Instagram, TikTok and gaming usernames.",
    inLanguage: "en-US",
    blogPost: blogs.map((b) => ({
      "@type": "BlogPosting",
      headline: b.title,
      url: `https://invisiblemsg.com/blog/${b.slug}/`,
      datePublished: b.date,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://invisiblemsg.com/blog/" },
    ],
  },
];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc]">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ── HERO ── */}
      <section className="pb-10 border-b border-gray-300 text-black">
        <div className="w-[min(1120px,94%)] mx-auto">

          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
            Text Tools, Unicode{" "}
            <span className="text-blue-600">&amp; Social Media Guides</span>
          </h1>

          <p className="max-w-[860px] text-gray-700 text-[17px] leading-8 mb-7">
            Explore helpful guides about invisible text, fancy fonts, Unicode
            characters, blank spaces, stylish nicknames, Discord tricks,
            Instagram bios, TikTok text styles and other online text tools.
            Learn how to copy, generate and use unique text styles across apps,
            games and social platforms with easy step-by-step tutorials.
          </p>

          {/* Category links */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                prefetch={false}
                className="bg-white border border-gray-200 text-blue-700 px-4 py-2 rounded text-[13px] font-bold shadow-sm hover:border-blue-400 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="py-8">
        <div className="w-[min(1120px,94%)] mx-auto grid lg:grid-cols-[1fr_310px] gap-6 items-start">

          {/* LEFT — BLOG CARDS */}
          <div className="space-y-6">
            {blogs.map((blog) => {
              const cat = categories.find((c) => c.name === blog.category);
              return (
                <article
                  key={blog.slug}
                  className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <Link
                      href={cat ? `/category/${cat.slug}` : "/blog"}
                      prefetch={false}
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        cat?.color ?? "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {blog.category}
                    </Link>
                    <span className="text-sm text-gray-500">{blog.date}</span>
                  </div>

                  <h2 className="text-[26px] font-black tracking-[-0.03em] leading-tight mb-4 text-black hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${blog.slug}`} prefetch={false}>
                      {blog.title}
                    </Link>
                  </h2>

                  <p className="text-gray-700 leading-7 mb-6 text-[15px]">
                    {blog.description}
                  </p>

                  <Link
                    href={`/blog/${blog.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
                  >
                    Read Full Guide →
                  </Link>
                </article>
              );
            })}
          </div>

          {/* RIGHT — SIDEBAR */}
          <div className="space-y-6">
            <RightSidebar />
          </div>
        </div>
      </section>

      <InvisibleFooter />
    </main>
  );
}