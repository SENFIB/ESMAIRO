import { NextResponse } from "next/server";
import { getAllDownloadableTemplates } from "@/lib/catalog";
import { hasDownloadToken } from "@/lib/license";
import { isAdminRequest } from "@/lib/admin-auth";
import { createZip } from "@/lib/zip";
import { templateFiles } from "@/lib/template-package";

export const dynamic = "force-dynamic";

/**
 * Template ZIP download:
 *  - Authenticated Admin can download every published catalog template.
 *  - Customers can download any template covered by their signed purchase token.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tpl = getAllDownloadableTemplates().find((t) => t.slug === slug);
  if (!tpl) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const token = new URL(request.url).searchParams.get("token") ?? "";
  const allowed = isAdminRequest(request) || hasDownloadToken(token, slug);

  if (!allowed) {
    return NextResponse.json(
      { ok: false, error: "payment_required", message: "Purchase this template to download it." },
      { status: 402 },
    );
  }

  const zip = createZip(
    templateFiles(tpl).map((file) => ({
      name: `esmairo-${tpl.slug}/${file.name}`,
      content: file.content,
    })),
  );

  return new NextResponse(zip as unknown as BodyInit, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="esmairo-${tpl.slug}.zip"`,
      "Content-Length": String(zip.byteLength),
      "Cache-Control": "private, no-store",
    },
  });
}
