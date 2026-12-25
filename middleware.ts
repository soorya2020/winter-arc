import { NextResponse, type NextRequest } from "next/server";
import { SHUT_DOWN } from "@/lib/shutdown";

// While Winter Arc is shut down, every public page shows a short "closed" notice.
// The admin panel and its data export stay open so the organizer can download the data.
const CLOSED = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Winter Arc is closed</title><meta name="robots" content="noindex"></head>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0f1115;color:#f3f4f6;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;padding:24px">
<main><h1 style="font-size:2rem;margin:0 0 12px">Winter Arc is closed</h1><p style="opacity:.75;margin:0">Thanks for taking part. The site is offline for now.</p></main></body></html>`;

export function middleware(req: NextRequest) {
  if (!SHUT_DOWN) return NextResponse.next();
  const path = req.nextUrl.pathname;
  if (path.startsWith("/admin") || path.startsWith("/api/admin")) return NextResponse.next();
  if (path.startsWith("/api/")) return NextResponse.json({ error: "Winter Arc is closed" }, { status: 503 });
  return new NextResponse(CLOSED, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export const config = { matcher: ["/((?!_next/|favicon|icon|apple-icon).*)"] };
