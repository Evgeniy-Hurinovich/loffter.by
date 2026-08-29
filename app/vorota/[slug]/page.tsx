import CatalogDetail from "@/components/direction/CatalogDetail";
import { getCatalogByParent } from "@/lib/data";

export function generateStaticParams() {
  return getCatalogByParent("vorota").map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: PageProps<"/vorota/[slug]">) {
  const { slug } = await params;
  return <CatalogDetail parent="vorota" slug={slug} />;
}
