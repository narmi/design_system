import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Chip from "./";

describe("Chip", () => {
  it("renders the label as non-selectable by default", () => {
    render(<Chip label="Status" />);
    const label = screen.getByText("Status");
    expect(label).toHaveClass("nds-chip-label");
    expect(label).not.toHaveClass("nds-chip-label--selectable");
  });

  it("makes the label selectable when isLabelSelectable is true", () => {
    render(<Chip label="Unknown Error" isLabelSelectable />);
    const label = screen.getByText("Unknown Error");
    expect(label).toHaveClass("nds-chip-label--selectable");
  });

  describe("when the label is truncated", () => {
    // jsdom doesn't lay out elements, so fake a label wider than its box.
    beforeEach(() => {
      vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(
        200,
      );
      vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
        100,
      );
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("doesn't add a tooltip unless hasTooltipWhenTruncated is set", () => {
      render(<Chip label="A long status label" />);
      expect(
        screen.queryByTestId("nds-tooltip-trigger"),
      ).not.toBeInTheDocument();
    });

    it("shows the full label in a tooltip on hover", async () => {
      render(<Chip label="A long status label" hasTooltipWhenTruncated />);
      fireEvent.mouseEnter(screen.getByTestId("nds-tooltip-trigger"));
      expect(await screen.findByRole("tooltip")).toHaveTextContent(
        "A long status label",
      );
    });

    it("makes the label focusable so keyboard users can open the tooltip", () => {
      render(<Chip label="A long status label" hasTooltipWhenTruncated />);
      expect(screen.getByTestId("nds-tooltip-trigger")).toHaveAttribute(
        "tabindex",
        "0",
      );
    });

    it("doesn't add a second tab stop to a clickable Chip", () => {
      render(
        <Chip
          label="A long status label"
          onClick={() => {}}
          hasTooltipWhenTruncated
        />,
      );
      expect(screen.getByTestId("nds-tooltip-trigger")).not.toHaveAttribute(
        "tabindex",
      );
    });
  });

  it("doesn't add a tooltip when the label fits", () => {
    render(<Chip label="Status" hasTooltipWhenTruncated />);
    expect(screen.queryByTestId("nds-tooltip-trigger")).not.toBeInTheDocument();
  });
});
