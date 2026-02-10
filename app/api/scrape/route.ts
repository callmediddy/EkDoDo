import { NextResponse } from "next/server";
import { parseTargetsFromEnv, scrapeTarget } from "@/lib/scrape";

export const runtime = "nodejs";

export async function GET() {
  const limit = Number(process.env.SCRAPE_LIMIT || 100);
  const targets = parseTargetsFromEnv();

  if (!targets.length) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "No scrape targets configured. Set SCRAPE_TARGETS_JSON in your env."
      },
      { status: 501 }
    );
  }

  try {
    const results = await Promise.all(
      targets.map((target) => scrapeTarget(target, limit))
    );
    const flattened = results.flat().slice(0, limit);

    return NextResponse.json({ ok: true, count: flattened.length, data: flattened });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Scrape failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
