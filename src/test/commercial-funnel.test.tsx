import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  MANDATORY_QUIZ_READINESS,
  resolveCommercialExperience,
} from "@/config/leadMagnet";
import {
  TrialCtaButton,
  TrialProvider,
  resolveCommercialCtaTarget,
} from "@/components/landing/TrialModal";
import { LeadMagnetSection } from "@/components/landing/LeadMagnetSection";
import { trackEvent, type CtaPosition } from "@/lib/analytics";

const NINE_COMMERCIAL_POSITIONS: CtaPosition[] = [
  "header",
  "header_mobile",
  "hero",
  "vsl",
  "features",
  "ai_section",
  "lead_magnet",
  "final",
  "footer",
];

describe("Phase 05 — Commercial Funnel Orchestration & Anti-Bypass", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("1. routes all 9 commercial CTAs to /diagnostico?src=<origin> in mandatory_quiz and /diagnostico?preview=nc2&src=<origin> in local_preview", () => {
    const prodExp = resolveCommercialExperience("", false);
    const previewExp = resolveCommercialExperience("?preview=nc2", true);

    expect(prodExp.mode).toBe("mandatory_quiz");
    expect(prodExp.enableQuizRedirect).toBe(true);
    expect(previewExp.enableQuizRedirect).toBe(true);
    expect(MANDATORY_QUIZ_READINESS.activateMandatoryQuiz).toBe(true);

    for (const pos of NINE_COMMERCIAL_POSITIONS) {
      const prodTarget = resolveCommercialCtaTarget(pos, prodExp, "");
      expect(prodTarget.kind).toBe("internal_quiz");
      expect(prodTarget.href).toBe(`/diagnostico?src=${pos}`);

      const previewTarget = resolveCommercialCtaTarget(pos, previewExp, "");
      expect(previewTarget.kind).toBe("internal_quiz");
      expect(previewTarget.href).toBe(`/diagnostico?preview=nc2&src=${pos}`);
    }
  });

  it("2. prevents external WhatsApp links in TrialCtaButton and LeadMagnetSection under local_preview", () => {
    const previewExp = resolveCommercialExperience("?preview=nc2", true);
    const navigateSpy = vi.fn();

    const { container } = render(
      <TrialProvider experience={previewExp} onNavigateInternal={navigateSpy}>
        {NINE_COMMERCIAL_POSITIONS.map((pos) => (
          <TrialCtaButton key={pos} position={pos} label={`CTA-${pos}`} />
        ))}
        <LeadMagnetSection isPreviewMode />
      </TrialProvider>
    );

    expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);
    expect(container.querySelectorAll('a[href*="api.whatsapp.com"]')).toHaveLength(0);
    expect(container.querySelectorAll('a[href^="whatsapp:"]')).toHaveLength(0);

    // Clicking a CTA triggers TanStack Router callback instead of window.open
    const heroBtn = screen.getByText("CTA-hero").closest("a");
    expect(heroBtn).toBeTruthy();
    if (heroBtn) fireEvent.click(heroBtn);
    expect(navigateSpy).toHaveBeenCalledWith("/diagnostico?preview=nc2&src=hero");
  });

  it("3. suppresses external GA4/Meta Pixel dispatch when trackEvent runs in demonstrative mode", () => {
    const gtagSpy = vi.fn();
    const fbqSpy = vi.fn();
    window.gtag = gtagSpy;
    window.fbq = fbqSpy;
    window.dataLayer = [];

    trackEvent(
      "click_trial_cta",
      { position: "hero" },
      { isDemonstrative: true }
    );
    expect(gtagSpy).not.toHaveBeenCalled();
    expect(fbqSpy).not.toHaveBeenCalled();
    expect(window.dataLayer).toHaveLength(0);

    // Real current_live event still dispatches normally
    trackEvent("click_trial_cta", { position: "hero" }, { isDemonstrative: false });
    expect(gtagSpy).toHaveBeenCalledTimes(1);
    expect(fbqSpy).toHaveBeenCalledTimes(1);
  });
});
