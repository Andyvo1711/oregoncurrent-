import { formatEditionDate } from "@/lib/dates";

export function EditionBar() {
  const today = formatEditionDate(new Date());

  return (
    <div className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-2 gap-y-1 px-6 py-2 text-center text-[11px] font-medium uppercase tracking-widest text-text-secondary md:justify-between md:px-10">
        <span>{today}</span>
        <span className="hidden md:inline" aria-hidden="true">
          Portland, Oregon
        </span>
        <span className="hidden md:inline">Today&apos;s Edition</span>
      </div>
    </div>
  );
}
