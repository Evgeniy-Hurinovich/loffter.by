import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CtaBar from "@/components/ui/CtaBar";
import Lightbox from "@/components/ui/Lightbox";
import { getDirection, getProject, projects } from "@/lib/data";

export function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/proekty/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const direction = getDirection(project.parent);
  const more = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <div className="pt-24">
      <section className="relative min-h-[60vh] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-black/50 to-black/25" />
        <div className="relative mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-end px-4 pb-12 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { href: "/", label: "Главная" },
              { href: "/proekty", label: "Проекты" },
              { label: project.title },
            ]}
          />
          <p className="depth-chip mt-6">
            Уровень 03 · {project.category} · {project.year}
          </p>
          <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-ivory/75">{project.summary}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="space-y-5">
          {project.story.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-ivory/80">
              {paragraph}
            </p>
          ))}
        </div>
        <aside className="h-fit border border-ivory/10 bg-bg-elev p-6">
          <p className="depth-chip">Шильдик объекта</p>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-ivory/10 pb-3">
              <dt className="text-muted">Направление</dt>
              <dd>
                <Link className="hover:text-wood" href={`/${project.parent}`}>
                  {direction?.title}
                </Link>
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ivory/10 pb-3">
              <dt className="text-muted">Локация</dt>
              <dd>{project.location}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-ivory/10 pb-3">
              <dt className="text-muted">Год</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt className="text-muted">Материалы</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.materials.map((material) => (
                  <span key={material} className="border border-ivory/15 px-2 py-1 text-xs">
                    {material}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="font-display mb-6 text-2xl">Галерея · четвёртый слой</h2>
        <Lightbox images={project.gallery} alt={project.title} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl">Ещё объекты</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {more.map((item) => (
            <Link
              key={item.slug}
              href={`/proekty/${item.slug}`}
              className="card-hover border border-ivory/10 p-5 hover:border-wood/40"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{item.category}</p>
              <p className="font-display mt-2 text-xl">{item.title}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBar />
    </div>
  );
}
