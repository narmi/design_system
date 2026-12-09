import React, { useMemo, useEffect, Children } from "react";
import {
  useSelect,
  useMultipleSelection,
  UseMultipleSelectionReturnValue,
} from "downshift";
import useDropdownLayer from "../hooks/layout/useDropdownLayer";
import cc from "classcat";
import DropdownTrigger from "../DropdownTrigger";
import Button from "../Button";
import MultiSelectItem, { MultiSelectItemProps } from "./MultiSelectItem";
import FieldToken from "../FieldToken";
import Row from "../Row";

const noop = () => {};

type MultiSelectItemElement = React.ReactElement<MultiSelectItemProps>;

/**
 * @param item JSX node
 * @returns string
 */
const itemToString = (item: MultiSelectItemElement | null | undefined) =>
  !item?.props ? "" : item.props.searchValue || item.props.value;

/**
 * Check an item component against the tokens list to see if it's currently selected
 */
const isSelected = (
  selectedItems: MultiSelectItemElement[],
  item: MultiSelectItemElement | null | undefined,
) => selectedItems.map(itemToString).includes(itemToString(item));

/**
 * Gets full item element by its `value` prop
 */
const getSelectedItems = (values: string[], items: MultiSelectItemElement[]) =>
  items.filter((item) => values.includes(item.props.value));

/**
 * @param selectItem full react element of a select item
 * @param userInput most recent thing a user typed while focused on input
 * @returns the string to use for typeahead for each given `selectItem`
 */
const defaultGetTypeAheadString = (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  userInput = "",
  selectItem: MultiSelectItemElement,
) => {
  return selectItem.props.searchValue || selectItem.props.value;
};

export interface MultiSelectSummaryFormatterArgs {
  /** Currently selected item React elements */
  selectedItems: MultiSelectItemElement[];
  /** downshift helper for token props */
  getSelectedItemProps: UseMultipleSelectionReturnValue<MultiSelectItemElement>["getSelectedItemProps"];
  /** Removes a token */
  removeSelectedItem: (item: MultiSelectItemElement) => void;
  /** Flag indicating if the component is disabled */
  disabled: boolean;
  /** Placeholder text when no items are selected */
  label: string;
}

/**
 * Default summary formatter function.
 *
 * If no items are selected, returns the label.
 * Otherwise, returns a container with FieldToken components.
 * Each token displays the tokenLabel (if provided) or falls back to the string value.
 */
const defaultSummaryFormatter = ({
  selectedItems,
  getSelectedItemProps,
  removeSelectedItem,
  disabled,
  label,
}: MultiSelectSummaryFormatterArgs): React.ReactNode => {
  if (selectedItems.length === 0) {
    return label;
  }
  return (
    <div className="nds-multiselect-tokensList" role="list">
      {selectedItems.map((item, i) => {
        const tokenLabel = item.props.tokenLabel || itemToString(item);
        return (
          <FieldToken
            key={`${i}-${tokenLabel}`}
            label={tokenLabel}
            onDismiss={() => removeSelectedItem(item)}
            disabled={disabled}
            {...getSelectedItemProps({ selectedItem: item })}
          />
        );
      })}
    </div>
  );
};

export interface MultiSelectProps<Value extends string = string> {
  /**
   * unique name attribute for the input (used for `id` and `name`).
   * The trigger id falls back to a value derived from `label`.
   */
  name?: string;
  /** Label for the select control */
  label: string;
  /** MultiSelect.Item children */
  children?: React.ReactNode;
  /**
   * When passed, the MultiSelect becomes fully controlled.
   * Use `onSelectedItemsChange` to manage this value.
   */
  selectedItems?: Value[];
  /**
   * Change callback for user actions that select or deselect items.
   * Called with an array of selected item values.
   */
  onSelectedItemsChange?: (values: Value[]) => void;
  /**
   * Disables the input and all user interaction.
   * You may still pass in `selectedItems` if items need to be selected
   * when the input is disabled.
   */
  disabled?: boolean;
  /**
   * Value for the input with the given `name` prop.
   * This should be the value of the field in the submitted form.
   */
  fieldValue?: string;
  /**
   * Error message.
   * When passed, this will cause the trigger to render in error state.
   */
  errorText?: string;
  /** Optional value for `data-testid` attribute */
  testId?: string;
  /** Optional label override for the clear all button */
  clearLabel?: string;
  /** If true, renders a "Clear all" button on the right side of the trigger */
  isClearable?: boolean;
  /**
   * Optional function to format the summary content shown in the trigger.
   * Must return a React node.
   */
  summaryFormatter?: (args: MultiSelectSummaryFormatterArgs) => React.ReactNode;
  /**
   * Function with signature `(userInputValue, selectItemNode) => {}`,
   * used to customize typeahead filtering behavior.
   * See "Changing Typeahead Behavior" story for example.
   */
  getTypeaheadString?: (
    userInput: string,
    selectItem: MultiSelectItemElement,
  ) => string;
}

/**
 * Accessible multiple select control for giving users the ability to select
 * multiple options from a list of options.
 *
 * Typeahead is enabled based on the `value` prop of `MultiSelect.Item`
 * elements passed in. You may also set a custom `searchValue`
 * on each `MultiSelect.Item` for control over typeahead behavior.
 *
 * - isClearable: if true, a "Clear all" button is rendered on the right side of the input.
 * - clearLabel: overridable text for the clear all button.
 * - summaryFormatter: an optional function that receives the number of selected items and an array of labels,
 *         and returns a string summary.
 */
function MultiSelect<Value extends string = string>(
  props: MultiSelectProps<Value>,
): React.JSX.Element;
function MultiSelect({
  name,
  label,
  children,
  // If selectedItems is defined it is controlled; otherwise uncontrolled.
  selectedItems: selectedItemsProp,
  onSelectedItemsChange: onChangeProp = noop,
  disabled = false,
  fieldValue,
  errorText,
  testId,
  clearLabel = "Clear all",
  isClearable = false,
  summaryFormatter = defaultSummaryFormatter,
  getTypeaheadString = defaultGetTypeAheadString,
}: MultiSelectProps): React.JSX.Element {
  // Convert children to an array for easier processing.
  const items = useMemo(
    () => Children.toArray(children) as MultiSelectItemElement[],
    [children],
  );

  // Determine if the component is controlled.
  const isControlled = selectedItemsProp !== undefined;

  /** @see https://www.downshift-js.com/use-multiple-selection/#usage-with-select  */
  const {
    getSelectedItemProps,
    addSelectedItem,
    removeSelectedItem,
    selectedItems,
    setSelectedItems,
  } = useMultipleSelection<MultiSelectItemElement>({
    initialSelectedItems: getSelectedItems(selectedItemsProp || [], items),
    // Runs once per committed change, after React has rendered it. Notifying
    // from a `stateReducer` instead would fire twice when React replays the
    // reducer (e.g. in StrictMode). `setSelectedItems` is only used to sync
    // controlled state and to clear, so it does not notify.
    onSelectedItemsChange: ({ type, selectedItems: newSelectedItems }) => {
      if (
        type ===
          useMultipleSelection.stateChangeTypes.FunctionRemoveSelectedItem ||
        type === useMultipleSelection.stateChangeTypes.FunctionAddSelectedItem
      ) {
        onChangeProp((newSelectedItems ?? []).map(itemToString));
      }
    },
  });

  // Only sync internal state if the component is controlled.
  useEffect(() => {
    if (isControlled) {
      const newSelectedItems = getSelectedItems(selectedItemsProp, items);
      setSelectedItems(newSelectedItems);
    }
  }, [isControlled, selectedItemsProp, items, setSelectedItems]);

  /** @see https://www.downshift-js.com/use-select */
  const {
    isOpen,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    highlightedIndex,
    getItemProps,
    inputValue,
    closeMenu,
  } = useSelect<MultiSelectItemElement>({
    id: name || `nds-multiselect-${label}`,
    items,
    itemToString: (item): string =>
      getTypeaheadString(inputValue || "", item as MultiSelectItemElement),
    stateReducer: (state, actionAndChanges) => {
      const { changes: newChanges, type } = actionAndChanges;
      switch (type) {
        case useSelect.stateChangeTypes.ToggleButtonKeyDownEnter:
        case useSelect.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
        case useSelect.stateChangeTypes.ItemClick:
          return {
            ...newChanges,
            isOpen: true, // keep menu open for users to select more
            highlightedIndex: state.highlightedIndex, // keep highlight in place
          };
        default:
          return newChanges;
      }
    },
    onStateChange: ({ type, selectedItem: newSelectedItem }) => {
      // Toggle selection when an item is clicked or activated via keyboard.
      switch (type) {
        case useSelect.stateChangeTypes.ItemClick:
        case useSelect.stateChangeTypes.ToggleButtonKeyDownEnter:
        case useSelect.stateChangeTypes.ToggleButtonKeyDownSpaceButton:
          if (isSelected(selectedItems, newSelectedItem)) {
            removeSelectedItem(newSelectedItem as MultiSelectItemElement);
          } else if (newSelectedItem) {
            addSelectedItem(newSelectedItem);
          }
          return;
        default:
          return;
      }
    },
  });

  const { anchorProps, layerProps } = useDropdownLayer({
    isOpen,
    setIsOpen: (open) => {
      if (!open) closeMenu();
    },
  });

  /**
   * Generate the content for the trigger using the summaryFormatter.
   * The formatter receives an object with the relevant arguments.
   */
  const triggerLabelContent = useMemo(() => {
    return summaryFormatter({
      selectedItems,
      getSelectedItemProps,
      removeSelectedItem,
      disabled,
      label,
    });
  }, [
    selectedItems,
    getSelectedItemProps,
    removeSelectedItem,
    disabled,
    label,
    summaryFormatter,
  ]);

  const hasClearAll = isClearable && selectedItems.length > 0;

  // A plain string summary is the trigger's label. Anything else (the default
  // token list, custom JSX) may hold controls, so it goes in a slot beside the
  // button, and the field label stays in the button to name it.
  const isSummaryInSlot = typeof triggerLabelContent !== "string";

  // A mouse press on a slot control must not take focus from the trigger,
  // which would close the menu. The control still gets its click.
  const keepTriggerFocus = (e: React.MouseEvent) => e.preventDefault();

  /* eslint-disable jsx-a11y/no-static-element-interactions */
  const triggerStartContent = isSummaryInSlot && (
    <div className="nds-multiselect-summary" onMouseDown={keepTriggerFocus}>
      {triggerLabelContent}
    </div>
  );

  const triggerEndContent = hasClearAll && (
    <span className="nds-multiselect-clearAll" onMouseDown={keepTriggerFocus}>
      <Button
        kind="plain"
        size="xs"
        disabled={disabled}
        onClick={() => {
          if (isControlled) {
            onChangeProp([]);
          } else {
            setSelectedItems([]);
          }
        }}
      >
        {clearLabel}
      </Button>
    </span>
  );
  /* eslint-enable jsx-a11y/no-static-element-interactions */

  return (
    <div className="nds-multiselect" data-testid={testId}>
      {/* Hidden input for form submissions */}
      <input
        type="hidden"
        name={name}
        id={name}
        value={fieldValue || selectedItems.map(itemToString).join(",")}
      />
      <div
        {...(anchorProps as React.HTMLAttributes<HTMLDivElement>)}
        ref={anchorProps.ref as React.Ref<HTMLDivElement>}
      >
        <DropdownTrigger
          disabled={disabled}
          isOpen={isOpen}
          labelText={isSummaryInSlot ? label : triggerLabelContent}
          startContent={triggerStartContent}
          endContent={triggerEndContent}
          errorText={errorText}
          labelProps={{
            ...getLabelProps(),
            // still names the trigger when the summary is shown in its place
            className: cc([
              "nds-dropdownTrigger-label",
              { "nds-dropdownTrigger-label--hidden": isSummaryInSlot },
            ]),
          }}
          {...getToggleButtonProps()}
        />
      </div>
      <div
        className={cc([
          "nds-multiselect-list",
          {
            "nds-multiselect-list--error": !!errorText,
          },
        ])}
        {...layerProps}
        ref={layerProps.ref as React.Ref<HTMLDivElement>}
      >
        <div className="bgColor--white" {...getMenuProps()}>
          {isOpen && (
            <ul className="list--reset">
              {items.map((item, index) => (
                <li
                  key={`item-${index}`}
                  className={cc([
                    "nds-multiselect-item",
                    "alignChild--left--center padding--x--s padding--y--xs",
                    {
                      "nds-select-item--highlighted":
                        highlightedIndex === index,
                      "rounded--top": index === 0,
                      "rounded--bottom": index === items.length - 1,
                    },
                  ])}
                  {...getItemProps({ item, index })}
                  role="option"
                  aria-selected={isSelected(selectedItems, item)}
                >
                  <Row as="span">
                    <Row.Item as="span">{item}</Row.Item>
                    {isSelected(selectedItems, item) && (
                      <Row.Item as="span" shrink>
                        <span className="narmi-icon-check fontSize--xl fontWeight--bold" />
                      </Row.Item>
                    )}
                  </Row>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

MultiSelect.Item = MultiSelectItem;
export default MultiSelect;
