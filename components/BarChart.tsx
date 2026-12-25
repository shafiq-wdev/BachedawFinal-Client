"use client";

export default function BarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex h-48 items-end gap-3">
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-1">
          <div className="flex h-full w-full items-end">
            <div className="w-full rounded-t bg-blue-500" style={{ height: `${Math.max(4, (d.value / max) * 100)}%` }} title={String(d.value)} />
          </div>
          <span className="text-xs text-slate-500">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
