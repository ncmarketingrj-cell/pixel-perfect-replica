import { Compass, Sparkles } from "lucide-react";
import { DUAL_BENEFIT_CONFIG } from "@/config/leadMagnet";

interface DualBenefitSummaryProps {
  className?: string;
}

/**
 * Composição leve e reutilizável do duplo benefício, desacoplada de TrialModal
 * para manter o code-splitting enxuto entre a landing (/) e o quiz (/diagnostico).
 */
export function DualBenefitSummary({ className = "" }: DualBenefitSummaryProps) {
  return (
    <div
      className={`grid gap-3 sm:grid-cols-2 text-left ${className}`}
      aria-label="Resumo dos benefícios"
    >
      <div className="rounded-xl border border-[var(--border-accent)] bg-[#141418] p-4 transition-colors duration-200 hover:border-primary/50">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-primary font-semibold">
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>Benefício Principal</span>
        </div>
        <h4 className="mt-1.5 font-display text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {DUAL_BENEFIT_CONFIG.primaryTitle}
        </h4>
        <p className="mt-1 font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
          {DUAL_BENEFIT_CONFIG.primaryDetail}
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#101013] p-4 transition-colors duration-200 hover:border-white/20">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--text-muted)] font-semibold">
          <Compass className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>Incentivo Complementar</span>
        </div>
        <h4 className="mt-1.5 font-display text-sm sm:text-[15px] font-semibold text-white leading-snug">
          {DUAL_BENEFIT_CONFIG.complementaryTitle}
        </h4>
        <p className="mt-1 font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
          {DUAL_BENEFIT_CONFIG.complementaryDetail}
        </p>
      </div>
    </div>
  );
}
