import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[#faf9f6]/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ink)] text-sm text-[var(--lime)]">
            ▶
          </span>
          <span className="font-display text-xl font-bold">ClipLead</span>
        </Link>
        <Link href="/create" className="btn btn-primary px-4 py-2 text-sm">
          Create video
        </Link>
      </div>
    </header>
  );
}