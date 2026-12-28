import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FieldMultiSelect } from "./index";
import FieldMultiSelectItem from "./MultiSelectItem";

describe("Field.MultiSelect", () => {
  type Props = Partial<React.ComponentProps<typeof FieldMultiSelect>>;

  const items = [
    <FieldMultiSelectItem key="us" value="us">
      United States
    </FieldMultiSelectItem>,
    <FieldMultiSelectItem key="ca" value="ca">
      Canada
    </FieldMultiSelectItem>,
    <FieldMultiSelectItem key="mx" value="mx" tokenLabel="MX">
      <b>Mexico</b>
    </FieldMultiSelectItem>,
  ];

  /** Stateless: `value` only changes when the test passes a new one */
  const renderField = (props: Props = {}) =>
    render(
      <FieldMultiSelect
        label="Countries"
        value={[]}
        onChange={() => {}}
        {...props}
      >
        {items}
      </FieldMultiSelect>,
    );

  /** Holds `value` in state, the way an app would */
  const Stateful = ({
    initialValue = [],
    onChange,
  }: {
    initialValue?: string[];
    onChange?: (value: string[]) => void;
  }) => {
    const [value, setValue] = useState(initialValue);
    return (
      <FieldMultiSelect
        label="Countries"
        value={value}
        onChange={(next) => {
          onChange?.(next);
          setValue(next);
        }}
      >
        {items}
      </FieldMultiSelect>
    );
  };

  const getToggle = () => screen.getByRole("combobox", { name: "Countries" });
  const getTokens = () =>
    screen.queryAllByRole("listitem").map((token) => token.textContent);

  it("renders the placeholder when nothing is selected", () => {
    renderField({ placeholder: "Choose countries" });
    expect(getToggle()).toHaveTextContent("Choose countries");
  });

  it("renders a token for each selected value, in order", () => {
    renderField({ value: ["ca", "us"], placeholder: "Choose countries" });

    expect(getTokens()).toEqual(["Canada", "United States"]);
    expect(screen.queryByText("Choose countries")).not.toBeInTheDocument();
  });

  it("uses tokenLabel for the token when given", () => {
    renderField({ value: ["mx"] });
    expect(getTokens()).toEqual(["MX"]);
  });

  it("ignores values that have no item", () => {
    renderField({ value: ["zz", "ca"] });
    expect(getTokens()).toEqual(["Canada"]);
  });

  it("renders helper text", () => {
    renderField({ renderHelperText: () => <span>Where you bank</span> });
    expect(screen.getByText("Where you bank")).toBeInTheDocument();
  });

  describe("selecting", () => {
    it("adds picked options and keeps the menu open", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      await userEvent.click(getToggle());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(
        screen.getByRole("option", { name: "United States" }),
      );

      expect(onChange).toHaveBeenNthCalledWith(1, ["ca"]);
      expect(onChange).toHaveBeenNthCalledWith(2, ["ca", "us"]);
      expect(getTokens()).toEqual(["Canada", "United States"]);
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("removes an option that is picked again", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      await userEvent.click(getToggle());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));

      expect(onChange.mock.calls).toEqual([[["ca"]], [[]], [["ca"]]]);
    });

    it("picks with the keyboard", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      getToggle().focus();
      await userEvent.keyboard("{ArrowDown}{Enter}{ArrowDown}{Enter}");

      expect(onChange).toHaveBeenLastCalledWith(["us", "ca"]);
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("marks selected options", async () => {
      renderField({ value: ["ca"] });
      await userEvent.click(getToggle());

      expect(screen.getByRole("listbox")).toHaveAttribute(
        "aria-multiselectable",
        "true",
      );
      expect(screen.getByRole("option", { name: "Canada" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      expect(
        screen.getByRole("option", { name: "United States" }),
      ).toHaveAttribute("aria-selected", "false");
    });

    it("does not change the selection when the field is left", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      await userEvent.click(getToggle());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.tab();

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(screen.queryAllByRole("option")).toHaveLength(0);
    });

    it("shows the given value when the parent rejects a change", async () => {
      const onChange = vi.fn();
      renderField({ value: ["us"], onChange });

      await userEvent.click(getToggle());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));

      expect(onChange).toHaveBeenCalledWith(["us", "ca"]);
      expect(getTokens()).toEqual(["United States"]);
    });
  });

  describe("removing", () => {
    it("removes a token from its dismiss button and focuses the field", async () => {
      const onChange = vi.fn();
      render(<Stateful initialValue={["us", "ca"]} onChange={onChange} />);

      await userEvent.click(
        screen.getByRole("button", { name: "Remove United States" }),
      );

      expect(onChange).toHaveBeenCalledWith(["ca"]);
      expect(getTokens()).toEqual(["Canada"]);
      expect(getToggle()).toHaveFocus();
      // Dismissing a token is not a click on the field
      expect(screen.queryAllByRole("option")).toHaveLength(0);
    });

    it("removes the last token with Backspace on the closed field", async () => {
      const onChange = vi.fn();
      render(<Stateful initialValue={["us", "ca"]} onChange={onChange} />);

      getToggle().focus();
      await userEvent.keyboard("{Backspace}");

      expect(onChange).toHaveBeenCalledWith(["us"]);
    });

    it("moves onto the tokens with the left arrow, and removes the focused one", async () => {
      const onChange = vi.fn();
      render(<Stateful initialValue={["us", "ca"]} onChange={onChange} />);

      getToggle().focus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(
        screen.getByText("Canada").closest("[role=listitem]"),
      ).toHaveFocus();

      await userEvent.keyboard("{ArrowLeft}{Delete}");
      expect(onChange).toHaveBeenCalledWith(["ca"]);
    });

    it("clears every value and focuses the field", async () => {
      const onChange = vi.fn();
      render(<Stateful initialValue={["us", "ca"]} onChange={onChange} />);

      await userEvent.click(screen.getByRole("button", { name: "Clear all" }));

      expect(onChange).toHaveBeenCalledWith([]);
      expect(getTokens()).toEqual([]);
      expect(getToggle()).toHaveFocus();
    });

    it("has no clear button when nothing is selected", () => {
      renderField();
      expect(
        screen.queryByRole("button", { name: "Clear all" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("error region", () => {
    it("renders errors and wires the control to them", () => {
      const { container } = renderField({
        id: "countries",
        errors: ["Required"],
      });

      expect(container.querySelector(".nds-field-errors")).toHaveTextContent(
        "Required",
      );
      expect(getToggle()).toHaveAttribute("id", "countries");
      expect(getToggle()).toHaveAttribute("aria-invalid", "true");
      expect(getToggle()).toHaveAttribute(
        "aria-describedby",
        "countries-error",
      );
    });

    it("sets the error class on the root", () => {
      const { container } = renderField({ errors: ["Required"] });
      expect(container.querySelector(".nds-field")).toHaveClass(
        "nds-field--hasError",
      );
    });
  });

  describe("disabled", () => {
    it("disables the control and hides the ways to remove values", () => {
      const { container } = renderField({ isDisabled: true, value: ["us"] });

      expect(getToggle()).toBeDisabled();
      expect(getTokens()).toEqual(["United States"]);
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(container.querySelector(".nds-field")).toHaveClass(
        "nds-field--isDisabled",
      );
    });

    it("closes the menu when the field is disabled while open", async () => {
      const { rerender } = renderField();

      await userEvent.click(getToggle());
      rerender(
        <FieldMultiSelect
          label="Countries"
          value={[]}
          onChange={() => {}}
          isDisabled
        >
          {items}
        </FieldMultiSelect>,
      );

      expect(screen.queryAllByRole("option")).toHaveLength(0);
    });
  });
});
