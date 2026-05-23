import { NextResponse } from "next/server";
import { trends } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    data: trends,
    cached: true,
    generatedBy: "preprocessed-intelligence-pipeline"
  });
}
