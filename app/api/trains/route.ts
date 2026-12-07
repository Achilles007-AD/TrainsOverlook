import { NextRequest, NextResponse } from "next/server";
import { findTrainRecords } from "@/lib/sheets";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

let cachedAt = 0;
let cachedQuery = "";
let cachedData: Awaited<ReturnType<typeof findTrainRecords>> = [];
const CACHE_MS = 5000;

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("q") ?? "").trim();
  if (!query) {
    return NextResponse.json({ records: [], message: "Enter a train number or train name." });
  }

  try {
    const now = Date.now();
    if (query.toLowerCase() === cachedQuery && now - cachedAt < CACHE_MS) {
      return NextResponse.json({ records: cachedData, cached: true });
    }

    const records = await findTrainRecords(query);
    cachedQuery = query.toLowerCase();
    cachedAt = now;
    cachedData = records;

    return NextResponse.json({
      records,
      fetchedAt: new Date().toISOString(),
      cached: false,
    }, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to read Google Sheets.";
    console.error("Train lookup failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
