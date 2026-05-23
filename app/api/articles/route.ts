import { NextResponse } from "next/server";
import { articles } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    data: articles,
    cached: true,
    generatedBy: "preprocessed-intelligence-pipeline"
  });
}
