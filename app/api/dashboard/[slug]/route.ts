import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const video = await prisma.video.findUnique({ where: { slug } });
  if (!video) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const [leads, grouped] = await Promise.all([
    prisma.lead.findMany({
      where: { videoId: video.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.event.groupBy({
      by: ["type"],
      where: { videoId: video.id },
      _count: true,
    }),
  ]);

  const count = (t: string) => grouped.find((g) => g.type === t)?._count ?? 0;
  const views = count("view");
  const submits = count("form_submit");

  return NextResponse.json({
    title: video.title,
    views,
    clicks: count("hotspot_click"),
    submits,
    conversion: views ? +((submits / views) * 100).toFixed(1) : 0,
    leads,
  });
}