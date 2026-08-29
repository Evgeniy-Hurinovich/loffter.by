import type { Metadata } from "next";
import DirectionPage from "@/components/direction/DirectionPage";

export const metadata: Metadata = {
  title: "Сварка металлоконструкций",
  description:
    "Лестницы, навесы, каркасы и нестандарт. Сварка любой сложности. LOFFTER.BY, Беларусь.",
};

export default function Page() {
  return <DirectionPage slug="konstrukcii" />;
}
