import { NextResponse } from "next/server";
import { getUpcomingEventCount } from "@/lib/data";

export async function GET() {
  const count = getUpcomingEventCount();
  return NextResponse.json({ count });
}
