"use client";
import { useEffect, useState, use } from "react";

type Lead = {
  id: string;
  name: string;
  phone: string;
  message: string | null;
  createdAt: string;
};
type Data = {
  title: string;
  views: number;
  clicks: number;
  submits: number;
  conversion: number;
  leads: Lead[];
};

export default function Dashboard({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [d, setD] = useState<Data | null>(null);

  useEffect(() => {
    fetch(`/api/dashboard/${slug}`)
      .then((r) => r.json())
      .then(setD);
  }, [slug]);

  function exportCsv() {
    if (!d) return;
    const rows = [
      ["Name", "Phone", "Message", "Date"],
      ...d.leads.map((l) => [
        l.name,
        l.phone,
        l.message ?? "",
        new Date(l.createdAt).toLocaleString(),
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!d)
    return <p className="p-10 text-center text-[var(--muted)]">Loading...</p>;

  const stats: [string, string | number, string][] = [
    ["Views", d.views, "bg-white"],
    ["Popups shown", d.clicks, "bg-white"],
    ["Leads", d.submits, "bg-[var(--lime)]"],
    ["Conversion", `${d.conversion}%`, "bg-white"],
  ];

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--accent)]">Dashboard</p>
          <h1 className="font-display text-4xl font-extrabold">{d.title}</h1>
        </div>
        <div className="flex gap-2">
          <a href={`/v/${slug}`} className="btn btn-secondary px-4 py-2 text-sm">
            View page
          </a>
          <button
            onClick={exportCsv}
            disabled={d.leads.length === 0}
            className="btn btn-primary px-4 py-2 text-sm"
          >
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(([k, v, bg]) => (
          <div key={k} className={`card p-5 ${bg}`}>
            <div className="text-sm text-[var(--muted)]">{k}</div>
            <div className="font-display mt-1 text-4xl font-extrabold">{v}</div>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="border-b border-[var(--line)] px-5 py-4 font-semibold">
          Leads ({d.leads.length})
        </div>
        {d.leads.length === 0 ? (
          <p className="px-5 py-12 text-center text-[var(--muted)]">
            No leads yet. Share your watch page to start collecting them.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#faf9f6] text-[var(--muted)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Phone</th>
                  <th className="px-5 py-3 font-medium">Message</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {d.leads.map((l) => (
                  <tr key={l.id} className="border-t border-[var(--line)] hover:bg-[#faf9f6]">
                    <td className="px-5 py-3 font-medium">{l.name}</td>
                    <td className="px-5 py-3">{l.phone}</td>
                    <td className="px-5 py-3 text-[var(--muted)]">{l.message}</td>
                    <td className="px-5 py-3 text-[var(--muted)]">
                      {new Date(l.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}