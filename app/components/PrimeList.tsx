"use client";

import { useI18n } from "../lib/i18n";

type PrimeListProps = {
  title: string;
  items: number[][];
  emptyLabel?: string;
};

export default function PrimeList({
  title,
  items,
  emptyLabel,
}: PrimeListProps) {
  const { strings } = useI18n();
  const resolvedEmpty = emptyLabel ?? strings.table.noAvailable;
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-zinc-700">{title}</h3>
      {items.length === 0 ? (
        <p className="text-sm text-zinc-500">{resolvedEmpty}</p>
      ) : (
        <ul className="space-y-2 text-sm text-zinc-700">
          {items.map((row, index) => (
            <li
              key={`${title}-${index}`}
              className="rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2"
            >
              {row.join(" - ")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
