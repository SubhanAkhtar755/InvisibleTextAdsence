import Link from "next/link";

const SOCIALS = [
  {
    name: "Instagram",
    link: "https://www.instagram.com/msginvisible?igsh=ZjZ3ZTd2ZnpkN2Vo",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm5 6.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 6.2A2.4 2.4 0 1 0 9.6 12 2.4 2.4 0 0 0 12 14.4zM18 6.5a1 1 0 1 1-1-1 1 1 0 0 1 1 1z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/share/1NJsZnaoS8/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13 22v-8h3l1-4h-4V8c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v3H6v4h3v8h4z" />
      </svg>
    ),
  },
];

const NAV_LINKS = [
  ["About", "/about/"],
  ["Privacy Policy", "/privacy/"],
  ["Terms", "/terms/"],
  ["Blog", "/blog/"],
  ["Contact", "/contact/"],
  ["License Agreement", "/license-agreement/"],
];

// Flattened list of all header links + dropdown items (no dropdown UI here, just simple links)
const TOOL_LINKS = [
  { name: "Invisible Detector", href: "/invisible-detector" },
  { name: "Blank Name for PUBG", href: "/invisible-name-pubg" },
  { name: "Invisible Character Fortnite", href: "/fortnite-invisible-character" },
  { name: "Roblox Invisible Name", href: "/roblox-invisible-name" },
  { name: "Invisible Name for Free Fire", href: "/invisible-name-free-fire" },
  { name: "Invisible Character for Steam", href: "/steam-invisible-character" },
  { name: "Blank Name Twitter", href: "/blank-name-twitter" },
  { name: "Blank Space for Instagram", href: "/blank-space-instagram" },
  { name: "Blank Space on YouTube", href: "/blank-space-youtube" },
  { name: "FB Invisible Name", href: "/facebook-invisible-name" },
  { name: "Invisible Text for TikTok", href: "/invisible-name-tiktok" },
  { name: "Blank WhatsApp Message", href: "/blank-whatsapp-message" },
  { name: "Invisible Text for Discord", href: "/invisible-name-discord" },
  { name: "Blank Message Telegram", href: "/blank-message-telegram" },
  { name: "Blank Chat Copy", href: "/blank-chat-copy" },
  { name: "Blank Space Character HTML", href: "/blank-space-character-html" },
  { name: "Blank Text Survey", href: "/blank-text-survey" },
  { name: "Blank Forms Invisible Words", href: "/blank-forms-invisible-words" },
];

export default function InvisibleFooter() {
  const year = new Date().getFullYear();

  const title = "text-black font-medium mb-4 uppercase text-sm tracking-wider";

  return (
    <footer className="bg-gray-50 border-t text-black">
      <div className="xl:px-[69px] mx-auto px-6 py-4 ">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <img
                src="/Logo.webp"
                alt="InvisibleMsg Logo"
                width={160}
                height={40}
                className="object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed">
              Generate blank and invisible Unicode characters instantly. Perfect
              for Instagram bios, Discord formatting, WhatsApp messages and
              gaming names.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className={title}>
              <strong>Navigation</strong>
            </p>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="hover:text-sky-400 transition hover:pl-1 inline-block"
                    prefetch={false}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools (flattened, simple links - no dropdown) */}
          <div>
            <p className={title}>
              <strong>Tools</strong>
            </p>
            <ul className="space-y-3 text-sm">
              {TOOL_LINKS.map(({ name, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="hover:text-sky-400 transition hover:pl-1 inline-block"
                    prefetch={false}
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow + Contact merged */}
          <div>
            <p className={title}>
              <strong>Follow Us</strong>
            </p>

            <p className="text-sm mb-4">
              Stay connected for updates, new tools and feature releases.
            </p>

            <div className="flex gap-4 mb-6">
              {SOCIALS.map(({ name, link, icon }) => (
                <a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="w-9 h-9 flex items-center justify-center text-white
                  rounded-full bg-gray-800 hover:bg-blue-600 transition"
                >
                  {icon}
                </a>
              ))}
            </div>

            <p className="text-sm mb-2">Business & support inquiries:</p>
            <a
              href="mailto:info@invisiblemsg.com"
              className="text-blue-600 hover:text-blue-500 transition text-sm break-all"
            >
              info@invisiblemsg.com
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-2 text-center text-xs">
          © {year} InvisibleMsg. All rights reserved.
        </div>
      </div>
    </footer>
  );
}