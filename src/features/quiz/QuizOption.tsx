import { Check } from "lucide-react";

interface QuizOptionProps {
  id: string;
  label: string;
  index: number;
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export function QuizOption({
  id,
  label,
  index,
  selected,
  disabled = false,
  onSelect,
}: QuizOptionProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={disabled}
      data-option-id={id}
      onClick={onSelect}
      className={`group flex min-h-[54px] w-full items-center justify-between gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c0c0f] disabled:cursor-wait ${
        selected
          ? "border-[var(--border-accent)] bg-primary/14 text-white shadow-[0_0_0_1px_rgba(239,64,69,0.28)]"
          : "border-white/10 bg-[#121216] text-[var(--text-secondary)] hover:border-white/24 hover:bg-[#16161b] hover:text-white"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-semibold transition-colors ${
            selected
              ? "border-primary/60 bg-[var(--primary-cta)] text-white"
              : "border-white/12 bg-[#18181e] text-[var(--text-muted)] group-hover:border-white/25 group-hover:text-white"
          }`}
        >
          {String.fromCharCode(65 + index)}
        </span>
        <span className="font-sans text-sm sm:text-[15px] font-medium leading-snug">
          {label}
        </span>
      </div>

      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
          selected
            ? "border-primary bg-primary text-white"
            : "border-white/20 bg-transparent"
        }`}
      >
        {selected && <Check className="h-3 w-3 stroke-[3]" />}
      </span>
    </button>
  );
}
