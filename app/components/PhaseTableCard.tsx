"use client";

import { Fragment } from "react";
import type { Table } from "../lib/quine";
import { buildBinaryRows } from "../lib/quine";
import { useI18n } from "../lib/i18n";

type PhaseTableCardProps = {
  table: Table;
  index: number;
  variableCount: number;
};

export default function PhaseTableCard({
  table,
  index,
  variableCount,
}: PhaseTableCardProps) {
  const { strings } = useI18n();
  const binaryRows = buildBinaryRows(table, variableCount);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="mb-3 text-sm font-semibold text-zinc-700">
        {strings.table.tableLabel} #{index + 1}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <th className="py-2">{strings.table.group}</th>
              <th className="py-2">{strings.table.numbers}</th>
              <th className="py-2">{strings.table.difference}</th>
              <th className="py-2">{strings.table.used}</th>
            </tr>
          </thead>
          <tbody>
            {table.groups.map((group, groupIndex) => (
              <Fragment key={`group-${index}-${groupIndex}`}>
                <tr className="border-t border-zinc-200 bg-zinc-50 text-xs font-semibold uppercase text-zinc-500">
                  <td className="py-2">{groupIndex}</td>
                  <td className="py-2" colSpan={3}>
                    {group.length}{" "}
                    {group.length === 1
                      ? strings.table.rowSingular
                      : strings.table.rowPlural}
                  </td>
                </tr>
                {group.map((row, rowIndex) => (
                  <tr
                    key={`row-${index}-${groupIndex}-${rowIndex}`}
                    className="border-t border-zinc-100"
                  >
                    <td className="py-2 text-zinc-400">&nbsp;</td>
                    <td className="py-2">{row.numeros.join(" - ")}</td>
                    <td className="py-2">{row.diferencia || "—"}</td>
                    <td className="py-2">{row.pasado ? "X" : ""}</td>
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <details className="mt-4 rounded-xl border border-zinc-100 bg-zinc-50 px-4 py-3">
        <summary className="cursor-pointer text-sm font-semibold text-zinc-700">
          {strings.table.binaryToggle}
        </summary>
        <div className="mt-3 overflow-x-auto">
          {binaryRows.length === 0 ? (
            <p className="text-sm text-zinc-500">{strings.table.noAvailable}</p>
          ) : (
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
                  <th className="py-2">{strings.table.group}</th>
                  <th className="py-2">{strings.table.numbers}</th>
                  <th className="py-2">{strings.table.binary}</th>
                  <th className="py-2">{strings.table.combination}</th>
                </tr>
              </thead>
              <tbody>
                {binaryRows.map((row, rowIndex) => (
                  <tr
                    key={`binary-${index}-${rowIndex}`}
                    className="border-t border-zinc-200"
                  >
                    <td className="py-2">{row.group}</td>
                    <td className="py-2">{row.numbers}</td>
                    <td className="py-2 font-mono text-xs text-zinc-700">
                      {row.binaries || "—"}
                    </td>
                    <td className="py-2 font-mono text-xs text-zinc-700">
                      {row.mask || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </details>
    </div>
  );
}
