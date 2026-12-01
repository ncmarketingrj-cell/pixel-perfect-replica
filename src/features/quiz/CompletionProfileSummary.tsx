import type { QuizSegmentationSummary } from "./types";

interface CompletionProfileSummaryProps {
  segmentation: QuizSegmentationSummary;
}

export function CompletionProfileSummary({
  segmentation,
}: CompletionProfileSummaryProps) {
  return (
    <section
      aria-labelledby="completion-profile-heading"
      className="rounded-2xl border border-white/10 bg-[#101014] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="completion-profile-heading"
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)] font-semibold"
        >
          Respostas declaradas na qualificação
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
          Perfil operacional
        </span>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2 text-xs sm:text-[13px]">
        <div className="rounded-xl border border-white/8 bg-[#141418] p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Função na loja
          </dt>
          <dd className="mt-1 font-display text-sm font-semibold text-white">
            {segmentation.roleLabel}
          </dd>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#141418] p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Vendas mensais
          </dt>
          <dd className="mt-1 font-display text-sm font-semibold text-white">
            {segmentation.monthlySalesLabel}
          </dd>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#141418] p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Estoque atual
          </dt>
          <dd className="mt-1 font-display text-sm font-semibold text-white">
            {segmentation.inventorySizeLabel}
          </dd>
        </div>

        <div className="rounded-xl border border-[var(--border-accent)] bg-[#161418] p-3.5">
          <dt className="font-mono text-[10px] uppercase tracking-wider text-primary">
            Principal dificuldade declarada
          </dt>
          <dd className="mt-1 font-display text-sm font-semibold text-white leading-snug">
            {segmentation.challengeLabel}
          </dd>
        </div>
      </dl>
    </section>
  );
}
