"use client";

import { useEffect, useState } from "react";
import FrameLogo from "@/components/brand/FrameLogo";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("loffter-preloader");
    if (seen) {
      setVisible(false);
      setGone(true);
      return;
    }
    const hide = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("loffter-preloader", "1");
    }, 1400);
    const remove = window.setTimeout(() => setGone(true), 1900);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-bg transition-opacity duration-500 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!visible}
    >
      <div className="flex flex-col items-center gap-5 text-ivory">
        <div className="relative">
          <span className="absolute inset-0 animate-[pulse-ring_1.2s_ease-out_infinite] rounded-sm border border-wood/50" />
          <FrameLogo className="size-12 text-wood" />
        </div>
        <p className="font-display text-sm tracking-[0.42em] text-ivory">LOFFTER.BY</p>
      </div>
    </div>
  );
}
