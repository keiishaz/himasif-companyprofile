import type { NextRequest } from "next/server";
import { getDatabase } from "@/lib/db";

export async function GET(_request: NextRequest, { params }: RouteContext<"/media/[id]">) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/.test(id)) return new Response(null, { status: 404 });
  const asset = await getDatabase()?.mediaAsset.findUnique({ where: { id }, select: { content: true } });
  if (!asset) return new Response(null, { status: 404 });

  return new Response(new Uint8Array(asset.content), {
    headers: {
      "Content-Type": "image/webp",
      "Content-Length": String(asset.content.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
