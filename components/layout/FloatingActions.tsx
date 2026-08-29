"use client";

import { MessageSquare, Phone } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";
import { site } from "@/lib/site";

export default function FloatingActions() {
  const { openCall, openContact } = useModal();

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 flex gap-2 lg:hidden">
      <a
        href={site.phoneHref}
        className="grid size-12 shrink-0 place-items-center rounded-full bg-wood text-[#1a120c] shadow-lg transition hover:scale-105 hover:brightness-110"
        aria-label="Позвонить"
      >
        <Phone size={18} />
      </a>
      <button
        type="button"
        onClick={openCall}
        className="flex-1 rounded-full border border-ivory/15 bg-bg/90 px-3 py-3 text-xs tracking-wide text-ivory backdrop-blur-md transition hover:border-wood"
      >
        Запросить звонок
      </button>
      <button
        type="button"
        onClick={openContact}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-wood px-3 py-3 text-xs tracking-wide text-[#1a120c] shadow-[0_10px_30px_rgba(196,165,116,0.28)] transition hover:brightness-110"
      >
        <MessageSquare size={14} />
        Связаться
      </button>
    </div>
  );
}
