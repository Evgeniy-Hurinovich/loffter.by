import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBar from "@/components/ui/CtaBar";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "Процесс работы",
  description: "Заявка, замер, эскиз, производство и доставка. Как LOFFTER.BY делает мебель и металлоконструкции.",
};

export default function ProcessPage() {
  return (
    <div className="pt-24">
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Процесс" }]} />
        <p className="depth-chip mt-6">Уровень 02 · Производство</p>
        <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-6xl">
          От искры — до посадки на объект
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Пять шагов. Без канцелярита: заявка, замер, эскиз, цех, доставка.
        </p>
        <ol className="mt-14 space-y-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.n} delay={index * 80}>
              <li className="card-hover grid gap-4 border border-ivory/10 bg-bg-elev p-6 md:grid-cols-[120px_1fr] md:items-center">
                <p className="font-display text-5xl text-wood">{step.n}</p>
                <div>
                  <h2 className="font-display text-2xl">{step.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
      <CtaBar />
    </div>
  );
}
