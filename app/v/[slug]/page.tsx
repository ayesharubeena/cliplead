import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Player from "@/components/Player";

export default async function Watch({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const video = await prisma.video.findUnique({
    where: { slug },
    include: { hotspots: { orderBy: { timestamp: "asc" } } },
  });
  if (!video) notFound();

  return (
    <main className="p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">{video.title}</h1>
      <Player video={JSON.parse(JSON.stringify(video))} />
    </main>
  );
}