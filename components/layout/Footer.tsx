import Link from "next/link";
import FrameLogo from "@/components/brand/FrameLogo";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-bg">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-ivory">
            <FrameLogo />
            <span className="font-display tracking-[0.28em]">LOFFTER.BY</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Мебель на заказ. Металл и дерево. Ворота, заборы и сварка
            металлоконструкций. Собственное производство, Беларусь.
          </p>
          <p className="font-script mt-6 text-2xl text-wood">
            Спасибо, что заглянули к нам!
          </p>
        </div>
        <div className="text-sm">
          <p className="depth-chip">Навигация</p>
          <ul className="mt-4 space-y-2 text-ivory/80">
            <li>
              <Link className="hover:text-wood" href="/mebel">
                Мебель Loft
              </Link>
            </li>
            <li>
              <Link className="hover:text-wood" href="/vorota">
                Ворота и заборы
              </Link>
            </li>
            <li>
              <Link className="hover:text-wood" href="/konstrukcii">
                Металлоконструкции
              </Link>
            </li>
            <li>
              <Link className="hover:text-wood" href="/proekty">
                Проекты
              </Link>
            </li>
            <li>
              <Link className="hover:text-wood" href="/process">
                Процесс
              </Link>
            </li>
            <li>
              <Link className="hover:text-wood" href="/kontakty">
                Контакты
              </Link>
            </li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="depth-chip">Связь</p>
          <a
            className="mt-4 block text-ivory transition hover:text-wood"
            href={site.phoneHref}
          >
            {site.phone}
          </a>
          <a
            className="mt-2 block text-ivory/80 transition hover:text-wood"
            href={site.instagram}
            target="_blank"
            rel="noreferrer"
          >
            {site.instagramHandle}
          </a>
          <p className="mt-6 text-muted">Доставка по всей Беларуси</p>
        </div>
      </div>
      <div className="metal-line" />
      <p className="px-4 py-5 text-center text-xs tracking-[0.16em] text-muted">
        LOFFTER.BY · индивидуальное изготовление · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
