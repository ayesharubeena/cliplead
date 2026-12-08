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
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="font-display mb-6 text-center text-3xl font-extrabold sm:text-4xl">
        {video.title}
      </h1>
      <Player video={JSON.parse(JSON.stringify(video))} />
      <p className="mt-6 text-center text-sm text-[var(--muted)]">
        Powered by <span className="font-semibold text-[var(--ink)]">ClipLead</span>
      </p>
    </main>
  );
}