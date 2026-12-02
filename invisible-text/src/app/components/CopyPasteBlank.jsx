"use client";
import { useState } from "react";
import AdSlot from "./AdSlot";

export default function CopyPasteBlank() {
  const [active, setActive] = useState(null);

  const sizes = [
    { id: 1, repeat: 2, width: "min-w-[45px]" },
    { id: 2, repeat: 6, width: "min-w-[90px]" },
    { id: 3, repeat: 14, width: "min-w-[130px]" },
    { id: 4, repeat: 50, width: "min-w-[170px]" },
  ];

  const copyText = async (repeat, id) => {
    const text = "\u3164".repeat(repeat);

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    // Google Analytics Event
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "copy_click", {
        length: repeat,
      });
    }

    setActive(id);
    setTimeout(() => setActive(null), 1200);
  };

  return (
    <section className="py-5">
      
      <div className="max-w-4xl mx-auto px-6 flex justify-center flex-wrap gap-1">
        {sizes.map(({ id, repeat, width }) => (
          <div
            key={id}
            onClick={() => copyText(repeat, id)}
            className={`cursor-pointer bg-green-200 border-2 border-blue-600 rounded h-10 flex items-center justify-center font-medium ${width}`}
          >
            {active === id && (
              <span className="text-black text-sm">Copied!</span>
            )}
          </div>
        ))}
      </div>
      {/* // ... green buttons wale div ke baad, </section> se pehle: */}
      <div className="mt-12 mb-12">
        <AdSlot slot="8362804117" />
      </div>
    </section>
  );
}
