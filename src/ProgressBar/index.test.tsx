import React, { StrictMode } from "react";
import { render } from "@testing-library/react";
import ProgressBar from "./";

const fill = (container: HTMLElement) =>
  container.querySelector(".nds-progressbar-fill") as HTMLElement;
const pct = (container: HTMLElement) =>
  fill(container).style.getPropertyValue("--nds-progressbar-pct");
const from = (container: HTMLElement) =>
  fill(container).style.getPropertyValue("--nds-progressbar-from");

describe("ProgressBar", () => {
  it("positions the fill at percentComplete, starting from empty", () => {
    const { container } = render(<ProgressBar percentComplete={70} />);
    expect(pct(container)).toBe("70%");
    expect(from(container)).toBe("0%");
  });

  it("starts from initialPercentComplete when given", () => {
    const { container } = render(
      <ProgressBar percentComplete={70} initialPercentComplete={30} />,
    );
    expect(pct(container)).toBe("70%");
    expect(from(container)).toBe("30%");
  });

  it("moves the same fill element when percentComplete changes", () => {
    // The CSS transition only runs if the element survives the update.
    const { container, rerender } = render(<ProgressBar percentComplete={0} />);
    const before = fill(container);
    rerender(<ProgressBar percentComplete={30} />);
    rerender(<ProgressBar percentComplete={0} />);
    rerender(<ProgressBar percentComplete={70} />);
    expect(fill(container)).toBe(before);
    expect(pct(container)).toBe("70%");
  });

  it("renders the same output in StrictMode", () => {
    const { container } = render(
      <StrictMode>
        <ProgressBar percentComplete={70} initialPercentComplete={30} />
      </StrictMode>,
    );
    expect(pct(container)).toBe("70%");
    expect(from(container)).toBe("30%");
  });

  it("clamps out of range values", () => {
    const { container } = render(
      <ProgressBar percentComplete={140} initialPercentComplete={-20} />,
    );
    expect(pct(container)).toBe("100%");
    expect(from(container)).toBe("0%");
  });

  it("flags a full bar as complete", () => {
    const { container, rerender } = render(
      <ProgressBar percentComplete={99} />,
    );
    const root = container.querySelector(".nds-progressbar");
    expect(root).not.toHaveClass("nds-progressbar--complete");
    rerender(<ProgressBar percentComplete={100} />);
    expect(root).toHaveClass("nds-progressbar--complete");
  });
});
