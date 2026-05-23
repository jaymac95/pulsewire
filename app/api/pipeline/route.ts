import { NextResponse } from "next/server";
import { ingestionPipeline } from "@/lib/pipeline";

export async function GET() {
  return NextResponse.json({
    strategy: "offline-preprocess-cache-serve",
    liveSentimentPerRequest: false,
    stages: ingestionPipeline
  });
}
