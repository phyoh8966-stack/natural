import { NextResponse } from "next/server";

const FIREBASE_ENDPOINT =
  "https://dithar-naynay-default-rtdb.asia-southeast1.firebasedatabase.app/dithar_nayyee_blessings.json";

export async function GET() {
  try {
    const res = await fetch(FIREBASE_ENDPOINT, { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data ?? {});
  } catch {
    return NextResponse.json({}, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(FIREBASE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}