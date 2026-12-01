import { ArrowRight, CheckCircle2, Compass, Layers } from "lucide-react";
import { getChallengeRecommendation } from "./questions";
import type { PrimaryChallengeId } from "./types";

interface CompletionRecommendationProps {
  challengeId: PrimaryChallengeId | null;
}

export function CompletionRecommendation({
  challengeId,
}: CompletionRecommendationProps) {
  const rec = getChallengeRecommendation(challengeId);

  return (
    <section
      aria-labelledby="completion-rec-heading"
      className="rounded-2xl border border-white/10 bg-[#111115] p-5 sm:p-6 space-y-5"
    >
      <div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
          <Compass className="h-3.5 w-3.5 shrink-0" />
          <span>Orientação geral baseada nas suas respostas</span>
        </div>
        <h2
          id="completion-rec-heading"
          className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-white leading-snug"
        >
          {rec.priorityTitle}
        </h2>
        <p className="mt-2 font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
          {rec.context}
        </p>
      </div>

      {/* Ações práticas sugeridas */}
      <div className="space-y-2.5 border-t border-white/8 pt-4">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] font-semibold">
          Ações práticas recomendadas
        </h3>
        <ul className="space-y-2">
          {rec.actions.map((action) => (
            <li
              key={action}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed"
            >
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Relação com capacidades reais do NC CRM + Próximo passo */}
      <div className="grid gap-3 sm:grid-cols-2 border-t border-white/8 pt-4">
        <div className="rounded-xl border border-white/8 bg-[#0c0c10] p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary font-semibold">
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span>Como o NC CRM pode auxiliar</span>
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed">
            {rec.crmConnection}
          </p>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#0c0c10] p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] font-semibold">
            <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>Próximo passo sugerido</span>
          </div>
          <p className="font-sans text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
            {rec.nextStep}
          </p>
        </div>
      </div>
    </section>
  );
}
