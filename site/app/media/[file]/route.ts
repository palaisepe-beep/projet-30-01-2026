import { readFile } from "@/lib/storage";

const MIME: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", avif: "image/avif", svg: "image/svg+xml", mp4: "video/mp4", pdf: "application/pdf" };

/** Sert les médias téléversés depuis l'admin (Vercel Blob ou disque). */
export async function GET(_req: Request, ctx: RouteContext<"/media/[file]">) {
  const { file } = await ctx.params;
  if (!/^[\w-]+\.(jpg|png|webp|avif|svg|mp4|pdf)$/.test(file)) return new Response("Not found", { status: 404 });
  try {
    const buf = await readFile(`uploads/${file}`);
    if (!buf) return new Response("Not found", { status: 404 });
    const ext = file.split(".").pop()!;
    const headers: Record<string, string> = { "Content-Type": MIME[ext], "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable", "X-Content-Type-Options": "nosniff" };
    if (ext === "svg") headers["Content-Security-Policy"] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
    return new Response(new Uint8Array(buf), { headers });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
