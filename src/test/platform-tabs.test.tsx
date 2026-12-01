import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InteractivePlatformTabs } from "@/components/landing/InteractivePlatformTabs";

describe("InteractivePlatformTabs Accessibility", () => {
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
});
