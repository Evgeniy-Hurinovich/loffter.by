import Image from "next/image";
import CtaBar from "@/components/ui/CtaBar";
import Directions from "@/components/home/Directions";
import Hero from "@/components/home/Hero";
import Manifest from "@/components/home/Manifest";
import Matter from "@/components/home/Matter";
import Portfolio from "@/components/home/Portfolio";
import ProcessPreview from "@/components/home/ProcessPreview";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifest />
      <Directions />
      <Portfolio />
      <Matter />
      <ProcessPreview />
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid overflow-hidden border border-ivory/10 lg:grid-cols-2">
            <div className="relative min-h-[280px]">
              <Image
                src={images.welcome}
                alt="Приветственный пост LOFFTER.BY"
                fill
                className="object-cover object-left"
                sizes="50vw"
              />
            </div>
            <div className="flex flex-col justify-center bg-bg-elev p-8 sm:p-12">
              <p className="depth-chip">Instagram</p>
              <p className="font-script mt-3 text-4xl text-wood">Всем привет!</p>
              <p className="mt-4 text-sm leading-7 text-muted">
                Мастерская в кадре. Смотрите процесс и результат в ленте{" "}
                <a
                  className="text-ivory underline-offset-4 hover:underline"
                  href="https://www.instagram.com/loffter.by"
                  target="_blank"
                  rel="noreferrer"
                >
                  @loffter.by
                </a>
                . Качественный стиль. Качественные материалы. Внимание к деталям.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
      <CtaBar />
    </>
  );
}
