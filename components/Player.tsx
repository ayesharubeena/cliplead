"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Hotspot = { id: string; timestamp: number; label: string };
type Video = {
  id: string;
  title: string;
  videoUrl: string;
  whatsapp: string;
  hotspots: Hotspot[];
};

const track = (videoId: string, type: string) =>
  fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId, type }),
  });

export default function Player({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState<Hotspot | null>(null);
  const [done, setDone] = useState<{ name: string } | null>(null);
  const triggered = useRef<Set<string>>(new Set());

  useEffect(() => {
    track(video.id, "view");
  }, [video.id]);

  function onProgress({ playedSeconds }: { playedSeconds: number }) {
    const next = video.hotspots.find(
      (h) => playedSeconds >= h.timestamp && !triggered.current.has(h.id)
    );
    if (next) {
      triggered.current.add(next.id);
      setPlaying(false);
      setActive(next);
      track(video.id, "hotspot_click");
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      videoId: video.id,
      name: String(f.get("name")),
      phone: String(f.get("phone")),
      message: String(f.get("message") || ""),
    };
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      track(video.id, "form_submit");
      setDone({ name: body.name });
    }
  }

  const waLink = `https://wa.me/${video.whatsapp}?text=${encodeURIComponent(
    `Hi, I am ${done?.name ?? ""} and I just watched "${video.title}". I would like to know more.`
  )}`;

  return (
    <div className="relative mx-auto max-w-3xl">
      <ReactPlayer
        url={video.videoUrl}
        playing={playing}
        controls
        width="100%"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onProgress={onProgress}
        progressInterval={500}
      />

      {active && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 text-black">
            {done ? (
              <>
                <p className="mb-4 font-semibold">Thanks, {done.name}!</p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded bg-green-600 p-3 text-center text-white"
                >
                  Chat on WhatsApp
                </a>
                <button
                  className="mt-3 w-full text-sm underline"
                  onClick={() => {
                    setActive(null);
                    setDone(null);
                    setPlaying(true);
                  }}
                >
                  Continue watching
                </button>
              </>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <h3 className="font-semibold">{active.label}</h3>
                <input name="name" placeholder="Name" required className="w-full rounded border p-2" />
                <input name="phone" placeholder="Phone" required className="w-full rounded border p-2" />
                <input name="message" placeholder="Message (optional)" className="w-full rounded border p-2" />
                <button className="w-full rounded bg-black p-2 text-white">Submit</button>
                <button
                  type="button"
                  className="w-full text-sm underline"
                  onClick={() => {
                    setActive(null);
                    setPlaying(true);
                  }}
                >
                  Skip
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}