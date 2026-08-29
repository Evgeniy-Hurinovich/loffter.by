import Reveal from "@/components/ui/Reveal";
import { Armchair, ShieldCheck, Sparkles } from "lucide-react";

const points = [
  {
    icon: Sparkles,
    title: "Стиль лофт",
    text: "Всегда популярен и эстетичен. Геометрия стали и тепло массива.",
  },
  {
    icon: ShieldCheck,
    title: "Качество",
    text: "Качественный стиль. Качественные материалы. Внимание к деталям.",
  },
  {
    icon: Armchair,
    title: "Любая сложность",
    text: "От компактной обувницы до комплексной мебели для лофт-апартаментов.",
  },
];

export default function Manifest() {
  return (
    <section id="manifest" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <Reveal>
        <p className="font-script text-4xl text-wood sm:text-5xl">Всем привет!</p>
      </Reveal>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <h2 className="font-display max-w-2xl text-3xl tracking-tight sm:text-5xl">
            Мы — компания LOFFTER.BY. Изготавливаем мебель на заказ и проектируем
            решения, которые делают пространство уникальным.
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="max-w-md text-base leading-8 text-muted">
            Не продаём шаблоны. Варим каркас, подбираем дерево, собираем объект
            под ваши размеры. Мебель должна служить годами и отражать характер
            дома — будь то студия, офис или весь двор с воротами.
          </p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {points.map((item, index) => (
          <Reveal key={item.title} delay={index * 80}>
            <article className="card-hover group h-full border border-ivory/10 bg-bg-elev p-7">
              <span className="grid size-12 place-items-center rounded-full border border-ivory/15 text-ivory transition group-hover:border-wood group-hover:text-wood">
                <item.icon size={18} strokeWidth={1.5} />
              </span>
              <h3 className="font-display mt-6 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
