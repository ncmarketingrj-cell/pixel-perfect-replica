import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  FUTURE_QUIZ_FAQ_ITEMS,
  LEAD_MAGNET_CONFIG,
  resolveCommercialExperience,
} from "@/config/leadMagnet";
import {
  DualBenefitSummary,
  LeadMagnetSection,
} from "@/components/landing/LeadMagnetSection";

describe("Lead Magnet & Dual-Benefit Configuration", () => {
  it("keeps provisional modules disabled in production even if preview query param is present", () => {
    const prodState = resolveCommercialExperience("?preview=nc2", false);
    expect(prodState.mode).toBe("current_live");
    expect(prodState.showLeadMagnetSection).toBe(false);
    expect(prodState.showDualBenefit).toBe(false);
    expect(prodState.showFutureQuizMicrocopy).toBe(false);
    expect(prodState.showFutureFaqItems).toBe(false);
  });

  it("keeps provisional modules disabled in dev by default when preview param is absent", () => {
    const defaultDevState = resolveCommercialExperience("", true);
    expect(defaultDevState.mode).toBe("current_live");
    expect(defaultDevState.showLeadMagnetSection).toBe(false);
    expect(defaultDevState.showDualBenefit).toBe(false);
  });

  it("enables local_preview only in dev when ?preview=nc2 is explicitly passed", () => {
    const previewState = resolveCommercialExperience("?preview=nc2", true);
    expect(previewState.mode).toBe("local_preview");
    expect(previewState.showLeadMagnetSection).toBe(true);
    expect(previewState.showDualBenefit).toBe(true);
    expect(previewState.showFutureQuizMicrocopy).toBe(true);
    expect(previewState.showFutureFaqItems).toBe(true);
  });

  it("contains no fictitious download URLs or cover images while in preparation", () => {
    expect(LEAD_MAGNET_CONFIG.status).toBe("in_preparation");
    expect(LEAD_MAGNET_CONFIG.accessUrl).toBeNull();
    expect(LEAD_MAGNET_CONFIG.coverImageUrl).toBeNull();
    expect(FUTURE_QUIZ_FAQ_ITEMS).toHaveLength(3);
  });

  it("renders LeadMagnetSection without broken links or direct WhatsApp bypasses", () => {
    const { container } = render(<LeadMagnetSection isPreviewMode />);

    expect(
      screen.getByText(/Quantas oportunidades sua loja pode estar/i)
    ).toBeTruthy();
    expect(screen.getByText(/Benefício Principal/i)).toBeTruthy();
    expect(screen.getByText(/Incentivo Complementar/i)).toBeTruthy();

    // No <a> links pointing to wa.me or /diagnostico yet
    const links = container.querySelectorAll("a");
    expect(links).toHaveLength(0);

    const demoCta = screen.getByRole("button", {
      name: /QUERO LIBERAR MEUS BENEFÍCIOS/i,
    });
    expect(demoCta.hasAttribute("disabled")).toBe(true);
  });

  it("renders DualBenefitSummary with CRM priority above complementary material", () => {
    render(<DualBenefitSummary />);
    expect(
      screen.getByText(/7 dias gratuitos de NC CRM com inteligência artificial/i)
    ).toBeTruthy();
    expect(
      screen.getByText(/Material exclusivo de inteligência comercial automotiva/i)
    ).toBeTruthy();
  });
});
