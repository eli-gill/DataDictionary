import { NextRequest, NextResponse } from "next/server";
import { getDictionaryTerms, createDictionaryTerm } from "@/lib/data";

export async function GET() {
  return NextResponse.json(getDictionaryTerms());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const term = createDictionaryTerm(body);
  return NextResponse.json(term, { status: 201 });
}
