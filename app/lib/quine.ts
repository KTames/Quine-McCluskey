export type Row = {
  numeros: number[];
  diferencia: string;
  pasado: boolean;
};

export type Table = {
  groups: Row[][];
};

export type ParsedInput = {
  terms: number[];
  invalid: string[];
};

export const LETTERS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "X",
  "Y",
  "Z",
];

export function parseInput(input: string): ParsedInput {
  const raw = input
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  const terms: number[] = [];
  const invalid: string[] = [];

  for (const part of raw) {
    const value = Number(part);
    if (!Number.isFinite(value) || !Number.isInteger(value) || value < 0) {
      invalid.push(part);
      continue;
    }
    terms.push(value);
  }

  return { terms, invalid };
}

export function countOnes(bin: string): number {
  let total = 0;
  for (const char of bin) {
    if (char === "1") total += 1;
  }
  return total;
}

export function powerOfTwo(value: number): boolean {
  return value > 0 && (value & (value - 1)) === 0;
}

export function getBin(dec: number, len: number): string {
  const bin = dec.toString(2);
  if (bin.length >= len) return bin;
  return "0".repeat(len - bin.length) + bin;
}

export function buildMask(row: Row, variableCount: number): string {
  if (variableCount === 0) return "";
  const base = Math.min(...row.numeros);
  const bin = getBin(base, variableCount).split("");
  if (!row.diferencia) return bin.join("");
  const diffs = row.diferencia
    .split(".")
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value) && value > 0);
  for (const diff of diffs) {
    if (!powerOfTwo(diff)) continue;
    const bitIndex = Math.round(Math.log2(diff));
    const position = variableCount - 1 - bitIndex;
    if (position >= 0 && position < bin.length) {
      bin[position] = "-";
    }
  }
  return bin.join("");
}

export function buildBinaryRows(table: Table, variableCount: number) {
  const rows: {
    group: number;
    numbers: string;
    binaries: string;
    mask: string;
  }[] = [];

  table.groups.forEach((group, groupIndex) => {
    group.forEach((row) => {
      rows.push({
        group: groupIndex,
        numbers: row.numeros.join(" - "),
        binaries:
          variableCount > 0
            ? row.numeros
                .map((term) => getBin(term, variableCount))
                .join(" , ")
            : "",
        mask: variableCount > 0 ? buildMask(row, variableCount) : "",
      });
    });
  });

  return rows;
}

export function buildTables(terms: number[]): {
  tables: Table[];
  primes: number[][];
  variableCount: number;
} {
  if (terms.length === 0) {
    return { tables: [], primes: [], variableCount: 0 };
  }

  let variableCount = 0;
  const termBins = terms.map((term) => {
    const bin = term.toString(2);
    variableCount = Math.max(variableCount, bin.length);
    return bin;
  });

  const initialGroups: Row[][] = Array.from({
    length: variableCount + 1,
  }).map(() => []);

  termBins.forEach((bin, index) => {
    const ones = countOnes(bin);
    initialGroups[ones].push({
      numeros: [terms[index]],
      diferencia: "",
      pasado: false,
    });
  });

  const tables: Table[] = [];
  let current = initialGroups;

  while (true) {
    const next: Row[][] = Array.from({
      length: Math.max(0, current.length - 1),
    }).map(() => []);

    for (let i = 1; i < current.length; i += 1) {
      for (const rowActual of current[i]) {
        for (const rowAnterior of current[i - 1]) {
          if (rowAnterior.diferencia === rowActual.diferencia) {
            const diff = rowActual.numeros[0] - rowAnterior.numeros[0];
            if (powerOfTwo(diff)) {
              rowAnterior.pasado = true;
              rowActual.pasado = true;
              next[i - 1].push({
                numeros: [...rowActual.numeros, ...rowAnterior.numeros],
                diferencia:
                  rowActual.diferencia +
                  (rowActual.diferencia.length > 0 ? "." : "") +
                  diff,
                pasado: false,
              });
            }
          }
        }
      }
    }

    tables.push({ groups: current });

    const hasRows = next.some((group) => group.length > 0);
    if (!hasRows) {
      break;
    }
    current = next;
  }

  const primes: number[][] = [];
  for (const table of tables) {
    for (const group of table.groups) {
      for (const row of group) {
        if (!row.pasado) {
          primes.push([...row.numeros].sort((a, b) => a - b));
        }
      }
    }
  }

  return { tables, primes, variableCount };
}

export function uniqueRows(rows: number[][]): number[][] {
  const seen = new Set<string>();
  const result: number[][] = [];
  for (const row of rows) {
    const key = row.join(",");
    if (!seen.has(key)) {
      seen.add(key);
      result.push(row);
    }
  }
  return result;
}

export function simplifyRow(row: number[], variableCount: number): string {
  if (variableCount === 0) return "";
  const binRows = row.map((term) => getBin(term, variableCount).split(""));
  const result: string[] = [];

  for (let i = 0; i < variableCount; i += 1) {
    let ones = 0;
    for (const bin of binRows) {
      if (bin[i] === "1") ones += 1;
    }
    if (ones === 0) {
      result.push(`${LETTERS[i]}'`);
    } else if (ones === binRows.length) {
      result.push(LETTERS[i]);
    }
  }

  return result.length === 0 ? "1" : result.join("");
}

export function buildCombinations(
  rows: number[][],
  remainingTerms: number[]
): number[][][] {
  if (remainingTerms.length === 0 || rows.length === 0) {
    return [];
  }

  const rowIndices = rows.map((_, index) => index);
  const combos: number[][][] = [];

  function coversAll(indices: number[]): boolean {
    return remainingTerms.every((term) =>
      indices.some((index) => rows[index].includes(term))
    );
  }

  function generate(current: number[], start: number, size: number) {
    if (current.length === size) {
      if (coversAll(current)) {
        combos.push(current.map((index) => rows[index]));
      }
      return;
    }
    for (let i = start; i < rowIndices.length; i += 1) {
      generate([...current, rowIndices[i]], i + 1, size);
    }
  }

  for (let size = 1; size <= rowIndices.length; size += 1) {
    combos.length = 0;
    generate([], 0, size);
    if (combos.length > 0) {
      return combos;
    }
  }

  return [];
}
