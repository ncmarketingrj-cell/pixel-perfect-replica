import type { QuizSubmissionPayload, QuizSubmissionResult } from "./types";

/**
 * Contrato desacoplado para futura integração segura com backend.
 * Nesta fase (04A), nenhuma operação de rede ou persistência é executada.
 */
export interface LeadSubmissionPort {
  submit(payload: QuizSubmissionPayload): Promise<QuizSubmissionResult>;
}

export class DemoSubmissionAdapter implements LeadSubmissionPort {
  async submit(_payload: QuizSubmissionPayload): Promise<QuizSubmissionResult> {
    // Nenhuma operação de rede, nenhum log de PII e nenhuma persistência externa
    return {
      status: "demo_only",
      isDemonstrative: true,
      referenceId: "DEMO-NC-HOMOLOG",
      message:
        "Simulação concluída localmente em modo de homologação. Nenhum dado foi enviado ou armazenado.",
    };
  }
}

export const defaultQuizSubmissionAdapter: LeadSubmissionPort =
  new DemoSubmissionAdapter();
