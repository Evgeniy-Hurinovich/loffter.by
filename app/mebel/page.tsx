import type { Metadata } from "next";
import DirectionPage from "@/components/direction/DirectionPage";

export const metadata: Metadata = {
  title: "Мебель Loft на заказ",
  description:
    "Столы, кухни, стеллажи, обувницы и комплекты для лофт-апартаментов. Металл и дерево, индивидуальные размеры. LOFFTER.BY, Беларусь.",
};

export default function Page() {
  return <DirectionPage slug="mebel" />;
}
