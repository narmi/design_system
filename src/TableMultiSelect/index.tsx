import React, { useId, useMemo, useRef, type ReactElement } from "react";
import ReactDOM from "react-dom";
import cc from "classcat";
import { useSelect } from "downshift";
import useDropdownLayer from "../hooks/layout/useDropdownLayer";
import DropdownTrigger from "../DropdownTrigger";
import Row from "../Row";
import Item, { TableMultiSelectItemProps } from "./Item";

export interface TableMultiSelectProps {
  /** Id of the trigger button */
  id: string;
  /** Input label for accessibility */
  label: string;
  /** TableMultiSelect.Item elements */
  children: React.ReactNode;
  /** Currently selected values (controlled) */
  value: string[];
  /** Called with the new list of values when an item is selected, removed, or all are cleared */
  onChange: (value: string[]) => void;
  /** Whether the input is disabled */
  isDisabled?: boolean;
  /** Whether the input has an error */
  hasError?: boolean;
}

const { stateChangeTypes } = useSelect;

/** Text shown in the cell for a selected item, and matched against as the user types */
const getItemText = ({ props }: ReactElement<TableMultiSelectItemProps>) =>
  props.searchValue ??
  (typeof props.children === "string" ? props.children : props.value);

/**
 * Table Field in the form of a dropdown that selects any number of options.
 *
 * The cell shows the first selected item and a count of the rest.
 * Items are selected and removed in the dropdown, which stays open after a pick.
 * A "Clear all" button shows in the field while anything is selected.
 */
const TableMultiSelect = ({
  id,
  label,
  children,
  value,
  onChange,
  isDisabled = false,
  hasError = false,
}: TableMultiSelectProps) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const summaryId = `${useId()}-selected`;

  // downshift tracks options by `value`; the elements are looked up to render them
  const itemsByValue = useMemo(() => {
    const map = new Map<string, ReactElement<TableMultiSelectItemProps>>();
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<TableMultiSelectItemProps>(child)) {
        map.set(child.props.value, child);
      }
    });
    return map;
  }, [children]);

  const itemValues = useMemo(() => [...itemsByValue.keys()], [itemsByValue]);

  // Values with no matching item have nothing to show, so they are left out
  const selectedValues = value.filter((v) => itemsByValue.has(v));
  const hasSelection = selectedValues.length > 0;

  const itemToString = (itemValue: string | null) => {
    const item = itemValue === null ? undefined : itemsByValue.get(itemValue);
    return item ? getItemText(item) : "";
  };

  /** @see https://www.downshift-js.com/use-select */
  const {
    isOpen,
    highlightedIndex,
    getToggleButtonProps,
    getMenuProps,
    getItemProps,
  } = useSelect<string>({
    items: itemValues,
    itemToString,
    toggleButtonId: id,
    // Selection lives in `value`, so every pick is a fresh one to downshift
    selectedItem: null,
    stateReducer: (state, { changes, type }) => {
      switch (type) {
        case stateChangeTypes.ToggleButtonKeyDownEnter:
        case stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case stateChangeTypes.ItemClick:
          // Keep the menu open and the highlight in place, to pick more
          return {
            ...changes,
            isOpen: true,
            highlightedIndex: state.highlightedIndex,
          };
        default:
          return changes;
      }
    },
    onStateChange: ({ type, selectedItem: picked }) => {
      switch (type) {
        // Only a deliberate pick toggles an option; leaving the field does not
        case stateChangeTypes.ToggleButtonKeyDownEnter:
        case stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case stateChangeTypes.ItemClick:
          if (!picked) return;
          onChange(
            selectedValues.includes(picked)
              ? selectedValues.filter((v) => v !== picked)
              : [...selectedValues, picked],
          );
          return;
        default:
          return;
      }
    },
  });

  const { anchorProps, layerProps } = useDropdownLayer({
    isOpen,
    matchWidth: true,
    isPortalled: true,
  });

  const layerContent = (
    <div
      // The menu element is the one that scrolls, so downshift keeps the highlight in view
      {...getMenuProps({
        ref: layerProps.ref as React.Ref<HTMLDivElement>,
        "aria-multiselectable": true,
        "aria-label": label,
        "aria-labelledby": undefined,
      })}
      // Shares the dropdown styles of TableSelect
      className="nds-tableField-select-list bgColor--white"
      style={{ ...(layerProps.style as React.CSSProperties), zIndex: 4 }}
    >
      <ul className="list--reset" role="presentation">
        {isOpen &&
          itemValues.map((itemValue, index) => {
            const isSelected = selectedValues.includes(itemValue);
            return (
              <li
                key={itemValue}
                className={cc([
                  "nds-tableField-select-item",
                  "alignChild--left--center padding--x--s padding--y--xs",
                  {
                    "nds-tableField-select-item--highlighted":
                      highlightedIndex === index,
                  },
                ])}
                {...getItemProps({
                  item: itemValue,
                  index,
                  "aria-selected": isSelected,
                })}
              >
                <Row as="span">
                  <Row.Item as="span">{itemsByValue.get(itemValue)}</Row.Item>
                  {isSelected && (
                    <Row.Item as="span" shrink>
                      <span
                        className="narmi-icon-check fontSize--xl fontWeight--bold"
                        aria-hidden="true"
                      />
                    </Row.Item>
                  )}
                </Row>
              </li>
            );
          })}
      </ul>
    </div>
  );

  return (
    <div
      className={cc([
        "nds-tableField-multiselect",
        { "nds-tableField-multiselect--open": isOpen },
      ])}
    >
      <div {...(anchorProps as React.HTMLAttributes<HTMLDivElement>)}>
        <DropdownTrigger
          kind="table"
          isOpen={isOpen}
          hasError={hasError}
          disabled={isDisabled}
          renderDisplayValue={() =>
            hasSelection ? (
              <span className="nds-tableField-multiselect-summary">
                <span className="nds-tableField-multiselect-first">
                  {itemToString(selectedValues[0])}
                </span>
                {selectedValues.length > 1 && (
                  <span>+{selectedValues.length - 1}</span>
                )}
              </span>
            ) : (
              // The easiest way to ensure consistent height is to always have one char rendering.
              // We allow the text size to determine sizing for all table fields.
              "\u00A0"
            )
          }
          endContent={
            hasSelection &&
            !isDisabled && (
              <button
                type="button"
                className="nds-tableField-multiselect-clear button--reset"
                aria-label="Clear all"
                onClick={() => {
                  onChange([]);
                  // this button unmounts once nothing is selected
                  triggerRef.current?.focus();
                }}
              >
                <i className="narmi-icon-x" aria-hidden="true" />
              </button>
            )
          }
          {...getToggleButtonProps({
            ref: triggerRef,
            "aria-label": label,
            // There is no visible label element to point at
            "aria-labelledby": undefined,
            // The cell only shows the first item and a count, so list them all
            "aria-describedby": hasSelection ? summaryId : undefined,
          })}
        />
        {hasSelection && (
          <span id={summaryId} className="nds-tableField-multiselect-selected">
            {selectedValues.map(itemToString).join(", ")}
          </span>
        )}
      </div>
      {ReactDOM.createPortal(layerContent, document.body)}
    </div>
  );
};

TableMultiSelect.displayName = "TableMultiSelect";
TableMultiSelect.Item = Item;
export default TableMultiSelect;
