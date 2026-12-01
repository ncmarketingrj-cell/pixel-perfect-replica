import { COMPLETION_CONFIG } from "@/config/completion";
import { CRM_CONFIG } from "@/config/platform";
import type { QuizSegmentationSummary } from "./types";

/**
 * Constrói mensagem contextualizada para WhatsApp utilizando exclusivamente
 * os dados categóricos necessários ao atendimento comercial (sem e-mail,
 * Instagram, telefone do visitante, UTMs ou identificadores internos).
 */
export function buildQualifiedWhatsAppMessage(
  segmentation: QuizSegmentationSummary
): string {
  const consultant = COMPLETION_CONFIG.consultantName;
  const lines = [
    `Olá, ${consultant}! Conheci o ${CRM_CONFIG.productName} pelo site e concluí a qualificação comercial.`,
    "",
    `Gostaria de solicitar meus ${CRM_CONFIG.trialDays} dias gratuitos para experimentar o CRM com inteligência artificial na minha loja.`,
    "",
    "Meu perfil:",
    `- Função: ${segmentation.roleLabel}.`,
    `- Vendas mensais: ${segmentation.monthlySalesLabel}.`,
    `- Estoque: ${segmentation.inventorySizeLabel}.`,
    `- Principal desafio: ${segmentation.challengeLabel}`,
    "",
    "Como podemos começar?",
  ];
  return lines.join("\n");
}

/**
 * Gera a URL oficial do WhatsApp reutilizando CRM_CONFIG.officialWhatsAppNumber.
 * Na Fase 04B é usada apenas para inspeção local em homologação.
 */
export function buildQualifiedWhatsAppUrl(
  segmentation: QuizSegmentationSummary
): string {
  const message = buildQualifiedWhatsAppMessage(segmentation);
  const encoded = encodeURIComponent(message).replace(/!/g, "%21");
  return `https://wa.me/${CRM_CONFIG.officialWhatsAppNumber}?text=${encoded}`;
}
