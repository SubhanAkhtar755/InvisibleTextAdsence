import Link from "next/link";
import { notFound } from "next/navigation";
import InvisibleHeader from "@/app/components/InvisibleHeader";
import InvisibleFooter from "@/app/components/InvisibleFooter";
import RightSidebar from "@/app/components/RightSidebar";
import { categories, getCategoryBySlug, getBlogsByCategory } from "@/lib/blogData";

// ─── STATIC PARAMS ────────────────────────────────────────────────────────
// Generates a page for EVERY category, even ones with 0 posts right now
// (e.g. Discord, Instagram). As soon as you add a blog with that category
// name, it'll automatically show up here — no extra work needed.
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

// ─── METADATA ─────────────────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: `${category.name} Guides | InvisibleMsg Blog`,
    description: category.description,
    keywords: [
      `${category.name.toLowerCase()} invisible text`,
      `${category.name.toLowerCase()} blank character`,
      `${category.name.toLowerCase()} guides`,
    ],
    alternates: {
      canonical: `https://invisiblemsg.com/category/${category.slug}/`,
    },
  };
}

// ─── PAGE ─────────────────────────────────────────────────────────────────
export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryBlogs = getBlogsByCategory(category.name);

  // ─── SCHEMA (only built from posts that actually exist) ──────────────
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} Guides`,
      url: `https://invisiblemsg.com/category/${category.slug}/`,
      description: category.description,
      inLanguage: "en-US",
      ...(categoryBlogs.length > 0 && {
        mainEntity: {
          "@type": "ItemList",
          itemListElement: categoryBlogs.map((blog, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `https://invisiblemsg.com/blog/${blog.slug}/`,
            name: blog.title,
          })),
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://invisiblemsg.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://invisiblemsg.com/blog/" },
        {
          "@type": "ListItem",
          position: 3,
          name: category.name,
          item: `https://invisiblemsg.com/category/${category.slug}/`,
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f9fc]">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

       <InvisibleHeader />



      {/* ── HERO (centered, simple H1 + paragraph) ── */}
      <section className="pb-10 border-b border-gray-300 text-black">
        <div className="w-[min(1120px,94%)] mx-auto text-center">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${category.color}`}
          >
            {category.name}
          </span>

          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            {category.name} Guides
          </h1>

          <p className="max-w-[720px] mx-auto text-gray-700 text-[17px] leading-8">
            {category.description}
          </p>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="py-8">
        <div className="w-[min(1120px,94%)] mx-auto grid lg:grid-cols-[1fr_310px] gap-6 items-start">

          {/* LEFT — BLOG CARDS */}
          <div className="space-y-6">
            {categoryBlogs.length > 0 ? (
              categoryBlogs.map((blog) => (
                <article
                  key={blog.slug}
                  className="bg-white border border-blue-600 rounded shadow-[0_8px_24px_rgba(15,23,42,0.06)] p-6 md:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${category.color}`}>
                      {blog.category}
                    </span>
                    <span className="text-sm text-gray-500">{blog.date}</span>
                  </div>

                  <h2 className="text-[26px] font-black tracking-[-0.03em] leading-tight mb-4 text-black hover:text-blue-600 transition-colors">
                    <Link href={`/blog/${blog.slug}`} prefetch={false}>
                      {blog.title}
                    </Link>
                  </h2>

                  <p className="text-gray-700 leading-7 mb-6 text-[15px]">{blog.description}</p>

                  <Link
                    href={`/blog/${blog.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
                  >
                    Read Full Guide →
                  </Link>
                </article>
              ))
            ) : (
              <div className="bg-white border border-gray-200 rounded shadow-sm p-10 text-center">
                <p className="text-gray-700 text-[16px] leading-7">
                  No {category.name} guides yet — new posts are coming soon. Check back shortly!
                </p>
                <Link
                  href="/blog"
                  prefetch={false}
                  className="inline-flex items-center gap-2 mt-5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-5 py-3 rounded-xl font-bold text-sm transition-colors"
                >
                  Browse All Guides →
                </Link>
              </div>
            )}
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