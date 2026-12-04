import { NextResponse } from "next/server";
import { ADS_TXT_RECORD } from "@/lib/ad-config";

// Served from the publisher id that AdSense actually issued. Do not hand-edit:
// a wrong record blocks verification even when the site itself is approved.
export const dynamic = "force-static";

export function GET() {
  return new NextResponse(`${ADS_TXT_RECORD}\n`, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
