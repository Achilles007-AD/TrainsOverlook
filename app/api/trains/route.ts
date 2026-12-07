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
  const suggestionsOnly = request.nextUrl.searchParams.get("mode") === "suggestions";
  if (!query) {
    return NextResponse.json(suggestionsOnly
      ? { suggestions: [], message: "Enter a train number or train name." }
      : { records: [], message: "Enter a train number or train name." });
  }

  try {
    const now = Date.now();
    if (!suggestionsOnly && query.toLowerCase() === cachedQuery && now - cachedAt < CACHE_MS) {
      return NextResponse.json({ records: cachedData, cached: true });
    }

    let cached = false;
    let records: Awaited<ReturnType<typeof findTrainRecords>>;
    if (query.toLowerCase() === cachedQuery && now - cachedAt < CACHE_MS) {
      records = cachedData;
      cached = true;
    } else {
      records = await findTrainRecords(query);
      cachedQuery = query.toLowerCase();
      cachedAt = now;
      cachedData = records;
    }

    if (suggestionsOnly) {
      const normalizedQuery = query.toLocaleLowerCase();
      const names = new Map<string, string>();
      for (const record of records) {
        const name = record.trainName.trim();
        const normalizedName = name.toLocaleLowerCase();
        if (name && normalizedName.includes(normalizedQuery) && !names.has(normalizedName)) {
          names.set(normalizedName, name);
        }
      }

      const suggestions = [...names.values()]
        .sort((left, right) => {
          const leftStartsWith = left.toLocaleLowerCase().startsWith(normalizedQuery);
          const rightStartsWith = right.toLocaleLowerCase().startsWith(normalizedQuery);
          return Number(rightStartsWith) - Number(leftStartsWith) || left.localeCompare(right);
        })
        .slice(0, 8);

      return NextResponse.json({ suggestions, cached });
    }

    return NextResponse.json({
      records,
      fetchedAt: new Date().toISOString(),
      cached,
    }, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to read Google Sheets.";
    console.error("Train lookup failed:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
