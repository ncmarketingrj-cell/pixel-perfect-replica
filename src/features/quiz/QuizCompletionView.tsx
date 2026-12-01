import { ArrowLeft, CheckCircle2, RotateCcw } from "lucide-react";
import { CompletionProfileSummary } from "./CompletionProfileSummary";
import { CompletionRecommendation } from "./CompletionRecommendation";
import { CompletionLeadMagnet } from "./CompletionLeadMagnet";
import { CompletionPaidOffer } from "./CompletionPaidOffer";
import { CompletionCrmTrial } from "./CompletionCrmTrial";
import type { QuizSegmentationSummary, QuizSubmissionResult } from "./types";

interface QuizCompletionViewProps {
  segmentation: QuizSegmentationSummary;
  submissionResult: QuizSubmissionResult;
  isHomologation?: boolean;
  onRestart: () => void;
}

/**
 * Experiência modular definitiva de conclusão do quiz (/diagnostico).
 * Ordem natural: Confirmação -> Perfil -> Recomendação -> Isca -> Kiwify (se ativa) -> Oferta Principal NC CRM.
 */
export function QuizCompletionView({
  segmentation,
  submissionResult,
  isHomologation = true,
  onRestart,
}: QuizCompletionViewProps) {
  return (
    <div className="nc-tab-enter space-y-6">
      {/* Cabeçalho de Conclusão */}
      <header className="space-y-3 pb-2 border-b border-white/8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-primary/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-white font-semibold">
          <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>
            {isHomologation
              ? `Simulação concluída · Homologação (${submissionResult.referenceId})`
              : "Qualificação concluída"}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-[1.12]">
          Sua próxima evolução comercial{" "}
          <span className="text-primary">começa agora.</span>
        </h1>

        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Com base nas informações que você respondeu, preparamos um direcionamento para ajudar sua operação comercial.
        </p>
      </header>

      {/* 2. Resumo contextualizado das 4 respostas categóricas */}
      <CompletionProfileSummary segmentation={segmentation} />

      {/* 3. Recomendação comercial personalizada (8 desafios) */}
      <CompletionRecommendation challengeId={segmentation.challengeId} />

      {/* 4. Módulo configurável de entrega da isca gratuita */}
      <CompletionLeadMagnet />

      {/* 5. Módulo independente Kiwify (oculto quando desativado) */}
      <CompletionPaidOffer />

      {/* 6. Seção principal de conversão do NC CRM (7 dias grátis + Renata) */}
      <CompletionCrmTrial segmentation={segmentation} isHomologation={isHomologation} />

      {/* Ações auxiliares */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-white/8">
        <a
          href={isHomologation ? "/?preview=nc2" : "/"}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-5 text-xs font-semibold text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          <span>
            {isHomologation ? "Voltar para a landing de preview" : "Voltar para a página inicial"}
          </span>
        </a>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-transparent px-5 text-xs font-semibold text-[var(--text-secondary)] hover:bg-white/6 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Reiniciar simulação</span>
        </button>
      </div>
    </div>
  );
}
