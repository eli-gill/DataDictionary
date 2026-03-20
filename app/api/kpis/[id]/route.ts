import { NextRequest, NextResponse } from "next/server";
import { getKPI, updateKPI, deleteKPI } from "@/lib/data";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const kpi = getKPI(id);
  if (!kpi) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(kpi);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const kpi = updateKPI(id, body);
  if (!kpi) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(kpi);
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ok = deleteKPI(id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
