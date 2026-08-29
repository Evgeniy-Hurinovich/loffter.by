"use client";

import { Phone, Send } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import LeadForm from "@/components/forms/LeadForm";
import { useModal } from "@/components/providers/ModalProvider";
import { site } from "@/lib/site";

export default function ContactsPage() {
  const { openCall } = useModal();

  return (
    <div className="pt-24">
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <Breadcrumbs items={[{ href: "/", label: "Главная" }, { label: "Контакты" }]} />
          <p className="depth-chip mt-6">Уровень 02 · Связь</p>
          <h1 className="font-display mt-3 text-4xl tracking-tight sm:text-6xl">
            Связаться с нами
          </h1>
          <p className="font-script mt-6 text-3xl text-wood">Всем привет!</p>
          <p className="mt-4 max-w-md text-muted leading-7">
            Расскажите задачу — соберём каркас решения. Беларусь, доставка по всей стране.
          </p>
          <div className="mt-10 space-y-4">
            <a
              href={site.phoneHref}
              className="card-hover flex items-center gap-4 border border-ivory/10 p-5 hover:border-wood/50"
            >
              <span className="grid size-12 place-items-center rounded-full border border-ivory/15">
                <Phone size={18} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted">Телефон</span>
                <span className="text-lg">{site.phone}</span>
              </span>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="card-hover flex items-center gap-4 border border-ivory/10 p-5 hover:border-wood/50"
            >
              <span className="grid size-12 place-items-center rounded-full border border-ivory/15">
                <Send size={18} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-[0.16em] text-muted">Direct</span>
                <span className="text-lg">{site.instagramHandle}</span>
              </span>
            </a>
            <button
              type="button"
              onClick={openCall}
              className="btn-ghost w-full rounded-full px-6 py-3"
            >
              Открыть форму «Запросить звонок»
            </button>
          </div>
        </div>
        <div className="border border-ivory/10 bg-bg-elev p-6 sm:p-8">
          <h2 className="font-display text-2xl">Оставить заявку</h2>
          <div className="mt-6">
            <LeadForm variant="contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
