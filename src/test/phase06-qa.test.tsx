import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  COMPLETION_CONFIG,
  isPaidOfferActive,
  isValidSafeExternalUrl,
} from "@/config/completion";
import {
  LEAD_MAGNET_CONFIG,
  MANDATORY_QUIZ_READINESS,
  resolveCommercialExperience,
} from "@/config/leadMagnet";
import {
  buildQuizPreviewUrl,
  sanitizeAttributionFromSearch,
} from "@/features/quiz/attribution";
import { CompletionCrmTrial } from "@/features/quiz/CompletionCrmTrial";
import { CompletionLeadMagnet } from "@/features/quiz/CompletionLeadMagnet";
import { CompletionPaidOffer } from "@/features/quiz/CompletionPaidOffer";
import { QuizEngine } from "@/features/quiz/QuizEngine";
import { buildQuizSegmentation } from "@/features/quiz/questions";
import { contactStepSchema } from "@/features/quiz/schemas";
import {
  QUIZ_STORAGE_KEY,
  loadQuizProgress,
  saveQuizProgress,
} from "@/features/quiz/storage";
import { trackEvent } from "@/lib/analytics";

describe("Phase 06 — Final QA, Functional WhatsApp Simulation & Negative Matrix", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
  });

  it("Section 19: functional WhatsApp simulation opens local inspection panel with zero external dispatch", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const gtagSpy = vi.fn();
    const fbqSpy = vi.fn();
    window.gtag = gtagSpy;
    window.fbq = fbqSpy;
    window.dataLayer = [];

    const seg = buildQuizSegmentation({
      professional_role: "owner",
      monthly_sales: "21_to_40",
      inventory_size: "41_to_60",
      primary_commercial_challenge: "slow_response",
    });

    const { container } = render(
      <CompletionCrmTrial segmentation={seg} isHomologation />
    );

    const cta = screen.getByTestId("completion-crm-trial-cta");
    expect(cta.hasAttribute("disabled")).toBe(false);
    expect(cta.tagName).toBe("BUTTON");
    expect(container.querySelectorAll('a[href*="wa.me"]')).toHaveLength(0);

    fireEvent.click(cta);

    const panel = screen.getByTestId("whatsapp-simulation-panel");
    expect(panel.textContent).toContain("Simulação de homologação — sem envio externo");
    expect(panel.textContent).toContain("Olá, Renata!");
    expect(panel.textContent).toContain("Proprietário");
    expect(panel.textContent).toContain("nenhuma mensagem foi enviada");
    expect(openSpy).not.toHaveBeenCalled();
    expect(gtagSpy).not.toHaveBeenCalled();
    expect(fbqSpy).not.toHaveBeenCalled();
    expect(window.dataLayer).toHaveLength(0);

    openSpy.mockRestore();
  });

  it("production mode (isHomologation=false) renders direct contextualized WhatsApp link to Renata", () => {
    const seg = buildQuizSegmentation({
      professional_role: "owner",
      monthly_sales: "21_to_40",
      inventory_size: "41_to_60",
      primary_commercial_challenge: "lost_followup",
    });

    render(<CompletionCrmTrial segmentation={seg} isHomologation={false} />);

    const cta = screen.getByTestId("completion-crm-trial-cta");
    expect(cta.tagName).toBe("A");
    expect(cta.getAttribute("href")).toContain("https://wa.me/5521971625597?text=");
    expect(cta.getAttribute("target")).toBe("_blank");
    expect(screen.queryByTestId("whatsapp-simulation-panel")).toBeNull();
  });

  it("Section 22 (1-6): blocks completion via querystring, invalid storage, incompatible storage version, and reload", () => {
    // 1. Direct access without answers starts at step 1
    const { unmount } = render(<QuizEngine initialSearch="?preview=nc2" />);
    expect(screen.getByText("ETAPA 01 DE 05")).toBeTruthy();
    expect(screen.queryByTestId("whatsapp-simulation-panel")).toBeNull();
    unmount();

    // 2. Querystring cannot unlock completion
    const { unmount: unmount2 } = render(
      <QuizEngine initialSearch="?preview=nc2&completed=true&step=6&status=preview_completed" />
    );
    expect(screen.getByText("ETAPA 01 DE 05")).toBeTruthy();
    unmount2();

    // 3. Invalid JSON storage is discarded safely
    window.sessionStorage.setItem(QUIZ_STORAGE_KEY, "{not-valid-json");
    expect(loadQuizProgress()).toBeNull();

    // 4. Incompatible storage version is rejected and cleared
    window.sessionStorage.setItem(
      QUIZ_STORAGE_KEY,
      JSON.stringify({ version: 99, step: 4, answers: {}, origin: "hero" })
    );
    expect(loadQuizProgress()).toBeNull();
    expect(window.sessionStorage.getItem(QUIZ_STORAGE_KEY)).toBeNull();

    // 5 & 6. Reload during contact restores step 5 without personal data and never jumps to completion
    saveQuizProgress({
      version: 1,
      step: 5,
      answers: {
        professional_role: "owner",
        monthly_sales: "11_to_20",
        inventory_size: "21_to_40",
        primary_commercial_challenge: "lost_followup",
      },
      origin: "vsl",
    });
    const { unmount: unmount3 } = render(<QuizEngine initialSearch="?preview=nc2" />);
    expect(screen.getByText("ETAPA 05 DE 05")).toBeTruthy();
    expect((screen.getByLabelText(/Nome completo/i) as HTMLInputElement).value).toBe("");
    expect(screen.queryByRole("heading", { name: /Sua próxima evolução comercial/i })).toBeNull();
    unmount3();
  });

  it("Section 22 (7-16): enforces duplicate click guard, Zod validation, origin/UTM sanitization, prod preview block, magnet/Kiwify guards & demo analytics suppression", () => {
    // 7. Duplicate clicks on option do not skip two steps
    const { unmount } = render(
      <QuizEngine initialSearch="?preview=nc2" autoAdvanceDelayMs={50} />
    );
    const ownerBtn = screen.getByText("Proprietário").closest("button")!;
    fireEvent.click(ownerBtn);
    fireEvent.click(ownerBtn);
    expect(screen.getByText("ETAPA 01 DE 05")).toBeTruthy();
    unmount();

    // 8. Missing mandatory contact fields rejected
    expect(
      contactStepSchema.safeParse({ fullName: "", storeName: "", whatsapp: "" }).success
    ).toBe(false);

    // 9. Invalid optional fields rejected
    expect(
      contactStepSchema.safeParse({
        fullName: "Carlos Exemplo",
        storeName: "Auto Prime",
        whatsapp: "(21) 99000-0000",
        email: "email-invalido",
      }).success
    ).toBe(false);

    // 10. Unknown commercial origin falls back to direct
    expect(sanitizeAttributionFromSearch("?src=unknown_inject").origin).toBe("direct");

    // 11. Malformed / PII-like UTMs stripped; preview URL strips free UTMs
    const badAttr = sanitizeAttributionFromSearch(
      "?utm_source=<script>&utm_campaign=user@mail.com&utm_medium=21999998888"
    );
    expect(Object.keys(badAttr.utms)).toHaveLength(0);
    expect(buildQuizPreviewUrl("hero", "?utm_source=meta_ads")).toBe(
      "/diagnostico?preview=nc2&src=hero"
    );

    // 12. Attempt to activate local_preview in production (!isDev) never sets isPreviewMode
    const prodExp = resolveCommercialExperience("?preview=nc2", false);
    expect(prodExp.mode).toBe("mandatory_quiz");
    expect(prodExp.isPreviewMode).toBe(false);
    expect(prodExp.allowQuizRoute).toBe(true);
    expect(prodExp.enableQuizRedirect).toBe(true);
    expect(MANDATORY_QUIZ_READINESS.activateMandatoryQuiz).toBe(true);

    // 13. Lead magnet stays disabled without valid accessUrl
    expect(LEAD_MAGNET_CONFIG.accessUrl).toBeNull();
    const { unmount: unmountMagnet } = render(<CompletionLeadMagnet />);
    expect(
      screen.getByRole("button", { name: /Material em preparação/i }).hasAttribute("disabled")
    ).toBe(true);
    unmountMagnet();

    // 14. Incomplete/insecure Kiwify config stays hidden
    expect(isPaidOfferActive(COMPLETION_CONFIG.paidOffer)).toBe(false);
    expect(
      isPaidOfferActive({
        ...COMPLETION_CONFIG.paidOffer,
        enabled: true,
        checkoutUrl: "javascript:alert(1)",
      })
    ).toBe(false);
    const { container: paidC } = render(<CompletionPaidOffer />);
    expect(paidC.innerHTML).toBe("");

    // 15. Cannot access WhatsApp completion action without completing quiz
    const { unmount: unmountNoWa } = render(<QuizEngine initialSearch="?preview=nc2" />);
    expect(screen.queryByTestId("completion-crm-trial-cta")).toBeNull();
    unmountNoWa();

    // 16. Demonstrative analytics events never transmit to external pixels
    const gtagSpy = vi.fn();
    const fbqSpy = vi.fn();
    window.gtag = gtagSpy;
    window.fbq = fbqSpy;
    window.dataLayer = [];
    trackEvent("quiz_complete", { challenge: "lost_followup" }, { isDemonstrative: true });
    expect(gtagSpy).not.toHaveBeenCalled();
    expect(fbqSpy).not.toHaveBeenCalled();
    expect(window.dataLayer).toHaveLength(0);
  });
});
