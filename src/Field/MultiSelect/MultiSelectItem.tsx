import React from "react";

export interface FieldMultiSelectItemProps {
  /** The value added to or removed from the field's `value` when this item is picked */
  value: string;
  /**
   * Text shown in this item's token, and matched against as the user types.
   * Defaults to `children` when it's a string, otherwise `value`.
   */
  tokenLabel?: string;
  /** Display content for the option */
  children: React.ReactNode;
}

/**
 * Compound child for Field.MultiSelect.
 * Renders its children directly — all positioning and interaction
 * is handled by the parent FieldMultiSelect via downshift.
 */
const FieldMultiSelectItem: React.FC<FieldMultiSelectItemProps> = ({
  children,
}) => <>{children}</>;

FieldMultiSelectItem.displayName = "Field.MultiSelect.Item";

export default FieldMultiSelectItem;
