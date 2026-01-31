"use client";

import { simplifyRow } from "../lib/quine";
import { useI18n } from "../lib/i18n";

type SimplificationPanelProps = {
  selectedRows: number[][];
  variableCount: number;
};

export default function SimplificationPanel({
  selectedRows,
  variableCount,
}: SimplificationPanelProps) {
  const { strings } = useI18n();
  if (selectedRows.length === 0) {
    return <p className="text-sm text-zinc-500">{strings.table.noAvailable}</p>;
  }

  return (
    <div className="space-y-3">
      {selectedRows.map((row, index) => (
        <div
          key={`term-simplified-${index}`}
          className="rounded-lg border border-zinc-100 bg-zinc-50 px-3 py-2 text-sm text-zinc-700"
        >
          {simplifyRow(row, variableCount)}
        </div>
      ))}
      <div className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold text-zinc-900">
        {strings.resultLabel} {selectedRows
          .map((row) => simplifyRow(row, variableCount))
          .join(" + ")}
      </div>
    </div>
  );
}
