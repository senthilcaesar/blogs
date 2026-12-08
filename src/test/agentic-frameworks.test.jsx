import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { AgenticCodingFrameworksArticle } from "../content/articles/AgenticCodingFrameworksArticle";

const frameworkTabs = () =>
  within(screen.getByRole("tablist", { name: "Agentic coding frameworks" })).getAllByRole("tab");
const activePanel = (container) => container.querySelector('[role="tabpanel"][id^="panel-"]:not([hidden])');

describe("AgenticCodingFrameworksArticle", () => {
  it("renders six framework tabs with the first one selected", () => {
    const { container } = render(<AgenticCodingFrameworksArticle />);
    const tabs = frameworkTabs();
    expect(tabs.map((t) => t.textContent)).toEqual([
      "Spec Kit",
      "Superpowers",
      "GSD",
      "gstack",
      "OpenSpec",
      "BMAD-METHOD",
    ]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(activePanel(container)).toHaveAttribute("id", "panel-spec-kit");
  });

  it("switches panels on click and wraps with the arrow keys", () => {
    const { container } = render(<AgenticCodingFrameworksArticle />);
    const tabs = frameworkTabs();

    fireEvent.click(tabs[4]);
    expect(activePanel(container)).toHaveAttribute("id", "panel-openspec");

    fireEvent.keyDown(tabs[4], { key: "ArrowRight" });
    expect(activePanel(container)).toHaveAttribute("id", "panel-bmad");

    fireEvent.keyDown(tabs[5], { key: "ArrowRight" });
    expect(activePanel(container)).toHaveAttribute("id", "panel-spec-kit");

    fireEvent.keyDown(tabs[0], { key: "ArrowLeft" });
    expect(activePanel(container)).toHaveAttribute("id", "panel-bmad");
  });

  it("copies exactly the code shown in every tab's code cards", async () => {
    const copied = [];
    Object.assign(navigator, {
      clipboard: {
        writeText: (text) => (copied.push(text), Promise.resolve()),
      },
    });

    const { container } = render(<AgenticCodingFrameworksArticle />);
    const tabs = frameworkTabs();

    for (const tab of tabs) {
      fireEvent.click(tab);
      const panel = activePanel(container);
      const buttons = [...panel.querySelectorAll('[title="Copy snippet"]')];
      const blocks = [...panel.querySelectorAll("pre.code-block")];
      expect(buttons.length).toBeGreaterThan(0);
      expect(blocks).toHaveLength(buttons.length);

      copied.length = 0;
      for (const button of buttons) {
        await act(async () => button.click());
      }
      blocks.forEach((block, index) => {
        expect(copied[index]).toBe(block.textContent);
      });
    }
  });
});
