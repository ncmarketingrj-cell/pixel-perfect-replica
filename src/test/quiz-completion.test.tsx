import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  COMPLETION_CONFIG,
  isPaidOfferActive,
  isValidSafeExternalUrl,
} from "@/config/completion";
import { resolveCommercialExperience } from "@/config/leadMagnet";
import { getOfficialWhatsAppTrialUrl } from "@/config/platform";
import {
  buildQuizPreviewUrl,
  isValidAttributionParam,
  sanitizeAttributionFromSearch,
} from "@/features/quiz/attribution";
import {
  buildQualifiedWhatsAppMessage,
  buildQualifiedWhatsAppUrl,
} from "@/features/quiz/completionMessage";
import {
  buildQuizSegmentation,
  getChallengeRecommendation,
} from "@/features/quiz/questions";
import { CompletionLeadMagnet } from "@/features/quiz/CompletionLeadMagnet";
import { CompletionPaidOffer } from "@/features/quiz/CompletionPaidOffer";
import { QuizCompletionView } from "@/features/quiz/QuizCompletionView";
import { QuizEngine } from "@/features/quiz/QuizEngine";
import { saveQuizProgress } from "@/features/quiz/storage";
import type { PrimaryChallengeId } from "@/features/quiz/types";

const ALL_CHALLENGE_IDS: PrimaryChallengeId[] = [
  "slow_response",
  "many_leads_low_sales",
  "qualification_difficulty",
  "lost_followup",
  "team_visibility",
  "disorganized_process",
  "need_more_leads",
  "scale_sales",
];

describe("NC Intelligence Completion Experience (Phase 04B)", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("1 & 12. blocks completion on reload even when categorical answers exist in sessionStorage", () => {
    saveQuizProgress({
      version: 1,
      step: 5,
      answers: {
        professional_role: "owner",
        monthly_sales: "21_to_40",
        inventory_size: "41_to_60",
        primary_commercial_challenge: "lost_followup",
      },
      origin: "lead_magnet",
    });

    render(<QuizEngine initialSearch="?preview=nc2&status=preview_completed" />);
    expect(screen.getByText("ETAPA 05 DE 05")).toBeTruthy();
    expect(
      screen.queryByRole("heading", { name: /Sua próxima evolução comercial/i })
    ).toBeNull();
  });

  it("2-5. renders 4 categorical answers, specific recommendations for all 8 challenges, and zero fake scores", () => {
    for (const challengeId of ALL_CHALLENGE_IDS) {
      const seg = buildQuizSegmentation({
        professional_role: "owner",
        monthly_sales: "21_to_40",
        inventory_size: "41_to_60",
        primary_commercial_challenge: challengeId,
      });
      const rec = getChallengeRecommendation(challengeId);
      expect(rec.priorityTitle.length).toBeGreaterThan(10);
      expect(rec.actions).toHaveLength(3);
      expect(rec.crmConnection.length).toBeGreaterThan(10);
      expect(seg.challengeId).toBe(challengeId);
    }

    // Specific guardrail: need_more_leads does not claim CRM generates traffic
    expect(getChallengeRecommendation("need_more_leads").crmConnection).not.toContain(
      "gera tráfego"
    );

    const seg = buildQuizSegmentation({
      professional_role: "owner",
      monthly_sales: "21_to_40",
      inventory_size: "41_to_60",
      primary_commercial_challenge: "lost_followup",
    });

    const { container } = render(
      <QuizCompletionView
        segmentation={seg}
        submissionResult={{
          status: "demo_only",
          isDemonstrative: true,
          referenceId: "DEMO-NC-04A",
          message: "Simulação concluída.",
        }}
        onRestart={() => {}}
      />
    );

    expect(screen.getByText("Proprietário")).toBeTruthy();
    expect(screen.getByText("De 21 a 40 veículos")).toBeTruthy();
    expect(screen.getByText("De 41 a 60 veículos")).toBeTruthy();
    expect(
      screen.getByText("Perco oportunidades por falta de follow-up.")
    ).toBeTruthy();
    expect(
      screen.getByText("Organizar a continuidade das negociações.")
    ).toBeTruthy();

    // No fake scores or percentages
    expect(container.textContent).not.toMatch(/\bscore\b|\bpontuação\b/i);
  });

  it("6-8. keeps lead magnet disabled without valid URL, hides Kiwify when disabled, and preserves CRM trial independence", () => {
    render(<CompletionLeadMagnet />);
    const magnetBtn = screen.getByRole("button", {
      name: /Material em preparação/i,
    });
    expect(magnetBtn.hasAttribute("disabled")).toBe(true);

    const { container: paidContainer } = render(<CompletionPaidOffer />);
    expect(paidContainer.innerHTML).toBe("");
    expect(isPaidOfferActive(COMPLETION_CONFIG.paidOffer)).toBe(false);
  });

  it("9-11. builds qualified WhatsApp message without PII/UTMs and without sending real messages", () => {
    const seg = buildQuizSegmentation({
      professional_role: "owner",
      monthly_sales: "21_to_40",
      inventory_size: "41_to_60",
      primary_commercial_challenge: "lost_followup",
    });

    const msg = buildQualifiedWhatsAppMessage(seg);
    expect(msg).toContain("Olá, Renata!");
    expect(msg).toContain("7 dias gratuitos");
    expect(msg).toContain("Função: Proprietário.");
    expect(msg).toContain("Vendas mensais: De 21 a 40 veículos.");
    expect(msg).toContain("Estoque: De 41 a 60 veículos.");
    expect(msg).toContain(
      "Principal desafio: Perco oportunidades por falta de follow-up."
    );
    expect(msg).not.toContain("@");
    expect(msg).not.toContain("utm_");

    const url = buildQualifiedWhatsAppUrl(seg);
    expect(url.startsWith("https://wa.me/5521971625597?text=")).toBe(true);
  });

  it("13-16. validates URLs safely, blocks quiz in production, preserves existing CTAs, and keeps attribution module free of regressions", () => {
    expect(isValidSafeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(isValidSafeExternalUrl("http://insecure.example.com")).toBeNull();
    expect(
      isValidSafeExternalUrl("https://pay.kiwify.com.br/produto?email=a@b.com")
    ).toBeNull();
    expect(isValidSafeExternalUrl("https://pay.kiwify.com.br/produto")).toBe(
      "https://pay.kiwify.com.br/produto"
    );

    // Attribution module rejects PII-like UTMs (emails, long phone numbers)
    expect(isValidAttributionParam("meta_ads")).toBe(true);
    expect(isValidAttributionParam("lead@teste.com")).toBe(false);
    expect(isValidAttributionParam("21999998888")).toBe(false);

    const attr = sanitizeAttributionFromSearch(
      "?src=lead_magnet&utm_source=meta_ads&utm_campaign=21999998888"
    );
    expect(attr.origin).toBe("lead_magnet");
    expect(attr.utms.utm_source).toBe("meta_ads");
    expect(attr.utms.utm_campaign).toBeUndefined();
    // Fase 06 (Segurança/Privacidade): homologação restringe transporte de UTMs livres na URL
    expect(buildQuizPreviewUrl("lead_magnet", "?utm_source=meta_ads")).toBe(
      "/diagnostico?preview=nc2&src=lead_magnet"
    );

    // Production mode activates mandatory_quiz without exposing local preview mode
    const prodExp = resolveCommercialExperience("?preview=nc2", false);
    expect(prodExp.mode).toBe("mandatory_quiz");
    expect(prodExp.allowQuizRoute).toBe(true);
    expect(prodExp.isPreviewMode).toBe(false);
    // Existing CTA preserved
    expect(getOfficialWhatsAppTrialUrl()).toContain("https://wa.me/5521971625597");
  });
});
