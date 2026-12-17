import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { FieldStepper } from "./index";

describe("Field.Stepper", () => {
  const renderField = (
    props: Partial<React.ComponentProps<typeof FieldStepper>> = {},
  ) =>
    render(
      <FieldStepper
        label="Rewards Checking"
        value={1}
        onChange={() => {}}
        {...props}
      />,
    );

  const getInput = () =>
    screen.getByRole("spinbutton", { name: "Rewards Checking" });

  describe("accessible name", () => {
    it.each(["top", "start", "end"] as const)(
      "names the input and binds the visible label when labelPosition is %s",
      (labelPosition) => {
        const { container } = renderField({ id: "rewards", labelPosition });

        expect(getInput()).toBeInTheDocument();
        expect(container.querySelector("label")).toHaveAttribute(
          "for",
          "rewards",
        );
        expect(container.querySelector("label")).toHaveTextContent(
          "Rewards Checking",
        );
      },
    );

    it("keeps the name when the label is hidden", () => {
      const { container } = renderField({ showLabel: false });

      expect(container.querySelector("label")).toBeNull();
      expect(getInput()).toBeInTheDocument();
    });
  });

  describe("label position", () => {
    it.each(["top", "start", "end"] as const)(
      "applies the %s layout",
      (labelPosition) => {
        const { container } = renderField({ labelPosition });
        expect(
          container.querySelector(
            `.nds-field-stepper-layout--${labelPosition}`,
          ),
        ).not.toBeNull();
      },
    );

    it("falls back to the top layout when the label is hidden", () => {
      const { container } = renderField({
        labelPosition: "start",
        showLabel: false,
      });
      expect(
        container.querySelector(".nds-field-stepper-layout--top"),
      ).not.toBeNull();
    });
  });

  describe("value", () => {
    it("reports a typed number", () => {
      const onChange = vi.fn();
      renderField({ onChange });

      fireEvent.change(getInput(), { target: { value: "4" } });
      expect(onChange).toHaveBeenCalledWith(4);
    });

    it("reports null when the input is emptied", () => {
      const onChange = vi.fn();
      renderField({ onChange });

      fireEvent.change(getInput(), { target: { value: "" } });
      expect(onChange).toHaveBeenCalledWith(null);
    });

    it("steps with the increment and decrement buttons", () => {
      const onChange = vi.fn();
      renderField({ onChange, value: 2 });

      fireEvent.click(
        screen.getByRole("button", { name: "Increase Rewards Checking" }),
      );
      expect(onChange).toHaveBeenLastCalledWith(3);
      expect(getInput()).toHaveValue(2);
      fireEvent.click(
        screen.getByRole("button", { name: "Decrease Rewards Checking" }),
      );
      expect(onChange).toHaveBeenLastCalledWith(1);
      expect(getInput()).toHaveValue(2);
    });
  });

  it("wires the input to its errors", () => {
    renderField({ id: "rewards", errors: ["Choose at least one account"] });

    expect(getInput()).toHaveAttribute("aria-invalid", "true");
    expect(getInput()).toHaveAttribute("aria-describedby", "rewards-error");
    expect(screen.getByText("Choose at least one account")).toBeInTheDocument();
  });

  it("disables the input and both buttons", () => {
    renderField({ isDisabled: true });

    expect(getInput()).toBeDisabled();
    screen.getAllByRole("button").forEach((button) => {
      expect(button).toBeDisabled();
    });
  });
});
