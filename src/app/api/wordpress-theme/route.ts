import { NextResponse } from "next/server";
import { buildMainWordPressThemeZip } from "@/lib/wp-main-theme";

export const dynamic = "force-dynamic";

/**
 * Serves the official, directly WordPress-installable ESMAIRO theme ZIP
 * (`esmairo-theme/style.css` at archive root, Elementor + WooCommerce ready).
 */
export async function GET() {
  const zip = buildMainWordPressThemeZip();
  return new NextResponse(zip as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="esmairo-wordpress-theme.zip"',
      "Content-Length": String(zip.byteLength),
      "Cache-Control": "no-store",
    },
  });
}
