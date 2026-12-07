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

  if (!d) return <p className="p-6">Loading...</p>;

  const stats: [string, string | number][] = [
    ["Views", d.views],
    ["Popup shown", d.clicks],
    ["Leads", d.submits],
    ["Conversion", `${d.conversion}%`],
  ];

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">{d.title}</h1>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([k, v]) => (
          <div key={k} className="rounded border p-3">
            <div className="text-sm text-gray-500">{k}</div>
            <div className="text-xl font-semibold">{v}</div>
          </div>
        ))}
      </div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {d.leads.map((l) => (
            <tr key={l.id} className="border-t">
              <td>{l.name}</td>
              <td>{l.phone}</td>
              <td>{l.message}</td>
              <td>{new Date(l.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}