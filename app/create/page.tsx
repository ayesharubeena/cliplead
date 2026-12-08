"use client";
import { useState } from "react";

type HotspotInput = { timestamp: string; label: string };

export default function Create() {
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [hotspots, setHotspots] = useState<HotspotInput[]>([
    { timestamp: "10", label: "Interested? Get the details" },
  ]);
  const [slug, setSlug] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  function update(i: number, field: keyof HotspotInput, value: string) {
    setHotspots((prev) =>
      prev.map((h, idx) => (idx === i ? { ...h, [field]: value } : h))
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          videoUrl,
          whatsapp: whatsapp || undefined,
          hotspots: hotspots.map((h) => ({
            timestamp: parseInt(h.timestamp, 10),
            label: h.label,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSlug(data.slug);
      } else {
        setError(
          "Something went wrong. Check your inputs. The WhatsApp number must be digits only, with country code."
        );
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (slug) {
    const link = `${window.location.origin}/v/${slug}`;
    return (
      <main className="mx-auto max-w-xl px-6 py-14">
        <div className="card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--lime)] text-2xl">
            ✓
          </div>
          <h1 className="font-display mt-4 text-3xl font-bold">Your video is ready</h1>
          <p className="mt-1 text-[var(--muted)]">Share the link or open your dashboard.</p>

          <div className="mt-6 flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[#faf9f6] p-2 text-left">
            <span className="flex-1 truncate px-2 text-sm">{link}</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(link);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="btn btn-secondary px-4 py-2 text-sm"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={`/v/${slug}`} className="btn btn-primary">Watch page</a>
            <a href={`/dashboard/${slug}`} className="btn btn-secondary">Dashboard</a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-12">
      <h1 className="font-display text-4xl font-extrabold">
        Create an <span className="marker">interactive</span> video
      </h1>
      <p className="mt-3 text-[var(--muted)]">
        Paste a video link and choose when the lead form should appear.
      </p>

      <form onSubmit={submit} className="card mt-8 space-y-5 p-6">
        <div>
          <label className="label">Title</label>
          <input className="field" placeholder="Demo Flat Tour" value={title}
            onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div>
          <label className="label">Video URL</label>
          <input className="field" placeholder="YouTube or MP4 link" value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)} required />
        </div>

        <div>
          <label className="label">
            WhatsApp number <span className="font-normal text-[var(--muted)]">(optional)</span>
          </label>
          <input className="field" placeholder="Digits only, with country code" value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)} />
        </div>

        <div>
          <label className="label">Lead form popups</label>
          <div className="space-y-2">
            {hotspots.map((h, i) => (
              <div key={i} className="flex gap-2">
                <input className="field w-24" type="number" min={0} placeholder="Sec"
                  value={h.timestamp} onChange={(e) => update(i, "timestamp", e.target.value)} required />
                <input className="field" placeholder="Popup heading" value={h.label}
                  onChange={(e) => update(i, "label", e.target.value)} required />
                {hotspots.length > 1 && (
                  <button type="button" aria-label="Remove popup"
                    onClick={() => setHotspots(hotspots.filter((_, idx) => idx !== i))}
                    className="rounded-xl border border-[var(--line)] px-3 text-[var(--muted)] hover:bg-red-50 hover:text-red-600">
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button type="button"
            onClick={() => setHotspots([...hotspots, { timestamp: "", label: "" }])}
            className="mt-3 text-sm font-semibold text-[var(--accent)] hover:underline">
            + Add another popup
          </button>
        </div>

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button disabled={loading} className="btn btn-primary w-full">
          {loading ? "Creating..." : "Create video →"}
        </button>
      </form>
    </main>
  );
}