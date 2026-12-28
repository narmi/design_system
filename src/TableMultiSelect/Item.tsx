import React from "react";

export interface TableMultiSelectItemProps {
  /** The value added to or removed from the field's `value` when this item is picked */
  value: string;
  /**
   * Text shown in the cell when this item is selected, and matched against
   * as the user types. Defaults to `children` when it's a string,
   * otherwise `value`.
   */
  searchValue?: string;
  /** Display content for the option. Defaults to `value`. */
  children?: React.ReactNode;
}

const TableMultiSelectItem: React.FC<TableMultiSelectItemProps> = ({
  children,
  value,
}) => <>{children || value}</>;
TableMultiSelectItem.displayName = "TableMultiSelect.Item";

export default TableMultiSelectItem;
