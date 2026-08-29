import CatalogDetail from "@/components/direction/CatalogDetail";
import { getCatalogByParent, getCatalogItem } from "@/lib/data";
import type { Metadata } from "next";

export function generateStaticParams() {
  return getCatalogByParent("mebel").map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/mebel/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogItem("mebel", slug);
  return { title: item?.title ?? "Мебель", description: item?.lead };
}

export default async function Page({ params }: PageProps<"/mebel/[slug]">) {
  const { slug } = await params;
  return <CatalogDetail parent="mebel" slug={slug} />;
}
