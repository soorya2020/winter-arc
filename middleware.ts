import { NextResponse, type NextRequest } from "next/server";
import { SHUT_DOWN } from "@/lib/shutdown";

// While Winter Arc is shut down, every public page shows a farewell "thank you, good luck" page.
// The admin panel and its data export stay open so the organizer can download the data.
const CLOSED = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Winter Arc: thank you</title>
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;800&display=swap" rel="stylesheet">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f4f5f1,#0c0d0e);--ink:light-dark(#0c0d0e,#f4f5f1);--muted:light-dark(#5b5f58,#9a9d95);--accent:#ff4d00;--ridge:light-dark(#0c0d0e,#1a1b18);--ridge2:light-dark(#33352f,#2a2c27);--snow:light-dark(#ffffff,#e9ebe5);--sky:light-dark(#ffe9dc,#1c120c)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html,body{height:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 Archivo,system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip;display:flex;flex-direction:column}
.art{flex:0 0 auto;height:48vh;min-height:240px;background:var(--sky);position:relative;overflow:hidden}
.art svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.sun{transform-origin:600px 330px;animation:rise 2.4s cubic-bezier(.2,.7,.2,1) both}
@keyframes rise{from{transform:translateY(90px)}to{transform:none}}
@media(prefers-reduced-motion:reduce){.sun{animation:none}}
main{flex:1;width:100%;max-width:1240px;margin:0 auto;padding:clamp(28px,5vw,56px) clamp(18px,4vw,40px) 40px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px 56px;align-items:end}
h1{font-family:Anton,Impact,"Arial Narrow",sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(4.2rem,13vw,8.5rem);line-height:.86;margin:0;letter-spacing:-.01em}
h1 span{display:block;color:var(--accent)}
.msg p{margin:0 0 14px;max-width:44ch;font-size:clamp(1.05rem,1.8vw,1.25rem);font-weight:600;line-height:1.35}
.msg p.small{font-weight:400;font-size:1rem;color:var(--muted)}
footer{border-top:2px solid var(--ink);max-width:1240px;width:calc(100% - 2*clamp(18px,4vw,40px));margin:0 auto 24px;padding-top:10px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-weight:800;font-size:.85rem}
footer span:last-child{color:var(--muted);font-weight:600}
@media(max-width:720px){main{grid-template-columns:minmax(0,1fr);align-items:start}.art{height:40vh}}
</style>
</head>
<body>
<div class="art" aria-hidden="true">
<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice">
  <circle class="sun" cx="600" cy="330" r="150" fill="var(--accent)"/>
  <path d="M0 420 L0 300 L140 210 L230 270 L360 150 L470 250 L560 200 L700 300 L820 180 L930 250 L1040 170 L1200 290 L1200 420 Z" fill="var(--ridge2)"/>
  <path d="M360 150 L330 178 L352 172 L368 186 L392 172 Z M820 180 L792 206 L815 200 L830 212 L850 202 Z M1040 170 L1012 196 L1034 190 L1050 204 L1070 192 Z" fill="var(--snow)"/>
  <path d="M0 420 L0 350 L120 290 L260 360 L420 270 L560 350 L640 320 L760 380 L900 300 L1060 360 L1200 320 L1200 420 Z" fill="var(--ridge)"/>
  <path d="M420 270 L392 293 L414 288 L428 300 L450 289 Z M900 300 L874 322 L895 317 L908 328 L928 318 Z" fill="var(--snow)"/>
</svg>
</div>
<main>
  <h1>Thank you.<span>Good luck.</span></h1>
  <div class="msg">
    <p>Winter Arc is closed for now. Thank you for every early alarm, every rep and every kilometre you put in.</p>
    <p>Keep the habit going. All the best for whatever you take on next.</p>
    <p class="small">The site is offline, so there's nothing left to log here.</p>
  </div>
</main>
<footer><span>Winter Arc</span><span>See you on the next one</span></footer>
</body>
</html>`;

export function middleware(req: NextRequest) {
  if (!SHUT_DOWN) return NextResponse.next();
  const path = req.nextUrl.pathname;
  if (path.startsWith("/admin") || path.startsWith("/api/admin")) return NextResponse.next();
  if (path.startsWith("/api/")) return NextResponse.json({ error: "Winter Arc is closed" }, { status: 503 });
  return new NextResponse(CLOSED, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export const config = { matcher: ["/((?!_next/|favicon|icon|apple-icon).*)"] };
