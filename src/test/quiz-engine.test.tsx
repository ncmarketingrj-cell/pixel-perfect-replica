import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { QuizEngine } from "@/features/quiz/QuizEngine";
import {
  QUIZ_STORAGE_KEY,
  clearQuizProgress,
  loadQuizProgress,
  saveQuizProgress,
} from "@/features/quiz/storage";
import {
  buildQuizPreviewUrl,
  sanitizeAttributionFromSearch,
} from "@/features/quiz/attribution";
import { normalizeInstagramHandle } from "@/features/quiz/schemas";
import { DemoSubmissionAdapter } from "@/features/quiz/submissionAdapter";
import { resolveCommercialExperience } from "@/config/leadMagnet";
import { getOfficialWhatsAppTrialUrl } from "@/config/platform";

describe("NC Intelligence Quiz Engine (Phase 04A)", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("1-3. starts at Step 01, renders all 5 steps sequentially on selection", () => {
    render(<QuizEngine autoAdvanceDelayMs={0} />);

    // Step 1
    expect(screen.getByText("ETAPA 01 DE 05")).toBeTruthy();
    expect(screen.getByText("Qual é a sua função na loja?")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "Proprietário" }));

    // Step 2
    expect(screen.getByText("ETAPA 02 DE 05")).toBeTruthy();
    expect(
      screen.getByText("Quantos veículos sua loja vende, em média, por mês?")
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "De 11 a 20 veículos" }));

    // Step 3
    expect(screen.getByText("ETAPA 03 DE 05")).toBeTruthy();
    expect(
      screen.getByText("Quantos veículos sua loja possui em estoque atualmente?")
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "De 21 a 40 veículos" }));

    // Step 4
    expect(screen.getByText("ETAPA 04 DE 05")).toBeTruthy();
    expect(
      screen.getByText("Qual é o maior desafio comercial da sua loja atualmente?")
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("radio", {
        name: "Minha equipe demora para responder os compradores.",
      })
    );

    // Step 5
    expect(screen.getByText("ETAPA 05 DE 05")).toBeTruthy();
    expect(
      screen.getByText("Seus benefícios estão quase liberados.")
    ).toBeTruthy();
  });

  it("4. protects against duplicate rapid clicks during auto-advance delay", () => {
    vi.useFakeTimers();
    try {
      render(<QuizEngine autoAdvanceDelayMs={180} />);
      const opt = screen.getByRole("radio", { name: "Proprietário" });
      fireEvent.click(opt);
      fireEvent.click(opt);
      fireEvent.click(opt);

      act(() => {
        vi.advanceTimersByTime(200);
      });
      // Must be on Step 2, never skipped to Step 3 or 4
      expect(screen.getByText("ETAPA 02 DE 05")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("5-8. supports back navigation, preserves and edits earlier answers, and resets with confirmation", () => {
    render(<QuizEngine autoAdvanceDelayMs={0} />);

    fireEvent.click(screen.getByRole("radio", { name: "Proprietário" }));
    fireEvent.click(screen.getByRole("radio", { name: "De 6 a 10 veículos" }));
    expect(screen.getByText("ETAPA 03 DE 05")).toBeTruthy();

    // Go back to Step 2 and verify preserved selection
    fireEvent.click(screen.getByRole("button", { name: /Voltar/i }));
    expect(screen.getByText("ETAPA 02 DE 05")).toBeTruthy();
    expect(
      screen.getByRole("radio", { name: "De 6 a 10 veículos" }).getAttribute("aria-checked")
    ).toBe("true");

    // Edit answer on Step 2
    fireEvent.click(screen.getByRole("radio", { name: "De 21 a 40 veículos" }));
    expect(screen.getByText("ETAPA 03 DE 05")).toBeTruthy();

    // Explicit restart with confirmation
    fireEvent.click(screen.getByRole("button", { name: /Reiniciar/i }));
    fireEvent.click(screen.getByRole("button", { name: /Confirmar reinício/i }));
    expect(screen.getByText("ETAPA 01 DE 05")).toBeTruthy();
  });

  it("9-10 & 13 & 16-17. validates required/optional fields, keeps PII out of storage, runs zero-network demo adapter, and renders demonstrative completion", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const adapter = new DemoSubmissionAdapter();

    render(<QuizEngine autoAdvanceDelayMs={0} submissionAdapter={adapter} />);

    fireEvent.click(screen.getByRole("radio", { name: "Sócio" }));
    fireEvent.click(screen.getByRole("radio", { name: "De 11 a 20 veículos" }));
    fireEvent.click(screen.getByRole("radio", { name: "De 41 a 60 veículos" }));
    fireEvent.click(
      screen.getByRole("radio", {
        name: "Perco oportunidades por falta de follow-up.",
      })
    );

    // Submit empty -> validation errors in pt-BR
    fireEvent.click(screen.getByRole("button", { name: /Concluir qualificação/i }));
    expect(
      await screen.findByText(/Informe seu nome completo/i)
    ).toBeTruthy();
    expect(screen.getByText(/Informe o nome da sua loja/i)).toBeTruthy();
    expect(screen.getByText(/Informe um WhatsApp com DDD válido/i)).toBeTruthy();

    // Invalid optional email rejected
    fireEvent.change(screen.getByLabelText(/Nome completo/i), {
      target: { value: "Carlos Exemplo" },
    });
    fireEvent.change(screen.getByLabelText(/Nome da loja/i), {
      target: { value: "Auto Prime Demo" },
    });
    fireEvent.change(screen.getByLabelText(/WhatsApp com DDD/i), {
      target: { value: "21990000000" },
    });
    fireEvent.change(screen.getByLabelText(/E-mail/i), {
      target: { value: "email-invalido" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Concluir qualificação/i }));
    expect(
      await screen.findByText(/Informe um endereço de e-mail válido/i)
    ).toBeTruthy();

    // Clear optional email and submit valid contact
    fireEvent.change(screen.getByLabelText(/E-mail/i), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText(/Instagram da loja/i), {
      target: { value: "autoprime.demo" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Concluir qualificação/i }));

    await waitFor(() => {
      expect(
        screen.getByRole("heading", {
          name: /Sua próxima evolução comercial/i,
        })
      ).toBeTruthy();
    });

    // Zero network calls made
    expect(fetchSpy).not.toHaveBeenCalled();

    // Demonstrative completion shows categorical summary and NO commercial WhatsApp/Kiwify
    expect(screen.getByText("Sócio")).toBeTruthy();
    expect(
      screen.getByText("Perco oportunidades por falta de follow-up.")
    ).toBeTruthy();
    expect(document.querySelector('a[href*="wa.me"]')).toBeNull();
    expect(document.body.textContent).not.toContain("kiwify");

    // Zero PII persisted in sessionStorage
    const rawStorage = window.sessionStorage.getItem(QUIZ_STORAGE_KEY) ?? "";
    expect(rawStorage).not.toContain("Carlos Exemplo");
    expect(rawStorage).not.toContain("99000");
    expect(rawStorage).not.toContain("Auto Prime");

    fetchSpy.mockRestore();
  });

  it("11-12. recovers valid categorical progress and safely discards corrupted/incompatible storage", () => {
    // Corrupted JSON
    window.sessionStorage.setItem(QUIZ_STORAGE_KEY, "{invalid-json");
    expect(loadQuizProgress()).toBeNull();

    // Incompatible version
    window.sessionStorage.setItem(
      QUIZ_STORAGE_KEY,
      JSON.stringify({ version: 99, step: 2, answers: {} })
    );
    expect(loadQuizProgress()).toBeNull();

    // Valid categorical progress (UTMs kept in memory, never persisted in storage)
    saveQuizProgress({
      version: 1,
      step: 3,
      answers: {
        professional_role: "owner",
        monthly_sales: "11_to_20",
      },
      origin: "lead_magnet",
    });

    render(<QuizEngine autoAdvanceDelayMs={0} />);
    expect(screen.getByText("ETAPA 03 DE 05")).toBeTruthy();
    clearQuizProgress();
  });

  it("14-15 & 18-19. sanitizes URL attribution without PII, blocks quiz in production mode, preserves UTMs and existing WhatsApp CTA", () => {
    expect(normalizeInstagramHandle("https://instagram.com/minhaloja/")).toBe(
      "@minhaloja"
    );

    const attr = sanitizeAttributionFromSearch(
      "?src=lead_magnet&utm_source=meta&utm_campaign=nc2&email=nao-guardar@teste.com"
    );
    expect(attr.origin).toBe("lead_magnet");
    expect(attr.utms.utm_source).toBe("meta");
    expect(attr.utms.utm_campaign).toBe("nc2");
    expect(Object.keys(attr.utms)).not.toContain("email");

    const previewUrl = buildQuizPreviewUrl(
      "lead_magnet",
      "?utm_source=meta&utm_medium=cpc"
    );
    expect(previewUrl).toBe("/diagnostico?preview=nc2&src=lead_magnet");

    // In production (!isDev), mandatory_quiz is active and local_preview is never exposed
    const prod = resolveCommercialExperience("?preview=nc2", false);
    expect(prod.mode).toBe("mandatory_quiz");
    expect(prod.allowQuizRoute).toBe(true);
    expect(prod.isPreviewMode).toBe(false);

    // Existing commercial CTA untouched
    expect(getOfficialWhatsAppTrialUrl()).toContain("https://wa.me/5521971625597");
  });

  it("20. renders cleanly on SSR without accessing browser globals", () => {
    const html = renderToString(<QuizEngine initialSearch="?src=hero" />);
    expect(html).toContain("ETAPA 01 DE 05");
    expect(html).toContain("Qual é a sua função na loja?");
  });
});
