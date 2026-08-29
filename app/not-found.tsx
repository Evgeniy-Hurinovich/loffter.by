import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="depth-chip">404</p>
      <h1 className="font-display mt-4 text-4xl">Страница не сварена</h1>
      <p className="mt-3 max-w-md text-muted">
        Такого маршрута нет. Вернитесь на главную или откройте одно из направлений.
      </p>
      <Link href="/" className="btn-wood mt-8 rounded-full px-6 py-3 text-sm">
        На главную
      </Link>
    </div>
  );
}
