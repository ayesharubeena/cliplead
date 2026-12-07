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

  function update(i: number, field: keyof HotspotInput, value: string) {
    setHotspots((prev) =>
      prev.map((h, idx) => (idx === i ? { ...h, [field]: value } : h))
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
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
        "Check your inputs. The WhatsApp number must be digits only, with country code."
      );
    }
  }

  if (slug) {
    return (
      <main className="mx-auto max-w-xl space-y-3 p-6">
        <h1 className="text-2xl font-bold">Your video is ready</h1>
        <a className="block underline" href={`/v/${slug}`}>
          Watch page: /v/{slug}
        </a>
        <a className="block underline" href={`/dashboard/${slug}`}>
          Dashboard: /dashboard/{slug}
        </a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Create interactive video</h1>
      <form onSubmit={submit} className="space-y-3">
        <input
          className="w-full rounded border p-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          className="w-full rounded border p-2"
          placeholder="Video URL (YouTube or MP4)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          required
        />
        <input
          className="w-full rounded border p-2"
          placeholder="WhatsApp number with country code (optional)"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
        />

        <h2 className="pt-2 font-semibold">Lead form popups</h2>
        {hotspots.map((h, i) => (
          <div key={i} className="flex gap-2">
            <input
              className="w-24 rounded border p-2"
              type="number"
              min={0}
              placeholder="Second"
              value={h.timestamp}
              onChange={(e) => update(i, "timestamp", e.target.value)}
              required
            />
            <input
              className="flex-1 rounded border p-2"
              placeholder="Popup heading"
              value={h.label}
              onChange={(e) => update(i, "label", e.target.value)}
              required
            />
          </div>
        ))}
        <button
          type="button"
          className="text-sm underline"
          onClick={() =>
            setHotspots([...hotspots, { timestamp: "", label: "" }])
          }
        >
          + Add another popup
        </button>

        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded bg-black p-3 text-white">
          Create
        </button>
      </form>
    </main>
  );
}