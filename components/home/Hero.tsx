"use client";

import Image from "next/image";
import { ArrowDownRight, Phone } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";
import { images } from "@/lib/data";
import { site } from "@/lib/site";

export default function Hero() {
  const { openContact, openCall } = useModal();

  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <Image
        src={images.kitchen}
        alt="Кухня и обеденный стол LOFFTER.BY в стиле лофт"
        fill
        priority
        className="object-cover object-[center_70%] scale-105"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-black/30" />
      <div className="grain absolute inset-0" />

      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20">
        <p className="animate-rise depth-chip" style={{ animationDelay: "0.1s" }}>
          Уровень 01 · Мастерская
        </p>
        <h1
          className="animate-rise font-display mt-5 max-w-4xl text-4xl leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.2s" }}
        >
          Мебель, которая держит характер пространства.
        </h1>
        <p
          className="animate-rise mt-6 max-w-xl text-base leading-7 text-ivory/75 sm:text-lg"
          style={{ animationDelay: "0.32s" }}
        >
          LOFFTER.BY — собственное производство. Металл, дерево, индивидуальные
          размеры. От обувницы до лофт-апартаментов. Ворота и сварка — в том же
          языке.
        </p>
        <div
          className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: "0.44s" }}
        >
          <button
            type="button"
            onClick={openContact}
            className="btn-wood rounded-full px-7 py-3.5 text-sm tracking-wide"
          >
            Обсудить проект
          </button>
          <a href="#projects" className="btn-ghost rounded-full px-7 py-3.5 text-sm">
            Смотреть работы
          </a>
          <button
            type="button"
            onClick={openCall}
            className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm"
          >
            <Phone size={16} />
            Запросить звонок
          </button>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.22em] text-muted">
          <span>Мебель</span>
          <span className="text-wood">·</span>
          <span>Ворота</span>
          <span className="text-wood">·</span>
          <span>Сварка</span>
          <span className="text-wood">·</span>
          <span>Беларусь</span>
          <a href={site.phoneHref} className="ml-auto hidden text-ivory hover:text-wood sm:inline">
            {site.phone}
          </a>
        </div>
        <a
          href="#manifest"
          className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/50 transition hover:text-wood"
        >
          Глубже <ArrowDownRight size={14} />
        </a>
      </div>
    </section>
  );
}
