// ─── SHARED BLOG DATA ──────────────────────────────────────────────────────
// Single source of truth for all blog posts + categories.
// Both /blog and /category/[slug] pages import from here so everything
// stays in sync automatically when you add a new post.

export const blogs = [
  {
    slug: "fortnite-invisible-name-fncs",
    title: "Fortnite Invisible Name FNCS 2026: How to Get a Blank Username Like the Pros",
    description:
      "A blank name in FNCS is real and intentional. This guide shows you exactly how to set it up in under 60 seconds — just like the pros dropping hot with empty usernames.",
    category: "Gaming",
    date: "April 20, 2026",
  },
  {
    slug: "what-is-unicode-invisible-character",
    title: "What Is a Unicode Invisible Character? Complete Guide",
    description:
      "Unicode invisible characters are real text characters with no visible shape. This guide explains what they are, how they work, the most common code points like U+200B and U+3164, and why apps treat them as valid text even when you see nothing.",
    category: "Unicode",
    date: "May 2026",
  },
  {
    slug: "bafta-games-awards-invisible-names",
    title: "BAFTA Games Awards 2026: Best Invisible Name Ideas for Every Nominated Game",
    description:
      "42 games, 17 categories, April 17 at Queen Elizabeth Hall. Every major gaming event floods players into those games — here are the best invisible names for each BAFTA-nominated title.",
    category: "Gaming",
    date: "April 6, 2026",
  },
  {
    slug: "jujutsu-kaisen-pubg-name",
    title: "Jujutsu Kaisen PUBG Name 2026: Best JJK Invisible Name Ideas (Copy Paste)",
    description:
      "JJK x PUBG Mobile v4.3 collab is live with Gojo, Sukuna, Itadori, Nobara, Megumi, and Geto. If you're running JJK skins, your name should match. Copy-paste ready invisible name ideas inside.",
    category: "Gaming",
    date: "April 5, 2026",
  },
  {
    slug: "pubg-mobile-8th-anniversary-invisible-name",
    title: "PUBG Mobile 8th Anniversary 2026: Best Invisible Name Ideas for Version 4.3",
    description:
      "PUBG Mobile just hit 8 years. Version 4.3 brings Evolving Universe mode, a JJK comeback, MrBeast vaults, and an OneRepublic theme song. Players flooding in want fresh, unique identities.",
    category: "Gaming",
    date: "April 5, 2026",
  },
  {
    slug: "pubg-vs-bgmi-invisible-name",
    title: "PUBG vs BGMI Invisible Name — What's Different in 2026?",
    description:
      "Both PUBG Mobile and BGMI use invisible Unicode characters for blank names, but there are real differences: which characters work, how many you need, and what happens after game updates.",
    category: "Gaming",
    date: "March 31, 2026",
  },
  {
    slug: "invisible-text-blank-characters-guide",
    title: "Complete Guide to Invisible Text and Blank Characters in 2026",
    description:
      "How do people send blank WhatsApp messages or create invisible PUBG and Fortnite usernames? The secret lies in special Unicode characters that appear as empty space but contain hidden content.",
    category: "Invisible Text",
    date: "March 17, 2026",
  },
  {
    slug: "discord-invisible-name-vs-blank-name",
    title: "Discord Invisible Name vs Blank Name — What's the Difference?",
    description:
      "Someone asks for an invisible Discord name, another wants a blank Discord name. Are they the same? Short answer: yes — but the nuance matters. Here's the complete breakdown.",
    category: "Messaging",
    date: "March 2026",
  },
  {
    slug: "tiktok-invisible-name-stopped-working",
    title: "Why Your TikTok Invisible Name Stopped Working in 2026",
    description:
      "You set a blank TikTok display name, it worked great — then suddenly it shows again or you can't set it anymore. TikTok v37.x tested. Here are the 7 most common reasons and the exact fix.",
    category: "Social Media",
    date: "March 2026",
  },
  {
    slug: "instagram-profile-aesthetic-minimalist-tricks",
    title: "Instagram Profile Aesthetic 2026: 15 Tricks for a Minimalist Look",
    description:
      "With over 2 billion monthly active users you have approximately 1.7 seconds to make an impression. Most users treat profile optimization as an afterthought — here are 15 tricks that actually work.",
    category: "Social Media",
    date: "2026",
  },
  {
    slug: "tiktok-invisible-name-tricks",
    title: "10 TikTok Name Tricks Nobody Tells You (Including Invisible Names)",
    description:
      "Your TikTok username affects discoverability, memorability, and brand presence. In 2026 with TikTok prioritizing searchability, these advanced formatting tricks separate top creators from the rest.",
    category: "Social Media",
    date: "2026",
  },
  {
    slug: "instagram-invisible-text",
    title: "5 Working Methods to Use Invisible Text on Instagram Without Account Restrictions (2026)",
    description:
      "Invisible text on Instagram can make profiles, highlights, and captions look clean and minimal. Used carefully it won't trigger restrictions — here are 5 methods confirmed working in 2026.",
    category: "Social Media",
    date: "2026",
  },
  {
    slug: "blank-character-applications-use-cases",
    title: "10 Blank Character Applications & Use Cases in 2026",
    description:
      "Blank characters are not just for usernames or empty messages. Creative people have found dozens of unique uses that go far beyond the basics — from social tricks to everyday formatting problems.",
    category: "Invisible Text",
    date: "March 21, 2026",
  },
  {
    slug: "invisible-text-not-working-fix",
    title: "Invisible Text Not Working 2026 | Fix All Issues Fast",
    description:
      "Blank WhatsApp message showed as a box? Invisible Discord name got rejected? Gaming username appeared as weird symbols? Don't worry — this complete fix guide covers every platform.",
    category: "Invisible Text",
    date: "October 2025",
  },
];

// ─── CATEGORIES ─────────────────────────────────────────────────────────────
// Every category lives here, even ones with 0 posts right now (e.g. Discord,
// Instagram). Their page will still generate and just show a "coming soon"
// state until you add a matching blog post above.
export const categories = [
  {
    name: "Invisible Text",
    slug: "invisible-text",
    description:
      "Everything about invisible and blank Unicode characters — how they work, where they're used, and how to fix them when they break.",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Unicode",
    slug: "unicode",
    description:
      "Deep dives into Unicode code points, blank characters, and how different apps and platforms interpret invisible text.",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Social Media",
    slug: "social-media",
    description:
      "Invisible text and formatting tricks for Instagram, TikTok, and other social platforms.",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Messaging",
    slug: "messaging",
    description:
      "Blank and invisible text tricks for WhatsApp, Discord, and other messaging apps.",
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Gaming",
    slug: "gaming",
    description:
      "Invisible and blank username ideas for Fortnite, PUBG, BGMI, Free Fire, and other games.",
    color: "bg-orange-100 text-orange-700",
  },
 
];

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug);
}

export function getBlogsByCategory(categoryName) {
  return blogs.filter((b) => b.category === categoryName);
}