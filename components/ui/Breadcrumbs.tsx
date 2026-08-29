import Link from "next/link";

export type Crumb = { href?: string; label: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Навигация по уровням" className="flex flex-wrap items-center gap-2 text-xs tracking-[0.14em] text-muted uppercase">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`} className="flex items-center gap-2">
          {index > 0 ? <span className="text-ivory/25">/</span> : null}
          {item.href ? (
            <Link href={item.href} className="transition hover:text-wood">
              {item.label}
            </Link>
          ) : (
            <span className="text-ivory/80">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
