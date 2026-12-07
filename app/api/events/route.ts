import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  videoId: z.string(),
  type: z.enum(["view", "hotspot_click", "form_submit"]),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid" }, { status: 400 });
  }
  await prisma.event.create({ data: parsed.data });
  return NextResponse.json({ ok: true }, { status: 201 });
}