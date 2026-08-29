import CatalogDetail from "@/components/direction/CatalogDetail";
import { getCatalogByParent } from "@/lib/data";

export function generateStaticParams() {
  return getCatalogByParent("konstrukcii").map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: PageProps<"/konstrukcii/[slug]">) {
  const { slug } = await params;
  return <CatalogDetail parent="konstrukcii" slug={slug} />;
}
