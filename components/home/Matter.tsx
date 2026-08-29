import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/data";

export default function Matter() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <p className="depth-chip">Материя</p>
        <h2 className="font-display mt-3 max-w-2xl text-3xl tracking-tight sm:text-5xl">
          Холод, который держит. Тепло, к которому возвращаешься.
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="group relative min-h-[360px] overflow-hidden border border-ivory/10">
            <Image src={images.metal} alt="Фактура стали" fill className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
            <div className="absolute bottom-0 p-8">
              <p className="depth-chip">Сталь</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-ivory/80">
                Профиль, лист, порошок, видимый шов. Каркас, который несёт нагрузку и рисунок.
              </p>
            </div>
          </article>
        </Reveal>
        <Reveal delay={100}>
          <article className="group relative min-h-[360px] overflow-hidden border border-ivory/10">
            <Image src={images.wood} alt="Фактура дерева" fill className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
            <div className="absolute bottom-0 p-8">
              <p className="depth-chip">Дерево</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-ivory/80">
                Дуб, орех, ясень. Масло, торец, живая текстура. Не пластик «под дерево».
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
