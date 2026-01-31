import type { ReactNode } from "react";

type InfoDetailsProps = {
  title: string;
  children: ReactNode;
};

export default function InfoDetails({ title, children }: InfoDetailsProps) {
  return (
    <details className="rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-zinc-600 shadow-sm">
      <summary className="cursor-pointer text-xs uppercase tracking-[0.2em] text-zinc-500">
        {title}
      </summary>
      <div className="mt-4 space-y-2">{children}</div>
    </details>
  );
}
