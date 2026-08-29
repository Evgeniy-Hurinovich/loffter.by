import { NextResponse } from "next/server";

type Payload = {
  name?: string;
  phone?: string;
  type?: string;
  city?: string;
  comment?: string;
  variant?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as Payload;
  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Укажите имя" }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 9) {
    return NextResponse.json(
      { ok: false, error: "Укажите телефон" },
      { status: 400 },
    );
  }

  console.info("[loffter lead]", {
    variant: body.variant,
    name,
    phone,
    type: body.type,
    city: body.city,
    comment: body.comment,
  });

  return NextResponse.json({ ok: true });
}
