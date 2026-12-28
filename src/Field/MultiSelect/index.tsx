import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  type ReactElement,
} from "react";
import { useSelect, useMultipleSelection } from "downshift";
import cc from "classcat";
import { useField } from "../useField";
import useDropdownLayer from "../../hooks/layout/useDropdownLayer";
import { FieldErrors } from "../Errors/index";
import FieldToken from "../../FieldToken";
import Row from "../../Row";
import FieldMultiSelectItem from "./MultiSelectItem";

import type { FieldBaseProps, FieldVariantProps } from "../types";
import type { FieldMultiSelectItemProps } from "./MultiSelectItem";

export interface FieldMultiSelectProps
  extends FieldBaseProps, FieldVariantProps {
  /** Currently selected values (controlled), in the order their tokens are shown */
  value: string[];
  /** Called with the new list of values when an item is selected, removed, or all are cleared */
  onChange: (value: string[]) => void;
  /** Placeholder text when nothing is selected */
  placeholder?: string;
  /** Field.MultiSelect.Item elements */
  children: React.ReactNode;
}

const { stateChangeTypes } = useSelect;

/** Text shown in an item's token, and matched against as the user types */
const getItemText = ({ props }: ReactElement<FieldMultiSelectItemProps>) =>
  props.tokenLabel ??
  (typeof props.children === "string" ? props.children : props.value);

/**
 * Field.MultiSelect renders a dropdown that selects any number of options,
 * styled consistently with Field.Text and Field.Select.
 * It uses downshift's `useSelect` and `useMultipleSelection` for keyboard
 * navigation and ARIA, and `useDropdownLayer` for dropdown positioning.
 *
 * Each selected option shows as a token. The menu stays open after a pick,
 * and picking a selected option removes it.
 *
 * From the keyboard, the left arrow moves from the field onto its tokens,
 * and Backspace or Delete removes the focused token.
 * Backspace on the closed field removes the last token.
 */
export const FieldMultiSelect = ({
  label,
  id: idProp,
  value,
  onChange,
  placeholder,
  kind = "default",
  errors = [],
  isDisabled = false,
  renderHelperText,
  children,
}: FieldMultiSelectProps) => {
  const { id, errorId, controlProps } = useField({
    id: idProp,
    errors,
    isDisabled,
  });
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Disabling the field while it's open closes the menu, so its options can't be picked
  useEffect(() => {
    if (isDisabled) setIsOpen(false);
  }, [isDisabled]);

  // downshift tracks options by `value`; the elements are looked up to render them
  const itemsByValue = useMemo(() => {
    const map = new Map<string, ReactElement<FieldMultiSelectItemProps>>();
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<FieldMultiSelectItemProps>(child)) {
        map.set(child.props.value, child);
      }
    });
    return map;
  }, [children]);

  const itemValues = useMemo(() => [...itemsByValue.keys()], [itemsByValue]);

  // Values with no matching item have nothing to show, so they are left out
  const selectedValues = value.filter((v) => itemsByValue.has(v));

  const itemToString = (itemValue: string | null) => {
    const item = itemValue === null ? undefined : itemsByValue.get(itemValue);
    return item ? getItemText(item) : "";
  };

  const {
    getSelectedItemProps,
    getDropdownProps,
    addSelectedItem,
    removeSelectedItem,
  } = useMultipleSelection<string>({
    selectedItems: selectedValues,
    onSelectedItemsChange: ({ selectedItems }) => onChange(selectedItems ?? []),
  });

  const {
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getItemProps,
    highlightedIndex,
  } = useSelect<string>({
    items: itemValues,
    itemToString,
    toggleButtonId: id,
    // Selection lives in `value`, so every pick is a fresh one to downshift
    selectedItem: null,
    isOpen,
    onIsOpenChange: ({ isOpen: next }) => setIsOpen(next ?? false),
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
          if (selectedValues.includes(picked)) {
            removeSelectedItem(picked);
          } else {
            addSelectedItem(picked);
          }
          return;
        default:
          return;
      }
    },
  });

  const { anchorProps, layerProps } = useDropdownLayer({
    isOpen,
    ariaPopupType: "listbox",
  });

  const hasSelection = selectedValues.length > 0;

  return (
    <div
      className={cc([
        "nds-field",
        `nds-field--${kind}`,
        {
          "nds-field--isDisabled": isDisabled,
          "nds-field--hasError": errors.length > 0,
        },
      ])}
    >
      <Row alignItems="center">
        <Row.Item>
          <label className="nds-field-label" {...getLabelProps()}>
            {label}
          </label>
        </Row.Item>
        <Row.Item shrink>
          <div className="fontColor--secondary fontSize--s">
            {renderHelperText?.()}
          </div>
        </Row.Item>
      </Row>

      <div
        className="nds-field-input-box nds-field-multiselect-box"
        ref={anchorProps.ref as React.Ref<HTMLDivElement>}
        style={anchorProps.style}
      >
        <div className="nds-field-multiselect-content">
          {hasSelection && (
            <div
              className="nds-field-multiselect-tokens"
              role="list"
              aria-label={`${label}, selected`}
            >
              {selectedValues.map((selectedValue, index) => (
                <FieldToken
                  key={selectedValue}
                  label={itemToString(selectedValue)}
                  disabled={isDisabled}
                  onDismiss={() => {
                    removeSelectedItem(selectedValue);
                    // The token is gone, so put focus back on the field
                    toggleRef.current?.focus();
                  }}
                  {...getSelectedItemProps({
                    selectedItem: selectedValue,
                    index,
                  })}
                />
              ))}
            </div>
          )}

          {/* Its ::after covers the whole box, so a click anywhere but a token opens the menu */}
          <button
            type="button"
            className="nds-field-multiselect-toggle button--reset"
            {...getToggleButtonProps(
              getDropdownProps({
                ...controlProps,
                ref: toggleRef,
                // While the menu is open, the arrow keys and Backspace belong to it
                preventKeyAction: isOpen,
              }),
            )}
          >
            {!hasSelection && placeholder}
          </button>
        </div>

        {hasSelection && !isDisabled && (
          <button
            type="button"
            className="nds-field-clear nds-field-multiselect-clear button--reset"
            aria-label="Clear all"
            onClick={() => {
              onChange([]);
              toggleRef.current?.focus();
            }}
          >
            <i className="narmi-icon-x" aria-hidden="true" />
          </button>
        )}

        <i
          className={`narmi-icon-chevron-${isOpen ? "up" : "down"}`}
          aria-hidden="true"
        />
      </div>

      <div
        // The menu element is the one that scrolls, so downshift keeps the highlight in view
        {...getMenuProps({
          ref: layerProps.ref as React.Ref<HTMLDivElement>,
          "aria-multiselectable": true,
        })}
        className="nds-field-listbox"
        style={layerProps.style as React.CSSProperties}
      >
        <ul className="list--reset" role="presentation">
          {isOpen &&
            itemValues.map((itemValue, index) => {
              const isSelected = selectedValues.includes(itemValue);
              return (
                <li
                  key={itemValue}
                  className={cc([
                    "nds-field-option",
                    {
                      "nds-field-option--highlighted":
                        highlightedIndex === index,
                    },
                  ])}
                  {...getItemProps({
                    item: itemValue,
                    index,
                    "aria-selected": isSelected,
                  })}
                >
                  <Row as="span" alignItems="center">
                    <Row.Item as="span">{itemsByValue.get(itemValue)}</Row.Item>
                    {isSelected && (
                      <Row.Item as="span" shrink>
                        <i className="narmi-icon-check" aria-hidden="true" />
                      </Row.Item>
                    )}
                  </Row>
                </li>
              );
            })}
        </ul>
      </div>

      <FieldErrors id={errorId} errors={errors} />
    </div>
  );
};

FieldMultiSelect.displayName = "Field.MultiSelect";
FieldMultiSelect.Item = FieldMultiSelectItem;
