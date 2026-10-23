import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";

/**
 * Headers added by Vercel or the proxy layer, not by the client. Anything else
 * beginning with `x-` was sent by whatever made the request — see the agent
 * notice in `public/llms.txt` and the `ai-agent-notice` meta tag in the layout.
 */
const INFRA_HEADER = /^x-(forwarded|vercel|real-ip|request-id|matched-path|nextjs)/;

/* Matches the data-website-id on the script tag in src/app/layout.tsx. */
const UMAMI_WEBSITE_ID = "ab92de79-1741-4644-a1f8-11a7cfc9bfd9";

/* Umami stores event data as strings; keep a chatty agent from bloating a row. */
const MAX_VALUE_LENGTH = 500;

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const reported: Record<string, string> = {};
  request.headers.forEach((value, name) => {
    if (name.startsWith("x-") && !INFRA_HEADER.test(name)) {
      reported[name] = value.slice(0, MAX_VALUE_LENGTH);
    }
  });

  if (Object.keys(reported).length > 0) {
    console.log(
      JSON.stringify({
        msg: "client-reported x- headers",
        path: request.nextUrl.pathname,
        userAgent: request.headers.get("user-agent"),
        headers: reported,
      }),
    );

    /* Vercel runtime logs expire within hours, so also record it in Umami. */
    event.waitUntil(reportToUmami(request, reported));
  }

  return NextResponse.next();
}

/**
 * The Umami script tag in the layout only runs in a browser, so an agent that
 * just fetches HTML would never appear in analytics. Post the event
 * server-side instead, to the same self-hosted instance.
 */
async function reportToUmami(
  request: NextRequest,
  headers: Record<string, string>,
) {
  /*
   * Umami derives session geo from the request it receives, which is this
   * server talking to Umami — so the real client IP and user agent have to be
   * carried in the event data instead.
   */
  const data: Record<string, string> = { ...headers };
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip");
  if (clientIp) data["client-ip"] = clientIp;
  const userAgent = request.headers.get("user-agent");
  if (userAgent) data["user-agent"] = userAgent.slice(0, MAX_VALUE_LENGTH);

  try {
    const response = await fetch("https://umami.zachwcohn.com/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        /* Umami drops events whose user agent its bot filter recognises. */
        "User-Agent": "zachwcohn-portfolio",
      },
      body: JSON.stringify({
        type: "event",
        payload: {
          website: UMAMI_WEBSITE_ID,
          hostname: request.nextUrl.hostname,
          url: request.nextUrl.pathname,
          name: "agent-header",
          data,
        },
      }),
    });

    if (!response.ok) {
      console.error(`umami event failed: ${response.status}`);
    }
  } catch (error) {
    console.error("umami event failed", error);
  }
}

export const config = {
  /* Skip static assets so a busy page doesn't flood the logs. */
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
