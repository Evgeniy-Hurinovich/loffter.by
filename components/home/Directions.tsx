import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { directions } from "@/lib/data";

export default function Directions() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <p className="depth-chip">Уровень 02 · Направления</p>
        <h2 className="font-display mt-3 text-3xl tracking-tight sm:text-5xl">
          Три опоры мастерской
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {directions.map((item, index) => (
          <Reveal key={item.slug} delay={index * 90}>
            <Link
              href={item.href}
              className="card-hover group relative block min-h-[420px] overflow-hidden border border-ivory/10"
            >
              <div className="img-zoom absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10 transition group-hover:from-black/95" />
              <div className="relative flex h-full min-h-[420px] flex-col justify-end p-7">
                <p className="depth-chip">{item.kicker}</p>
                <h3 className="font-display mt-3 text-3xl transition group-hover:text-wood">
                  {item.title}
                </h3>
                <p className="mt-3 max-h-0 overflow-hidden text-sm leading-6 text-ivory/75 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100">
                  {item.description}
                </p>
                <span className="mt-5 text-xs uppercase tracking-[0.2em] text-wood">
                  Войти в раздел →
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
