import { ReactNode } from "react";
import type { IconName } from "../types/Icon.types";

/** Props shared by every Field subcomponent (Text, Select, future Fields). */
export interface FieldBaseProps {
  id?: string;
  label: string;
  errors?: string[];
  isDisabled?: boolean;
  renderHelperText?: () => ReactNode;
}

/**
 * Visual variant props shared by the input-like Fields (Text, Select,
 * Combobox, MultiSelect, Date, Stepper). Field.Upload defines its own `kind`.
 */
export interface FieldVariantProps {
  /**
   * Visual variant of the field.
   * By default, all fields render with a border.
   *
   * The "borderless" variant may be used on a darker backgrounds where
   * the field's white background provides the shape of the input.
   *
   * @default "default"
   */
  kind?: "default" | "borderless";
}

/** Decoration props used by input-like Fields (currently only Field.Text). */
export interface FieldDecorationProps {
  startIcon?: IconName | null;
  endIcon?: IconName | null;
  startContent?: ReactNode;
  endContent?: ReactNode;
  showClearButton?: boolean;
}

/**
 * Full Field props surface. Kept as an alias for back-compat with any
 * external consumers that import `FieldProps`.
 */
export interface FieldProps
  extends FieldBaseProps, FieldVariantProps, FieldDecorationProps {}
