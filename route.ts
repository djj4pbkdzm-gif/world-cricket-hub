import { NextResponse } from "next/server";
import { getLiveMatches } from "@/lib/cricket";

export const revalidate = 30;

export async function GET() {
  try {
    const matches = await getLiveMatches();
    return NextResponse.json({
      configured: Boolean(process.env.SPORTMONKS_API_TOKEN),
      matches
    });
  } catch {
    return NextResponse.json(
      { configured: true, matches: [], error: "Cricket data is temporarily unavailable." },
      { status: 502 }
    );
  }
}