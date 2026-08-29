import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Запросить звонок или связаться с LOFFTER.BY. Телефон +375 44 573 01 29, Instagram Direct.",
};

export default function ContactsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
