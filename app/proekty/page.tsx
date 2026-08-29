import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBar from "@/components/ui/CtaBar";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Проекты",
  description: "Кухни, стеллажи, обувницы, ворота и металлоконструкции LOFFTER.BY. Живые объекты мастерской.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Проекты" }]} />
        <p className="depth-chip mt-6">Уровень 02 · Портфолио</p>
        <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-6xl">Проекты</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Каждый объект — вход на третий уровень: история, материалы, галерея со всплывающими кадрами.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((item, index) => (
            <Reveal key={item.slug} delay={index * 70}>
              <Link
                href={`/proekty/${item.slug}`}
                className="card-hover group grid overflow-hidden border border-ivory/10 sm:grid-cols-2"
              >
                <div className="img-zoom relative min-h-[220px]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="40vw" />
                </div>
                <div className="flex flex-col justify-center bg-bg-elev p-6">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">
                    {item.category} · {item.location}
                  </p>
                  <h2 className="font-display mt-2 text-2xl group-hover:text-wood">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted">{item.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBar />
    </div>
  );
}
