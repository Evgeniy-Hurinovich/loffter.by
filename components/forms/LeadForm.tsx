"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Variant = "call" | "contact";

const types = [
  { value: "mebel", label: "Мебель Loft" },
  { value: "vorota", label: "Ворота и заборы" },
  { value: "konstrukcii", label: "Металлоконструкции" },
  { value: "other", label: "Другое" },
];

export default function LeadForm({ variant }: { variant: Variant }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, variant }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Не удалось отправить заявку");
      }
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Ошибка отправки");
    }
  }

  if (status === "ok") {
    return (
      <div className="text-center">
        <p className="font-script text-3xl text-wood">
          Спасибо, что заглянули к нам!
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          Заявка принята. Перезвоним по номеру, который вы указали. Если срочно
          — звоните сами:{" "}
          <a className="text-ivory underline-offset-4 hover:underline" href={site.phoneHref}>
            {site.phone}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <p className="text-sm leading-6 text-muted">
        {variant === "call"
          ? "Оставьте имя и телефон — перезвоним и уточним задачу."
          : "Расскажите задачу: что нужно, город, размеры или фото. Соберём решение."}
      </p>

      <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
        Имя
        <input className="field" name="name" required placeholder="Как к вам обращаться" />
      </label>

      <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
        Телефон
        <input
          className="field"
          name="phone"
          required
          inputMode="tel"
          placeholder="+375 __ ___ __ __"
        />
      </label>

      {variant === "contact" ? (
        <>
          <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
            Тип задачи
            <select className="field" name="type" defaultValue="mebel">
              {types.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
            Город
            <input className="field" name="city" placeholder="Минск и вся Беларусь" />
          </label>
          <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
            Комментарий
            <textarea
              className="field min-h-28 resize-y"
              name="comment"
              placeholder="Размеры, референс, срок"
            />
          </label>
        </>
      ) : (
        <label className="block space-y-2 text-xs uppercase tracking-[0.16em] text-muted">
          Когда удобно
          <input className="field" name="comment" placeholder="Сегодня после 18:00" />
        </label>
      )}

      {status === "error" ? (
        <p className="text-sm text-[var(--danger)]">{error}</p>
      ) : null}

      <button
        className="btn-wood font-display w-full rounded-full px-6 py-3.5 text-sm tracking-wide disabled:opacity-60"
        disabled={status === "loading"}
        type="submit"
      >
        {status === "loading"
          ? "Отправляем…"
          : variant === "call"
            ? "Запросить звонок"
            : "Отправить заявку"}
      </button>
    </form>
  );
}
