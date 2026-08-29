"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import FrameLogo from "@/components/brand/FrameLogo";
import { useModal } from "@/components/providers/ModalProvider";
import { useLockBody } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

const nav = [
  { href: "/mebel", label: "Мебель" },
  { href: "/vorota", label: "Ворота" },
  { href: "/konstrukcii", label: "Конструкции" },
  { href: "/proekty", label: "Проекты" },
  { href: "/process", label: "Процесс" },
];

function depthFromPath(pathname: string) {
  if (pathname === "/") return { level: "01", label: "Главная" };
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 1) return { level: "02", label: "Направление" };
  return { level: "03", label: "Объект" };
}

export default function Header() {
  const pathname = usePathname();
  const { openCall, openContact } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const depth = depthFromPath(pathname);
  useLockBody(open);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? "bg-bg/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3 text-ivory">
            <FrameLogo className="size-7 transition group-hover:text-wood" />
            <span className="font-display text-[13px] tracking-[0.28em] sm:text-sm">
              LOFFTER.BY
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-active={pathname.startsWith(item.href)}
                className="link-metal text-[13px] tracking-wide text-ivory/80 transition hover:text-ivory"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <p className="depth-chip hidden xl:block">
              Уровень {depth.level} · {depth.label}
            </p>
            <a
              href={site.phoneHref}
              className="link-metal flex items-center gap-2 text-sm text-ivory/90 hover:text-wood"
            >
              <Phone size={14} />
              {site.phone}
            </a>
            <button
              type="button"
              onClick={openCall}
              className="btn-ghost rounded-full px-4 py-2 text-xs tracking-wide"
            >
              Запросить звонок
            </button>
            <button
              type="button"
              onClick={openContact}
              className="btn-wood rounded-full px-4 py-2 text-xs tracking-wide"
            >
              Связаться
            </button>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center border border-ivory/15 text-ivory transition hover:border-wood hover:text-wood lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {open ? (
        <div className="animate-fade fixed inset-0 z-40 bg-bg/95 px-6 pt-24 lg:hidden">
          <p className="depth-chip">Уровень {depth.level} · {depth.label}</p>
          <nav className="mt-8 flex flex-col gap-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-display text-3xl tracking-tight text-ivory transition hover:text-wood"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/kontakty"
              className="font-display text-3xl tracking-tight text-ivory transition hover:text-wood"
            >
              Контакты
            </Link>
          </nav>
          <div className="mt-10 flex flex-col gap-3">
            <a href={site.phoneHref} className="text-ivory/80">
              {site.phone}
            </a>
            <button type="button" onClick={openCall} className="btn-ghost rounded-full px-5 py-3">
              Запросить звонок
            </button>
            <button type="button" onClick={openContact} className="btn-wood rounded-full px-5 py-3">
              Связаться с нами
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
