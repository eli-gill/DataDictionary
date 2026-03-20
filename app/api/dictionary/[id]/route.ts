import { NextRequest, NextResponse } from "next/server";
import { getDictionaryTerm, updateDictionaryTerm, deleteDictionaryTerm } from "@/lib/data";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const term = getDictionaryTerm(id);
  if (!term) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(term);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const term = updateDictionaryTerm(id, body);
  if (!term) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(term);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ok = deleteDictionaryTerm(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
