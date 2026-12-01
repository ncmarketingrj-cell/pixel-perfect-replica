import type { QuizStatus, QuizStepNumber } from "./types";

interface QuizProgressProps {
  currentStep: QuizStepNumber;
  answeredCount: number;
  status: QuizStatus;
}

const TOTAL_STEPS = 5;

export function QuizProgress({
  currentStep,
  answeredCount,
  status,
}: QuizProgressProps) {
  const isCompleted = status === "preview_completed";
  const progressValue = isCompleted ? TOTAL_STEPS : currentStep;
  const progressPercent = (progressValue / TOTAL_STEPS) * 100;

  return (
    <div className="w-full space-y-2.5">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em]">
        <span className="text-white/90 font-semibold">
          {isCompleted
            ? "SIMULAÇÃO CONCLUÍDA"
            : `ETAPA 0${currentStep} DE 0${TOTAL_STEPS}`}
        </span>
        <span className="text-[var(--text-muted)] tabular-nums">
          {isCompleted ? "100%" : `${Math.round(progressPercent)}%`}
        </span>
      </div>

      {/* Barra de progresso real e acessível (sem aceleração artificial) */}
      <div
        role="progressbar"
        aria-label="Progresso da qualificação comercial"
        aria-valuemin={0}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={progressValue}
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Indicadores discretos de etapas (atual, respondidas, pendentes) */}
      <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
        {([1, 2, 3, 4, 5] as const).map((stepNum) => {
          const isCurrent = !isCompleted && stepNum === currentStep;
          const isDone = isCompleted || stepNum <= answeredCount;
          return (
            <div
              key={stepNum}
              className={`h-1 rounded-full transition-colors duration-200 ${
                isCurrent
                  ? "bg-primary"
                  : isDone
                    ? "bg-white/40"
                    : "bg-white/10"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
