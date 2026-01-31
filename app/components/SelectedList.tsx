"use client";

import { useI18n } from "../lib/i18n";

type SelectedListProps = {
  items: number[][];
};

export default function SelectedList({ items }: SelectedListProps) {
  const { strings } = useI18n();
  if (items.length === 0) {
    return <p className="text-sm text-zinc-500">{strings.table.noAvailable}</p>;
  }

  return (
    <ul className="space-y-2 text-sm text-zinc-700">
      {items.map((row, index) => (
        <li
          key={`selected-${index}`}
          className="rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2"
        >
          {row.join(" - ")}
        </li>
      ))}
    </ul>
  );
}
