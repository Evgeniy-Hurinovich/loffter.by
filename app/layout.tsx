import type { Metadata } from "next";
import { Manrope, Marck_Script, Unbounded } from "next/font/google";
import FloatingActions from "@/components/layout/FloatingActions";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ModalHost from "@/components/layout/ModalHost";
import Preloader from "@/components/layout/Preloader";
import { ModalProvider } from "@/components/providers/ModalProvider";
import { site } from "@/lib/site";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-unbounded",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

const marck = Marck_Script({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-marck",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "LOFFTER.BY — мебель лофт на заказ | ворота, заборы, сварка. Беларусь",
    template: "%s · LOFFTER.BY",
  },
  description: site.description,
  openGraph: {
    title: "LOFFTER.BY — мебель лофт на заказ",
    description: site.description,
    locale: "ru_BY",
    type: "website",
    url: site.url,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${manrope.variable} ${marck.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-ivory">
        <ModalProvider>
          <Preloader />
          <Header />
          <main className="flex-1 pb-24 lg:pb-0">{children}</main>
          <Footer />
          <FloatingActions />
          <ModalHost />
        </ModalProvider>
      </body>
    </html>
  );
}
