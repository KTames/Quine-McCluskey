type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-2xl font-semibold text-zinc-900">{title}</h2>
      {subtitle ? (
        <span className="text-sm text-zinc-500">{subtitle}</span>
      ) : null}
    </div>
  );
}
