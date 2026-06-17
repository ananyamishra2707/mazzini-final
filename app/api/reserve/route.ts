import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json() as Record<string, string>;
    const { name, phone } = body;
    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json({ error: "Nome e telefono obbligatori" }, { status: 400 });
    }
    console.log("New reservation:", JSON.stringify(body));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Errore interno" }, { status: 500 });
  }
}
