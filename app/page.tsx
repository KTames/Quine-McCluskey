"use client";

import { useEffect, useMemo, useState } from "react";
import CopyrightNote from "./components/CopyrightNote";
import InfoDetails from "./components/InfoDetails";
import InputCard from "./components/InputCard";
import NonEssentialTable from "./components/NonEssentialTable";
import PhaseTableCard from "./components/PhaseTableCard";
import PrimeImplicantTable from "./components/PrimeImplicantTable";
import PrimeList from "./components/PrimeList";
import SectionHeader from "./components/SectionHeader";
import SelectedList from "./components/SelectedList";
import SimplificationPanel from "./components/SimplificationPanel";
import { I18nProvider, useI18n } from "./lib/i18n";
import { buildCombinations, buildTables, parseInput, uniqueRows } from "./lib/quine";

function HomeContent() {
  const { strings, locale, setLocale } = useI18n();
  const [input, setInput] = useState("");
  const [selectedCombo, setSelectedCombo] = useState(0);

  const parsed = useMemo(() => parseInput(input), [input]);

  const computed = useMemo(() => {
    if (parsed.terms.length === 0) {
      return null;
    }

    const { tables, primes, variableCount } = buildTables(parsed.terms);
    const cleanedPrimes = uniqueRows(
      primes.map((row) => [...row].sort((a, b) => a - b))
    );

    const coverageMatrix = cleanedPrimes.map((row) =>
      parsed.terms.map((term) => row.includes(term))
    );

    const essentialRowIndices = new Set<number>();
    parsed.terms.forEach((term) => {
      const covering = cleanedPrimes
        .map((row, index) => (row.includes(term) ? index : -1))
        .filter((index) => index !== -1);
      if (covering.length === 1) {
        essentialRowIndices.add(covering[0]);
      }
    });

    const essentialRows = cleanedPrimes.filter((_, index) =>
      essentialRowIndices.has(index)
    );

    const remainingTerms = parsed.terms.filter(
      (term) => !essentialRows.some((row) => row.includes(term))
    );

    const nonEssentialRows = cleanedPrimes.filter(
      (_, index) => !essentialRowIndices.has(index)
    );

    const combos = buildCombinations(nonEssentialRows, remainingTerms);

    return {
      tables,
      primes: cleanedPrimes,
      variableCount,
      coverageMatrix,
      essentialRows,
      nonEssentialRows,
      remainingTerms,
      combos,
    };
  }, [parsed]);

  useEffect(() => {
    setSelectedCombo(0);
  }, [computed?.combos.length, input]);

  const selectedRows = useMemo(() => {
    if (!computed) return [] as number[][];
    const selectedNonEssential = computed.combos[selectedCombo] ?? [];
    return [...computed.essentialRows, ...selectedNonEssential];
  }, [computed, selectedCombo]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#f5f5f5,_#fafafa,_#ffffff)] text-zinc-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              {strings.appName}
            </p>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
              <span>{strings.languageLabel}</span>
              <div className="flex rounded-full border border-zinc-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setLocale("es")}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${locale === "es"
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-500 hover:text-zinc-900"
                    }`}
                >
                  {strings.languageEs}
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${locale === "en"
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-500 hover:text-zinc-900"
                    }`}
                >
                  {strings.languageEn}
                </button>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-semibold text-zinc-900 md:text-5xl">
            {strings.title}
          </h1>
          <p className="max-w-2xl text-base text-zinc-600">
            {strings.description}
          </p>
        </header>

        <InputCard input={input} onChange={setInput} invalid={parsed.invalid} />

        {!computed ? (
          <section className="rounded-2xl border border-dashed border-zinc-300 bg-white/60 p-8 text-center text-sm text-zinc-500">
            {strings.emptyPrompt}
          </section>
        ) : (
          <div className="flex flex-col gap-12">
            <section className="flex flex-col gap-6">
              <SectionHeader
                title={strings.sectionTitles.step1to4}
                subtitle={`${strings.labels.variables}: ${computed.variableCount}`}
              />
              <InfoDetails title={strings.infoTitle}>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 1.
                  </span>{" "}
                  {strings.steps.step1}
                </p>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 2.
                  </span>{" "}
                  {strings.steps.step2}
                </p>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 3.
                  </span>{" "}
                  {strings.steps.step3}
                </p>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 4.
                  </span>{" "}
                  {strings.steps.step4}
                </p>
              </InfoDetails>

              <div className="grid gap-6 lg:grid-cols-2">
                {computed.tables.map((table, index) => (
                  <PhaseTableCard
                    key={`tabla-${index + 1}`}
                    table={table}
                    index={index}
                    variableCount={computed.variableCount}
                  />
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-6">
              <SectionHeader title={strings.sectionTitles.step5to6} />
              <InfoDetails title={strings.infoTitle}>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 5.
                  </span>{" "}
                  {strings.steps.step5}
                </p>
                <p>
                  <span className="font-semibold text-zinc-900">
                    {strings.labels.step} 6.
                  </span>{" "}
                  {strings.steps.step6}
                </p>
                <p>{strings.steps.step6b}</p>
              </InfoDetails>

              <div className="grid gap-6 lg:grid-cols-2">
                <PrimeImplicantTable
                  terms={parsed.terms}
                  primes={computed.primes}
                  coverageMatrix={computed.coverageMatrix}
                  essentialRows={computed.essentialRows}
                />
                <div className="flex flex-col gap-6">
                  <PrimeList
                    title={strings.table.essentialTitle}
                    items={computed.essentialRows}
                  />
                  <PrimeList
                    title={strings.table.nonEssentialTitle}
                    items={computed.nonEssentialRows}
                  />
                </div>
              </div>

              <NonEssentialTable
                remainingTerms={computed.remainingTerms}
                nonEssentialRows={computed.nonEssentialRows}
                combos={computed.combos}
                selectedCombo={selectedCombo}
                onSelectCombo={setSelectedCombo}
              />
            </section>

            <section className="flex flex-col gap-6">
              <SectionHeader title={strings.sectionTitles.step7} />
              <InfoDetails title={strings.infoTitle}>
                <p>{strings.steps.step7a}</p>
                <p>{strings.steps.step7b}</p>
              </InfoDetails>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-zinc-700">
                    {strings.selectedTitle}
                  </h3>
                  <SelectedList items={selectedRows} />
                </div>
                <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-zinc-700">
                    {strings.simplificationTitle}
                  </h3>
                  <SimplificationPanel
                    selectedRows={selectedRows}
                    variableCount={computed.variableCount}
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 text-sm text-zinc-600 shadow-sm">
          <CopyrightNote
            source="Tutorialspoint"
            author="Kendall Tames"
            repoUrl="https://github.com/KTames/Quine-McCluskey"
          />
        </section>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <I18nProvider>
      <HomeContent />
    </I18nProvider>
  );
}
