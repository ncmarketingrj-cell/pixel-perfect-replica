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
import { TrialProvider } from "@/components/landing/TrialModal";

describe("Lead Magnet & Dual-Benefit Configuration", () => {
  it("activates mandatory_quiz in production without exposing local_preview badges even if preview query param is present", () => {
    const prodState = resolveCommercialExperience("?preview=nc2", false);
    expect(prodState.mode).toBe("mandatory_quiz");
    expect(prodState.isPreviewMode).toBe(false);
    expect(prodState.showLeadMagnetSection).toBe(true);
    expect(prodState.showDualBenefit).toBe(true);
    expect(prodState.showFutureQuizMicrocopy).toBe(true);
    expect(prodState.showFutureFaqItems).toBe(true);
  });

  it("activates mandatory_quiz in dev by default when preview param is absent", () => {
    const defaultDevState = resolveCommercialExperience("", true);
    expect(defaultDevState.mode).toBe("mandatory_quiz");
    expect(defaultDevState.isPreviewMode).toBe(false);
    expect(defaultDevState.showLeadMagnetSection).toBe(true);
    expect(defaultDevState.showDualBenefit).toBe(true);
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

  it("renders LeadMagnetSection with disabled CTA outside preview and /diagnostico link in preview (zero wa.me bypasses)", () => {
    const { container: nonPreview } = render(<LeadMagnetSection isPreviewMode={false} />);
    expect(nonPreview.querySelectorAll("a")).toHaveLength(0);
    const disabledBtn = screen.getByRole("button", {
      name: /QUERO LIBERAR MEUS BENEFÍCIOS/i,
    });
    expect(disabledBtn.hasAttribute("disabled")).toBe(true);

    const previewExp = resolveCommercialExperience("?preview=nc2", true);
    const { container: preview } = render(
      <TrialProvider experience={previewExp}>
        <LeadMagnetSection isPreviewMode />
      </TrialProvider>
    );
    expect(preview.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
    const previewLink = preview.querySelector('a[href*="/diagnostico"]');
    expect(previewLink?.getAttribute("href")).toContain("preview=nc2");
    expect(previewLink?.getAttribute("href")).toContain("src=lead_magnet");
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
