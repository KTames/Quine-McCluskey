"use client";

import { useI18n } from "../lib/i18n";

type InputCardProps = {
  input: string;
  onChange: (value: string) => void;
  invalid: string[];
};

export default function InputCard({ input, onChange, invalid }: InputCardProps) {
  const { strings } = useI18n();
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <label className="flex flex-1 flex-col gap-2 text-sm font-medium text-zinc-700">
          {strings.inputLabel}
          <span className="text-xs font-normal text-zinc-500">
            {strings.inputHint}
          </span>
          <input
            value={input}
            onChange={(event) => onChange(event.target.value)}
            placeholder={strings.inputPlaceholder}
            className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 shadow-sm outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
          />
        </label>
      </div>
      {invalid.length > 0 ? (
        <p className="mt-3 text-sm text-rose-600">
          {strings.invalidPrefix} {invalid.join(", ")}
        </p>
      ) : null}
    </section>
  );
}
