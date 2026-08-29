"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { useLockBody } from "@/components/ui/Reveal";

export default function Modal({
  open,
  title,
  kicker,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  kicker: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useLockBody(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("input, textarea, button")
        ?.focus();
    }, 40);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-scale-in grain relative max-h-[92dvh] w-full overflow-y-auto border border-ivory/10 bg-bg-elev sm:max-w-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-ivory/10 px-6 py-5 sm:px-8">
          <div>
            <p className="depth-chip">{kicker}</p>
            <h2
              id={titleId}
              className="font-display mt-2 text-2xl tracking-tight text-ivory"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory transition hover:border-wood hover:text-wood"
            aria-label="Закрыть"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>
      </div>
    </div>
  );
}
