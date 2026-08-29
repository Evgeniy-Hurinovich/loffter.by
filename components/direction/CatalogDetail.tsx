import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBar from "@/components/ui/CtaBar";
import {
  directions,
  getCatalogItem,
  getProjectsByParent,
  type DirectionSlug,
} from "@/lib/data";

export default function CatalogDetail({
  parent,
  slug,
}: {
  parent: DirectionSlug;
  slug: string;
}) {
  const item = getCatalogItem(parent, slug);
  const direction = directions.find((entry) => entry.slug === parent);
  if (!item || !direction) notFound();
  const related = getProjectsByParent(parent);

  return (
    <div className="pt-24">
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="img-zoom relative min-h-[360px] overflow-hidden border border-ivory/10">
          <Image src={item.image} alt={item.title} fill className="object-cover" sizes="50vw" priority />
        </div>
        <div className="flex flex-col justify-center">
          <Breadcrumbs
            items={[
              { href: "/", label: "Главная" },
              { href: `/${parent}`, label: direction.title },
              { label: item.title },
            ]}
          />
          <p className="depth-chip mt-6">Уровень 03 · Изделие</p>
          <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-5xl">{item.title}</h1>
          <p className="mt-5 text-lg leading-8 text-ivory/80">{item.lead}</p>
          <p className="mt-4 text-sm leading-7 text-muted">{item.body}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {item.materials.map((material) => (
              <li
                key={material}
                className="rounded-full border border-ivory/15 px-3 py-1 text-xs tracking-[0.12em] text-muted"
              >
                {material}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl">Связанные объекты</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {related.map((project) => (
            <Link
              key={project.slug}
              href={`/proekty/${project.slug}`}
              className="card-hover border border-ivory/10 p-5 hover:border-wood/50"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{project.category}</p>
              <p className="font-display mt-2 text-xl">{project.title}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBar />
    </div>
  );
}
