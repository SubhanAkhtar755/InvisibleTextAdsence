// app/components/BlogSidebar.jsx
import Link from "next/link";
import { FileText, Eye, Sparkles, Gamepad2, Wrench } from "lucide-react";

const blogs = [
  {
    icon: <Eye size={16} />,
    iconStyle: "bg-[#0f172a] text-purple-400 border border-purple-500/40",
    name: "Unicode Invisible Character",
    desc: "Unicode invisible characters are real text characters with no visible shape.",
    href: "/blog/what-is-unicode-invisible-character/",
  },
  {
    icon: <FileText size={16} />,
    iconStyle: "bg-[#0f172a] text-sky-400 border border-sky-500/40",
    name: "Invisible Text & Blank Characters Guide",
    desc: "Complete guide to using invisible text and blank characters everywhere.",
    href: "/blog/invisible-text-blank-characters-guide/",
  },
  {
    icon: <Gamepad2 size={16} />,
    iconStyle: "bg-[#0f172a] text-emerald-400 border border-emerald-500/40",
    name: "Fortnite Invisible Name (FNCS)",
    desc: "How to set up an invisible name in Fortnite for FNCS and ranked play.",
    href: "/blog/fortnite-invisible-name-fncs/",
  },
  {
    icon: <Sparkles size={16} />,
    iconStyle: "bg-[#0f172a] text-pink-400 border border-pink-500/40",
    name: "TikTok Invisible Name Tricks",
    desc: "Easy tricks to set a blank or invisible name on TikTok.",
    href: "/blog/tiktok-invisible-name-tricks/",
  },
  {
    icon: <Wrench size={16} />,
    iconStyle: "bg-[#0f172a] text-amber-400 border border-amber-500/40",
    name: "Invisible Text Not Working? Fix It",
    desc: "Common reasons invisible text fails and how to fix them.",
    href: "/blog/invisible-text-not-working-fix/",
  },
];

export default function BlogSidebar() {
  return (
    <aside>
      <div className="bg-gray-900 border border-gray-700 rounded overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            <span className="text-[10px] font-bold text-sky-400 tracking-widest uppercase">
              Latest Blog
            </span>
          </div>

          <p className="text-[15px] font-bold text-gray-100 mb-0.5">
            Helpful Guides
          </p>

          <p className="text-[11px] text-gray-500">
            Tips, tutorials & hidden text tricks
          </p>
        </div>

        {/* Blog List */}
        <div className="p-2.5 grid gap-1.5">
          {blogs.map((blog, i) => (
            <Link
              key={i}
              href={blog.href}
              prefetch={false}
              className="grid grid-cols-[36px_1fr] gap-2.5 items-center px-2.5 py-2 border border-gray-700 rounded hover:border-sky-500 hover:bg-[#0c2233] transition-all"
            >
              <div
                className={`w-9 h-9 rounded grid place-items-center flex-shrink-0 ${blog.iconStyle}`}
              >
                {blog.icon}
              </div>

              <div>
                <strong className="block text-[12px] font-bold text-gray-100 leading-tight mb-0.5">
                  {blog.name}
                </strong>

                <span className="text-[11px] text-gray-500">
                  {blog.desc}
                </span>
              </div>
            </Link>
          ))} 
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-gray-800">
          <p className="text-[11px] text-gray-600">
            New blog posts added regularly
          </p>
        </div>
      </div>
    </aside>
  );
}