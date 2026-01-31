"use client";

import { useI18n } from "../lib/i18n";

type PrimeImplicantTableProps = {
  terms: number[];
  primes: number[][];
  coverageMatrix: boolean[][];
  essentialRows: number[][];
};

export default function PrimeImplicantTable({
  terms,
  primes,
  coverageMatrix,
  essentialRows,
}: PrimeImplicantTableProps) {
  const { strings } = useI18n();
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-zinc-700">
        {strings.table.primeTableTitle}
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-zinc-500">
              <th className="py-2">{strings.table.prime}</th>
              {terms.map((term) => (
                <th key={`term-${term}`} className="py-2">
                  {term}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {primes.map((row, rowIndex) => (
              <tr key={`prime-${rowIndex}`} className="border-t border-zinc-100">
                <td className="py-2">
                  <span className="font-medium text-zinc-800">
                    {row.join(" - ")}
                  </span>
                  {essentialRows.includes(row) ? (
                    <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      {strings.table.essential}
                    </span>
                  ) : null}
                </td>
                {coverageMatrix[rowIndex].map((covers, termIndex) => (
                  <td
                    key={`prime-${rowIndex}-${termIndex}`}
                    className="py-2 text-center"
                  >
                    {covers ? "X" : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
