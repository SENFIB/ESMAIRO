import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/** Public story feed bridged from the ESMAIRO WordPress story manager. */
export async function GET() {
  const wordpressUrl = process.env.ESMAIRO_WORDPRESS_URL;
  if (!wordpressUrl) {
    return NextResponse.json({ stories: [] }, { headers: { "Cache-Control": "no-store" } });
  }

  try {
    const origin = new URL(wordpressUrl);
    if (origin.protocol !== "https:" && origin.protocol !== "http:") {
      return NextResponse.json({ stories: [] }, { headers: { "Cache-Control": "no-store" } });
    }
    const endpoint = new URL("/wp-json/esmairo/v1/stories", origin);
    const response = await fetch(endpoint, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`WordPress stories returned ${response.status}`);
    const stories: unknown = await response.json();
    if (!Array.isArray(stories)) throw new Error("Invalid WordPress story feed");
    return NextResponse.json({ stories }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch {
    return NextResponse.json({ stories: [] }, { headers: { "Cache-Control": "no-store" } });
  }
}
