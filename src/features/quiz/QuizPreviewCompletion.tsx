import { ArrowLeft, CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import type {
  QuizOrigin,
  QuizSegmentationSummary,
  QuizSubmissionResult,
} from "./types";

interface QuizPreviewCompletionProps {
  segmentation: QuizSegmentationSummary;
  submissionResult: QuizSubmissionResult;
  origin: QuizOrigin;
  onRestart: () => void;
}

/**
 * Tela provisória exclusivamente demonstrativa da Fase 04A.
 * A página comercial definitiva de conclusão (isca, Kiwify e WhatsApp Renata) pertence à Fase 04B.
 */
export function QuizPreviewCompletion({
  segmentation,
  submissionResult,
  origin,
  onRestart,
}: QuizPreviewCompletionProps) {
  return (
    <div className="nc-tab-enter space-y-6">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-primary/15 text-primary">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-primary font-semibold">
            <span>Conclusão Demonstrativa · {submissionResult.referenceId}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Simulação de qualificação concluída.
          </h2>
          <p className="mt-1.5 font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
            {submissionResult.message}
          </p>
        </div>
      </div>

      {/* Resumo objetivo das 4 respostas categóricas */}
      <div className="rounded-xl border border-white/10 bg-[#101014] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] text-[var(--text-muted)]">
          <span>Resumo Categórico Informado</span>
          <span>Origem: {origin}</span>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2 text-xs sm:text-[13px]">
          <div className="rounded-lg border border-white/8 bg-[#141418] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Função na loja
            </dt>
            <dd className="mt-1 font-medium text-white">{segmentation.roleLabel}</dd>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#141418] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Vendas mensais
            </dt>
            <dd className="mt-1 font-medium text-white">
              {segmentation.monthlySalesLabel}
            </dd>
          </div>
          <div className="rounded-lg border border-white/8 bg-[#141418] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              Estoque atual
            </dt>
            <dd className="mt-1 font-medium text-white">
              {segmentation.inventorySizeLabel}
            </dd>
          </div>
          <div className="rounded-lg border border-[var(--border-accent)] bg-[#161418] p-3">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-primary">
              Principal dificuldade declarada
            </dt>
            <dd className="mt-1 font-medium text-white">
              {segmentation.challengeLabel}
            </dd>
          </div>
        </dl>

        <div className="rounded-lg border border-white/8 bg-[#0c0c10] p-3.5 text-xs text-[var(--text-secondary)] leading-relaxed">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-primary font-semibold mb-1">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Direcionamento contextual preparado</span>
          </div>
          <p>{segmentation.practicalRecommendation}</p>
        </div>
      </div>

      {/* Aviso explícito de escopo da Fase 04B */}
      <div className="rounded-xl border border-white/10 bg-[#121216] p-4 text-xs text-[var(--text-muted)] leading-relaxed">
        Esta tela valida exclusivamente a navegação e a arquitetura do motor do quiz (Fase 04A). A página comercial definitiva de conclusão — com entrega do material gratuito e direcionamento comercial — será implementada na Fase 04B.
      </div>

      {/* Ações de retorno e reinício */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <a
          href="/?preview=nc2"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--primary-cta)] px-6 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.04em] text-white btn-interaction hover:bg-[var(--primary-cta-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>Voltar para a landing de preview</span>
        </a>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/14 bg-white/5 px-5 font-sans text-xs sm:text-sm font-semibold text-white btn-interaction hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Reiniciar simulação</span>
        </button>
      </div>
    </div>
  );
}
