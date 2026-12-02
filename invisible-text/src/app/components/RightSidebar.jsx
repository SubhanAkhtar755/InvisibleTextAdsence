// app/components/RightSidebar.jsx
import Link from "next/link";
import { Type , Shuffle } from "lucide-react";
import BlogSidebar from "./BlogSidebar";


const tools = [
  {
    icon: <Type size={16} />,
    iconStyle: "bg-[#1a0a2e] text-violet-400 border border-violet-500/40",
    name: "Fancy Text Generator",
    desc: "𝓑𝓸𝓵𝓭, 𝒾𝓉𝒶𝓁𝒾𝒸 & unicode fonts",
    href: "/fancy-text-generator/",
  },
   {
    icon: <Shuffle size={16} />,
    iconStyle: "bg-[#062e1f] text-emerald-400 border border-emerald-500/40",
    name: "Random Case Generator",
    desc: "rAnDoM & AlTeRnAtE case converter",
    href: "/random-case-generator/",
  },
];

export default function RightSidebar() {
  return (
    <aside className="space-y-4">
    

      {/* TOOLS SIDEBAR */}
      <div className="bg-gray-900 border border-gray-700 rounded overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[10px] font-bold text-green-400 tracking-widest uppercase">
              More Tools
            </span>
          </div>

          <p className="text-[15px] font-bold text-gray-100 mb-0.5">
            Text Utilities
          </p>

          <p className="text-[11px] text-gray-500">
            Works on Instagram, Discord, TikTok &amp; more
          </p>
        </div>

        {/* Tool List */}
        <div className="p-2.5 grid gap-1.5">
          {tools.map((tool, i) => (
            <Link
              key={i}
              href={tool.href}
              prefetch={false}
              className="grid grid-cols-[36px_1fr] gap-2.5 items-center px-2.5 py-2 border border-gray-700 rounded hover:border-sky-500 hover:bg-[#0c2233] transition-all"
            >
              <div
                className={`w-9 h-9 rounded grid place-items-center flex-shrink-0 ${tool.iconStyle}`}
              >
                {tool.icon}
              </div>

              <div>
                <strong className="block text-[12px] font-bold text-gray-100 leading-tight mb-0.5">
                  {tool.name}
                </strong>

                <span className="text-[11px] text-gray-500">{tool.desc}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-gray-800">
          <p className="text-[11px] text-gray-600">
            All tools are <span className="text-green-400 font-bold">free</span>{" "}
            — no signup needed
          </p>
        </div>
      </div>
      {/* BLOG SIDEBAR */}
      <BlogSidebar />
    </aside>
  );
}
