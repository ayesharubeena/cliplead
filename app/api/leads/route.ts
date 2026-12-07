import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  videoId: z.string(),
  name: z.string().min(1),
  phone: z.string().min(7),
  message: z.string().optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const lead = await prisma.lead.create({ data: parsed.data });
  return NextResponse.json(lead, { status: 201 });
}