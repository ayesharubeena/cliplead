import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  title: z.string().min(1),
  videoUrl: z.string().url(),
  whatsapp: z.string().regex(/^\d{10,15}$/).optional(),
  hotspots: z
    .array(
      z.object({
        timestamp: z.number().int().min(0),
        label: z.string().min(1),
      })
    )
    .min(1),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const { hotspots, whatsapp, ...rest } = parsed.data;
  const video = await prisma.video.create({
    data: {
      ...rest,
      whatsapp: whatsapp ?? process.env.DEFAULT_WHATSAPP ?? "919999999999",
      slug: crypto.randomUUID().slice(0, 8),
      hotspots: { create: hotspots },
    },
  });
  return NextResponse.json({ slug: video.slug }, { status: 201 });
}
