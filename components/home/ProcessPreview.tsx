import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/lib/data";

export default function ProcessPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <p className="depth-chip">Путь заготовки</p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl tracking-tight sm:text-5xl">Как работаем</h2>
          <Link href="/process" className="link-metal w-fit text-sm text-ivory/70 hover:text-ivory">
            Полный процесс
          </Link>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-5">
        {processSteps.map((step, index) => (
          <Reveal key={step.n} delay={index * 70}>
            <article className="card-hover h-full border border-ivory/10 bg-graphite p-5">
              <p className="font-display text-3xl text-wood">{step.n}</p>
              <h3 className="mt-4 text-lg text-ivory">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
