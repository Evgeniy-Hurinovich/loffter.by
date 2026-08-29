"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";

const filters = [
  { id: "all", label: "Все" },
  { id: "mebel", label: "Мебель" },
  { id: "vorota", label: "Ворота" },
  { id: "konstrukcii", label: "Конструкции" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("all");
  const list = useMemo(
    () =>
      filter === "all" ? projects : projects.filter((item) => item.parent === filter),
    [filter],
  );

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <p className="depth-chip">Уровень 03 · Объекты</p>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display max-w-xl text-3xl tracking-tight sm:text-5xl">
            Живые объекты
          </h2>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`rounded-full border px-4 py-2 text-xs tracking-[0.16em] uppercase transition ${
                  filter === item.id
                    ? "border-wood bg-wood/15 text-wood"
                    : "border-ivory/15 text-muted hover:border-wood hover:text-ivory"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {list.map((item, index) => (
          <Reveal key={item.slug} delay={index * 60}>
            <Link
              href={`/proekty/${item.slug}`}
              className="card-hover group block border border-ivory/10 bg-bg-elev"
            >
              <div className="img-zoom relative aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 50vw, 100vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl transition group-hover:text-wood">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-wood">
                  Открыть объект →
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
