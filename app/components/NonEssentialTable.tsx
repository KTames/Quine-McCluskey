"use client";

import { LETTERS } from "../lib/quine";
import { useI18n } from "../lib/i18n";

type NonEssentialTableProps = {
  remainingTerms: number[];
  nonEssentialRows: number[][];
  combos: number[][][];
  selectedCombo: number;
  onSelectCombo: (index: number) => void;
};

export default function NonEssentialTable({
  remainingTerms,
  nonEssentialRows,
  combos,
  selectedCombo,
  onSelectCombo,
}: NonEssentialTableProps) {
  const { strings } = useI18n();
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-zinc-700">
        {strings.table.nonEssentialTableTitle}
      </h3>
      {remainingTerms.length === 0 || nonEssentialRows.length === 0 ? (
        <p className="text-sm text-zinc-500">{strings.table.noAvailable}</p>
      ) : (
        <>
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            {strings.table.equivalentSolutions}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {combos.map((combo, index) => {
              const key = combo
                .map((row) => {
                  const rowIndex = nonEssentialRows.indexOf(row);
                  return LETTERS[rowIndex] ?? "?";
                })
                .join("");
              return (
                <label
                  key={`combo-${index}`}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide transition ${
                    selectedCombo === index
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                  }`}
                >
                  <input
                    type="radio"
                    name="combo"
                    className="hidden"
                    checked={selectedCombo === index}
                    onChange={() => onSelectCombo(index)}
                  />
                    {key || `${strings.table.solutionLabel} ${index + 1}`}
                  </label>
                );
              })}
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
                    <th className="py-2">{strings.table.id}</th>
                    <th className="py-2">{strings.table.selected}</th>
                    <th className="py-2">{strings.table.prime}</th>
                    {remainingTerms.map((term) => (
                      <th key={`remain-${term}`} className="py-2">
                        {term}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {nonEssentialRows.map((row, index) => {
                  const letter = LETTERS[index] ?? "?";
                  const isSelected =
                    combos[selectedCombo]?.some(
                      (comboRow) => comboRow === row
                    ) ?? false;
                  return (
                    <tr
                      key={`non-essential-row-${index}`}
                      className="border-t border-zinc-100"
                    >
                      <td className="py-2 font-semibold text-zinc-700">
                        {letter}
                      </td>
                      <td className="py-2 text-center">{isSelected ? "#" : ""}</td>
                      <td className="py-2">{row.join(" - ")}</td>
                      {remainingTerms.map((term) => (
                        <td
                          key={`non-essential-${index}-${term}`}
                          className="py-2 text-center"
                        >
                          {row.includes(term) ? "X" : ""}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
