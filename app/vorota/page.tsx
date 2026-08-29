import type { Metadata } from "next";
import DirectionPage from "@/components/direction/DirectionPage";

export const metadata: Metadata = {
  title: "Ворота и заборы под ключ",
  description:
    "Распашные и откатные ворота, заборы и ограждения в стиле лофт. Изготовление и монтаж. LOFFTER.BY.",
};

export default function Page() {
  return <DirectionPage slug="vorota" />;
}
