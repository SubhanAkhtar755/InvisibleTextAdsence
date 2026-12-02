"use client";
import { useEffect, useRef } from "react";

export default function AdSlot({ slot }) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return; // dev mode ka double-run rokta hai
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-6 text-center">
      <small className="block text-xs text-gray-500 mb-1">Advertisement</small>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: 100 }}
        data-ad-client="ca-pub-7312405592713142"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}