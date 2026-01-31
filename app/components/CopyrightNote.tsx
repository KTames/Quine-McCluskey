"use client";

import { useI18n } from "../lib/i18n";

type CopyrightNoteProps = {
  source: string;
  author: string;
  repoUrl: string;
};

export default function CopyrightNote({
  source,
  author,
  repoUrl,
}: CopyrightNoteProps) {
  const { strings } = useI18n();
  return (
    <div className="space-y-1 text-xs text-zinc-400">
      <p>
        {strings.stepsCopyrightLabel} © {source}
      </p>
      <p>
        {strings.pageCopyrightLabel} © {author}
        <span className="mx-2 text-zinc-300">•</span>
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-zinc-500 underline decoration-dotted underline-offset-4 transition hover:text-zinc-700"
        >
          GitHub
        </a>
      </p>
    </div>
  );
}
