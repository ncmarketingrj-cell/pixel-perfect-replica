import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InteractivePlatformTabs } from "@/components/landing/InteractivePlatformTabs";

describe("InteractivePlatformTabs Accessibility & Privacy-Gated Zoom", () => {
  it("exposes WAI-ARIA tablist, tabs, tabpanels and supports keyboard navigation", () => {
    render(<InteractivePlatformTabs />);

    const tablist = screen.getByRole("tablist");
    expect(tablist).toBeTruthy();

    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);

    expect(tabs[0]?.getAttribute("aria-selected")).toBe("true");
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("false");
    expect(tabs[2]?.getAttribute("aria-selected")).toBe("false");

    const initialPanel = screen.getByRole("tabpanel");
    expect(initialPanel.getAttribute("aria-labelledby")).toBe(tabs[0]?.id);

    // ArrowRight moves focus and activates second tab
    if (tabs[0]) {
      fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    }
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").getAttribute("aria-labelledby")).toBe(tabs[1]?.id);

    // End jumps to last tab
    if (tabs[1]) {
      fireEvent.keyDown(tabs[1], { key: "End" });
    }
    expect(tabs[2]?.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").getAttribute("aria-labelledby")).toBe(tabs[2]?.id);
  });

  it("enables accessible zoom modal ONLY on the sanitized Kanban tab and disables it on Tabs 2 and 3", () => {
    render(<InteractivePlatformTabs />);

    // Tab 1 (Funil de vendas): zoom button is present and opens Dialog
    const zoomBtn = screen.getByRole("button", { name: /Ampliar interface: Funil de vendas/i });
    expect(zoomBtn).toBeTruthy();
    fireEvent.click(zoomBtn);
    expect(screen.getByRole("dialog")).toBeTruthy();

    // Close dialog via accessible Close button so background tabs become accessible again
    const closeBtn = screen.getByRole("button", { name: /Close/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole("dialog")).toBeNull();

    // Switch to Tab 2 (Gestão comercial): zoom button must NOT exist
    const tab2 = screen.getByRole("tab", { name: /Gestão comercial/i });
    fireEvent.click(tab2);
    expect(screen.queryByRole("button", { name: /Ampliar interface/i })).toBeNull();

    // Switch to Tab 3 (Inteligência artificial): zoom button must NOT exist
    const tab3 = screen.getByRole("tab", { name: /Inteligência artificial/i });
    fireEvent.click(tab3);
    expect(screen.queryByRole("button", { name: /Ampliar interface/i })).toBeNull();
  });
});
