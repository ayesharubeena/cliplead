import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-10 text-center">
      <h1 className="text-3xl font-bold">ClipLead</h1>
      <p className="mt-3 text-gray-600">
        Turn any video into a lead capture machine.
      </p>
      <Link
        href="/create"
        className="mt-6 inline-block rounded bg-black px-5 py-3 text-white"
      >
        Create an interactive video
      </Link>
    </main>
  );
}
