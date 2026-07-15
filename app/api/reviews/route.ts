import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  if (!body.listingId || !body.text?.trim() || !body.rating) return NextResponse.json({ error: "A rating and review are required." }, { status: 400 });
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("reviews").insert({ listing_id: Number(body.listingId), display_name: body.name || "A local user", rating: Number(body.rating), body: body.text, status: "pending" });
    if (error) return NextResponse.json({ error: "Could not save your review." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, mode: supabase ? "supabase" : "demo" }, { status: 201 });
}
