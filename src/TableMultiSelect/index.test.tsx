import React, { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TableMultiSelect from "./index";

describe("TableMultiSelect", () => {
  type Props = Partial<React.ComponentProps<typeof TableMultiSelect>>;

  const items = [
    <TableMultiSelect.Item key="us" value="us">
      United States
    </TableMultiSelect.Item>,
    <TableMultiSelect.Item key="ca" value="ca">
      Canada
    </TableMultiSelect.Item>,
    <TableMultiSelect.Item key="mx" value="mx" searchValue="Mexico">
      <b>MX</b>
    </TableMultiSelect.Item>,
  ];

  /** Stateless: `value` only changes when the test passes a new one */
  const renderField = (props: Props = {}) =>
    render(
      <TableMultiSelect
        id="countries"
        label="Countries"
        value={[]}
        onChange={() => {}}
        {...props}
      >
        {items}
      </TableMultiSelect>,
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
      <TableMultiSelect
        id="countries"
        label="Countries"
        value={value}
        onChange={(next) => {
          onChange?.(next);
          setValue(next);
        }}
      >
        {items}
      </TableMultiSelect>
    );
  };

  const getTrigger = () => screen.getByRole("combobox", { name: "Countries" });

  describe("summary", () => {
    it("holds the row height with a space when nothing is selected", () => {
      renderField();
      expect(getTrigger().textContent).toBe("\u00A0");
    });

    it("shows a single selected item without a count", () => {
      renderField({ value: ["ca"] });
      expect(getTrigger()).toHaveTextContent(/^Canada$/);
    });

    it("shows the first selected item and a count of the rest", () => {
      renderField({ value: ["ca", "us", "mx"] });
      expect(getTrigger()).toHaveTextContent(/^Canada\+2$/);
    });

    it("uses searchValue for an item whose content is not text", () => {
      renderField({ value: ["mx"] });
      expect(getTrigger()).toHaveTextContent(/^Mexico$/);
    });

    it("ignores values that have no item", () => {
      renderField({ value: ["zz", "ca"] });
      expect(getTrigger()).toHaveTextContent(/^Canada$/);
    });

    it("describes the trigger with every selected item", () => {
      renderField({ value: ["ca", "us", "mx"] });
      expect(getTrigger()).toHaveAccessibleDescription(
        "Canada, United States, Mexico",
      );
    });

    it("puts the id on the trigger", () => {
      renderField();
      expect(getTrigger()).toHaveAttribute("id", "countries");
    });
  });

  describe("selecting", () => {
    it("adds picked options and keeps the menu open", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(
        screen.getByRole("option", { name: "United States" }),
      );

      expect(onChange).toHaveBeenNthCalledWith(1, ["ca"]);
      expect(onChange).toHaveBeenNthCalledWith(2, ["ca", "us"]);
      expect(getTrigger()).toHaveTextContent(/^Canada\+1$/);
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("removes an option that is picked again", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));

      expect(onChange.mock.calls).toEqual([[["ca"]], [[]], [["ca"]]]);
    });

    it("picks with the keyboard", async () => {
      const onChange = vi.fn();
      render(<Stateful onChange={onChange} />);

      getTrigger().focus();
      await userEvent.keyboard("{ArrowDown}{Enter}{ArrowDown}{Enter}");

      expect(onChange).toHaveBeenLastCalledWith(["us", "ca"]);
      expect(screen.getAllByRole("option")).toHaveLength(3);
    });

    it("marks selected options", async () => {
      renderField({ value: ["ca"] });
      await userEvent.click(getTrigger());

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

      await userEvent.click(getTrigger());
      await userEvent.click(screen.getByRole("option", { name: "Canada" }));
      await userEvent.tab();

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(screen.queryAllByRole("option")).toHaveLength(0);
    });
  });

  describe("clear all", () => {
    it("clears every value and focuses the trigger", async () => {
      const onChange = vi.fn();
      render(<Stateful initialValue={["us", "ca"]} onChange={onChange} />);

      await userEvent.click(screen.getByRole("button", { name: "Clear all" }));

      expect(onChange).toHaveBeenCalledWith([]);
      expect(getTrigger().textContent).toBe("\u00A0");
      expect(getTrigger()).toHaveFocus();
      // Clearing is not a click on the trigger
      expect(screen.queryAllByRole("option")).toHaveLength(0);
    });

    it("is not shown when nothing is selected", () => {
      renderField();
      expect(
        screen.queryByRole("button", { name: "Clear all" }),
      ).not.toBeInTheDocument();
    });

    it("is not shown when the field is disabled", () => {
      renderField({ value: ["us"], isDisabled: true });
      expect(
        screen.queryByRole("button", { name: "Clear all" }),
      ).not.toBeInTheDocument();
    });
  });

  it("disables the trigger", async () => {
    renderField({ isDisabled: true, value: ["us"] });

    expect(getTrigger()).toBeDisabled();
    await userEvent.click(getTrigger());
    expect(screen.queryAllByRole("option")).toHaveLength(0);
  });

  it("shows the error state on the trigger", () => {
    renderField({ hasError: true });
    expect(getTrigger()).toHaveClass("nds-dropdownTrigger-button--hasError");
  });

  it("renders no form elements", () => {
    const { container } = renderField({ value: ["us"] });
    expect(container.querySelector("input, select")).toBeNull();
  });
});
