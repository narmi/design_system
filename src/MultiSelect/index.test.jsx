import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import MultiSelect from "./";

const renderMultiSelect = (props = {}) =>
  render(
    <MultiSelect label="Numbers" onSelectedItemsChange={() => {}} {...props}>
      <MultiSelect.Item value="uno">one</MultiSelect.Item>
      <MultiSelect.Item value="dos">two</MultiSelect.Item>
    </MultiSelect>,
  );

describe("MultiSelect", () => {
  it("selects with Enter and keeps the menu open for more selections", () => {
    const onSelectedItemsChange = vi.fn();
    renderMultiSelect({ onSelectedItemsChange });
    const trigger = screen.getByRole("combobox");

    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "Enter" });

    expect(onSelectedItemsChange).toHaveBeenCalledWith(["uno"]);
    expect(screen.getByRole("listbox")).not.toBeEmptyDOMElement();

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["uno", "dos"]);
  });

  it("selects with Space and keeps the menu open for more selections", () => {
    const onSelectedItemsChange = vi.fn();
    renderMultiSelect({ onSelectedItemsChange });
    const trigger = screen.getByRole("combobox");

    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: " " });

    expect(onSelectedItemsChange).toHaveBeenCalledWith(["uno"]);
    expect(screen.getByRole("listbox")).not.toBeEmptyDOMElement();

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: " " });
    expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["uno", "dos"]);
  });

  it("selects on item click without closing the menu", () => {
    const onSelectedItemsChange = vi.fn();
    renderMultiSelect({ onSelectedItemsChange });
    const trigger = screen.getByRole("combobox");

    fireEvent.click(trigger);
    fireEvent.click(screen.getByText("two"));

    expect(onSelectedItemsChange).toHaveBeenCalledWith(["dos"]);
    expect(screen.getByRole("listbox")).not.toBeEmptyDOMElement();
  });

  describe("controls in the trigger", () => {
    const renderWithSelection = (props = {}) =>
      renderMultiSelect({
        selectedItems: ["uno"],
        isClearable: true,
        ...props,
      });

    it("renders token and clear controls outside the trigger button", () => {
      renderWithSelection();
      const trigger = screen.getByRole("combobox");

      expect(trigger.querySelector("button, [role='button']")).toBeNull();
      expect(trigger).not.toContainElement(
        screen.getByRole("button", { name: "Remove uno" }),
      );
      expect(trigger).not.toContainElement(
        screen.getByRole("button", { name: "Clear all" }),
      );
    });

    it("keeps the field label as the trigger's name", () => {
      renderWithSelection();
      expect(screen.getByRole("combobox", { name: "Numbers" })).toBeVisible();
    });

    it("clears without toggling the menu", () => {
      const onSelectedItemsChange = vi.fn();
      renderWithSelection({ onSelectedItemsChange });

      fireEvent.click(screen.getByRole("button", { name: "Clear all" }));

      expect(onSelectedItemsChange).toHaveBeenCalledWith([]);
      expect(screen.getByRole("combobox")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });

    it.each(["Clear all", "Remove uno"])(
      "closes the menu when '%s' is clicked",
      async (name) => {
        const user = userEvent.setup();
        renderWithSelection();
        const trigger = screen.getByRole("combobox");
        await user.click(trigger);
        expect(trigger).toHaveAttribute("aria-expanded", "true");

        await user.click(screen.getByRole("button", { name }));

        expect(trigger).toHaveAttribute("aria-expanded", "false");
      },
    );

    it.each(["Clear all", "Remove uno"])(
      "closes the menu when '%s' is tapped on a touch screen",
      (name) => {
        renderWithSelection();
        const trigger = screen.getByRole("combobox");
        fireEvent.click(trigger);

        const control = screen.getByRole("button", { name });
        fireEvent.touchStart(control);
        fireEvent.touchEnd(control);

        expect(trigger).toHaveAttribute("aria-expanded", "false");
      },
    );

    it("returns focus to the trigger after clearing", async () => {
      const user = userEvent.setup();
      renderMultiSelect({ isClearable: true });
      const trigger = screen.getByRole("combobox");
      await user.click(trigger);
      await user.click(screen.getByRole("option", { name: "one" }));

      await user.click(screen.getByRole("button", { name: "Clear all" }));

      expect(
        screen.queryByRole("button", { name: "Clear all" }),
      ).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    });

    it("keeps a string summary inside the trigger as its label", () => {
      renderMultiSelect({
        selectedItems: ["uno"],
        summaryFormatter: ({ selectedItems }) =>
          `${selectedItems.length} selected`,
      });
      expect(
        screen.getByRole("combobox", { name: "1 selected" }),
      ).toBeInTheDocument();
    });
  });

  describe("notifications in StrictMode", () => {
    // StrictMode replays reducers; a change callback invoked inside
    // downshift's `stateReducer` would run twice for a single user action.
    const renderStrict = (props = {}) => {
      const onSelectedItemsChange = vi.fn();
      render(
        <React.StrictMode>
          <MultiSelect
            label="Numbers"
            onSelectedItemsChange={onSelectedItemsChange}
            {...props}
          >
            <MultiSelect.Item value="uno">one</MultiSelect.Item>
            <MultiSelect.Item value="dos">two</MultiSelect.Item>
          </MultiSelect>
        </React.StrictMode>,
      );
      return { onSelectedItemsChange, trigger: screen.getByRole("combobox") };
    };

    it("notifies exactly once per item click", () => {
      const { onSelectedItemsChange, trigger } = renderStrict();

      fireEvent.click(trigger);
      fireEvent.click(screen.getByText("two"));
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["dos"]);

      fireEvent.click(screen.getByText("one"));
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(2);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["dos", "uno"]);

      // clicking a selected item deselects it
      fireEvent.click(screen.getByText("two"));
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(3);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["uno"]);
    });

    it("notifies exactly once per keyboard selection", () => {
      const { onSelectedItemsChange, trigger } = renderStrict();

      fireEvent.click(trigger);
      fireEvent.keyDown(trigger, { key: "ArrowDown" });
      fireEvent.keyDown(trigger, { key: "Enter" });
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["uno"]);

      fireEvent.keyDown(trigger, { key: "ArrowDown" });
      fireEvent.keyDown(trigger, { key: " " });
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(2);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(["uno", "dos"]);
    });

    it("notifies exactly once when a token is dismissed", () => {
      const { onSelectedItemsChange, trigger } = renderStrict();

      fireEvent.click(trigger);
      fireEvent.click(screen.getByText("two"));
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByRole("button", { name: "Remove dos" }));
      expect(onSelectedItemsChange).toHaveBeenCalledTimes(2);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith([]);
    });
  });
});
