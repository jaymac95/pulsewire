import { NextResponse } from "next/server";
import { activeRssSources, newsSources } from "@/lib/sources";

export async function GET() {
  return NextResponse.json({
    totalSources: newsSources.length,
    activeRssSources: activeRssSources.length,
    sources: newsSources
  });
}
