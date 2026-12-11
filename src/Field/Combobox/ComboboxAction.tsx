import React from "react";

export interface FieldComboboxActionProps {
  /** Text shown for the action, after a plus icon */
  label: string;
  /** Called when the user picks the action. It never changes the field's value. */
  onSelect: () => void;
}

/**
 * Compound child for Field.Combobox.
 * Shows after the options whatever the user has typed, and runs `onSelect`
 * when picked, for example to open a form that adds a new option.
 * Rendering is handled by the parent FieldCombobox.
 */
const FieldComboboxAction: React.FC<FieldComboboxActionProps> = () => null;

FieldComboboxAction.displayName = "Field.Combobox.Action";

export default FieldComboboxAction;
