import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";

export async function GET() {
  try {
    await dbConnect();
    return NextResponse.json({
      ok: true,
      api: "pricepulse",
      db: "connected",
      time: new Date().toISOString()
    });
  } catch (e: unknown) {
    return NextResponse.json(
      { ok: false, error: (e as Error)?.message || "DB connection failed" },
      { status: 500 }
    );
  }
}
