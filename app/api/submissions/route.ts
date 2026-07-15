import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function POST(request: Request) {
  const body = await request.json();
  const required = ["businessName", "category", "contactName", "phone", "locality", "address", "price", "description"];
  if (!required.every((field) => typeof body[field] === "string" && body[field].trim())) return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.from("business_submissions").insert({ business_name: body.businessName, category: body.category, contact_name: body.contactName, phone: body.phone, whatsapp: body.whatsapp || body.phone, locality: body.locality, address: body.address, price_from: Number(body.price), description: body.description, status: "pending" });
    if (error) return NextResponse.json({ error: "Could not save your submission." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, mode: supabase ? "supabase" : "demo" }, { status: 201 });
}
