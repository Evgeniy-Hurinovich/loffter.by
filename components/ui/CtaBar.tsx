"use client";

import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { useModal } from "@/components/providers/ModalProvider";

export default function CtaBar() {
  const { openContact } = useModal();

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="wood-fill mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-full px-6 py-5 text-center shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:flex-row sm:px-10 sm:text-left">
        <div>
          <p className="font-display text-sm tracking-[0.2em]">ДЛЯ ЗАКАЗА ЗВОНИ</p>
          <a
            href={site.phoneHref}
            className="mt-1 flex items-center justify-center gap-2 text-2xl font-semibold tracking-tight sm:justify-start"
          >
            <Phone size={20} />
            {site.phone}
          </a>
        </div>
        <div className="hidden h-10 w-px bg-black/20 sm:block" />
        <button
          type="button"
          onClick={openContact}
          className="rounded-full bg-[#1a120c] px-7 py-3 text-sm tracking-wide text-[#f4f1ea] transition hover:bg-black"
        >
          или пиши нам
        </button>
      </div>
    </section>
  );
}
