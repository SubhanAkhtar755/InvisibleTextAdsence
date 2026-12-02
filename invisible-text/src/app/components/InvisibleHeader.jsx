"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiMenu, FiX, FiChevronDown, FiEye } from "react-icons/fi";

const LINKS = [{ name: "Invisible Detector", href: "/invisible-detector" }];

const DROPDOWNS = [
  {
    name: "Gaming Tools",
    items: [
      {
        name: "Blank Name for PUBG",
        desc: "Copy & paste blank PUBG names",
        href: "/invisible-name-pubg",
      },
      {
        name: "Invisible Character Fortnite",
        desc: "Hidden names for Fortnite",
        href: "/fortnite-invisible-character",
      },
      {
        name: "Roblox Invisible Name",
        desc: "Copy and paste for Roblox",
        href: "/roblox-invisible-name",
      },
      {
        name: "Invisible Name for Free Fire",
        desc: "Blank names for FF profiles",
        href: "/invisible-name-free-fire",
      },
      {
        name: "Invisible Character for Steam",
        desc: "Hidden Steam usernames",
        href: "/steam-invisible-character",
      },
    ],
  },
  {
    name: "Social Media Tools",
    items: [
      {
        name: "Blank Name Twitter",
        desc: "Invisible names for X/Twitter",
        href: "/blank-name-twitter",
      },
      {
        name: "Blank Space for Instagram",
        desc: "Empty highlight names & bios",
        href: "/blank-space-instagram",
      },
      {
        name: "Blank Space on YouTube",
        desc: "Hidden text for YouTube",
        href: "/blank-space-youtube",
      },
      {
        name: "FB Invisible Name",
        desc: "Copy & paste for Facebook",
        href: "/facebook-invisible-name",
      },
      {
        name: "Invisible Text for TikTok",
        desc: "Blank TikTok display names",
        href: "/invisible-name-tiktok",
      },
    ],
  },
  {
    name: "Messaging Tools",
    items: [
      {
        name: "Blank WhatsApp Message",
        desc: "Send empty WhatsApp texts",
        href: "/blank-whatsapp-message",
      },
      {
        name: "Invisible Text for Discord",
        desc: "Hidden Discord names",
        href: "/invisible-name-discord",
      },
      {
        name: "Blank Message Telegram",
        desc: "Empty Telegram messages",
        href: "/blank-message-telegram",
      },
      {
        name: "Blank Chat Copy",
        desc: "Copy-paste blank chat text",
        href: "/blank-chat-copy",
      },
    ],
  },
  {
    name: "Web Form Tools",
    items: [
      {
        name: "Blank Space Character HTML",
        desc: "Invisible chars for HTML/CSS",
        href: "/blank-space-character-html",
      },
      {
        name: "Blank Text Survey",
        desc: "Bypass empty field validation",
        href: "/blank-text-survey",
      },
      {
        name: "Blank Forms Invisible Words",
        desc: "Hidden text for web forms",
        href: "/blank-forms-invisible-words",
      },
    ],
  },
];

export default function InvisibleHeader() {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const handleEnter = (name) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(name);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header className="border-b bg-white/80 backdrop-blur-md top-0 z-50 text-black mb-5 shadow-sm">
      {" "}
      {/* Desktop Top Bar */}
      <div className="hidden md:block border-b border-gray-200 bg-gray-50">
        <div className="xl:px-[69px] mx-auto flex justify-end items-center px-4 h-9">
          <div className="flex items-center gap-5 text-xs text-gray-600">
            <Link
              href="/about/"
              prefetch={false}
              className="hover:text-blue-600 transition-colors"
            >
              About
            </Link>

            <Link
              href="/contact/"
              prefetch={false}  
              className="hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>

            <Link
              href="/privacy/"
              prefetch={false}
              className="hover:text-blue-600 transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms/"
              prefetch={false}
              className="hover:text-blue-600 transition-colors"
            >
              Terms & Conditions
            </Link>

            <Link
              href="/license-agreement/"
              prefetch={false}
              className="hover:text-blue-600 transition-colors"
            >
              License Agreement
            </Link>
          </div>
        </div>
      </div>
      <div className="xl:px-[69px] mx-auto flex items-center justify-between px-4 py-2">
        <Link href="/" className="flex items-center">
          <img
            src="/Logo.webp"
            alt="InvisibleMsg Logo"
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-1 font-medium text-gray-700 items-center">
          {LINKS.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              className="flex items-center gap-1.5 px-3 py-2 rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              <FiEye size={16} />
              {name}
            </Link>
          ))}

          {DROPDOWNS.map((dropdown, idx) => (
            <div
              key={dropdown.name}
              className="relative"
              onMouseEnter={() => handleEnter(dropdown.name)}
              onMouseLeave={handleLeave}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded transition-colors ${
                  activeDropdown === dropdown.name
                    ? "bg-blue-50 text-blue-600"
                    : "hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                {dropdown.name}
                <FiChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    activeDropdown === dropdown.name ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeDropdown === dropdown.name && (
                <div
                  className={`absolute top-full pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150 ${
                    idx === DROPDOWNS.length - 1 ? "right-0" : "left-0"
                  }`}
                >
                  <div className="bg-white border border-gray-200 rounded shadow-xl w-72 p-2">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={false}
                        className="block px-3 py-2 rounded hover:bg-blue-50 transition-colors group"
                      >
                        <div className="text-sm font-semibold text-gray-800 group-hover:text-blue-600">
                          {item.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {item.desc}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 z-50 rounded"
        >
          {open ? (
            <FiX size={24} className="text-white" />
          ) : (
            <FiMenu size={24} />
          )}
        </button>
      </div>
      {/* Mobile Overlay */}
      {open && (
        <nav className="md:hidden fixed inset-0 h-screen w-screen bg-black/95 flex flex-col gap-2 z-40 overflow-y-auto py-24 px-6">
          {LINKS.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-2xl font-bold text-white hover:text-blue-600 transition py-2"
            >
              {name}
            </Link>
          ))}

          {DROPDOWNS.map((dropdown) => {
            const isOpen = mobileDropdown === dropdown.name;
            return (
              <div
                key={dropdown.name}
                className="border-t border-white/20 pt-2"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileDropdown((prev) =>
                      prev === dropdown.name ? null : dropdown.name,
                    )
                  }
                  className="flex items-center justify-between w-full text-2xl font-bold text-white hover:text-blue-600 transition py-2"
                >
                  <span>{dropdown.name}</span>
                  <FiChevronDown
                    size={20}
                    className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isOpen && (
                  <div className="flex flex-col gap-1 pl-4 pb-2">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="text-base text-gray-300 hover:text-blue-500 transition py-1.5"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}
