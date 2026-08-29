import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBar from "@/components/ui/CtaBar";
import Reveal from "@/components/ui/Reveal";
import {
  directions,
  getCatalogByParent,
  getProjectsByParent,
  type DirectionSlug,
} from "@/lib/data";
import { notFound } from "next/navigation";

export default function DirectionPage({ slug }: { slug: DirectionSlug }) {
  const direction = directions.find((item) => item.slug === slug);
  if (!direction) notFound();
  const items = getCatalogByParent(slug);
  const cases = getProjectsByParent(slug);

  return (
    <div className="pt-24">
      <section className="relative min-h-[52vh] overflow-hidden">
        <Image
          src={direction.image}
          alt={direction.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-black/55 to-black/30" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-4 pb-12 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ href: "/", label: "Главная" }, { label: direction.title }]}
          />
          <p className="depth-chip mt-6">Уровень 02 · {direction.kicker}</p>
          <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-6xl">
            {direction.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ivory/75">
            {direction.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl">Линейка</h2>
          <p className="mt-2 text-sm text-muted">
            Нажмите карточку — третий уровень: конкретное изделие, материалы, связанные объекты.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={item.slug} delay={index * 70}>
              <Link
                href={`/${slug}/${item.slug}`}
                className="card-hover group block overflow-hidden border border-ivory/10 bg-bg-elev"
              >
                <div className="img-zoom relative aspect-[16/10]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="40vw" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl transition group-hover:text-wood">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.lead}</p>
                  <p className="mt-4 text-xs uppercase tracking-[0.18em] text-wood">
                    Уровень 03 →
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {cases.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl">Объекты направления</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {cases.map((item) => (
              <Link
                key={item.slug}
                href={`/proekty/${item.slug}`}
                className="card-hover group overflow-hidden border border-ivory/10"
              >
                <div className="img-zoom relative aspect-[4/3]">
                  <Image src={item.image} alt={item.title} fill className="object-cover" sizes="30vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.category}</p>
                  <h3 className="font-display mt-2 text-xl group-hover:text-wood">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <CtaBar />
    </div>
  );
}
