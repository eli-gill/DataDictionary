import { NextRequest, NextResponse } from "next/server";
import { getKPIs, createKPI } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getKPIs());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const kpi = createKPI(body);
  return NextResponse.json(kpi, { status: 201 });
}
