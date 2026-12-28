import { FieldText } from "./Text/index";
import { FieldSelect } from "./Select/index";
import { FieldCombobox } from "./Combobox/index";
import { FieldMultiSelect } from "./MultiSelect/index";
import { FieldUpload } from "./Upload/index";
import { FieldDate } from "./Date/index";
import { FieldStepper } from "./Stepper/index";
import { FIELD_MASKS } from "./masks";

/**
 * Field is a namespace containing form field variants.
 *
 * @example
 * ```tsx
 * // Text input with optional mask
 * <Field.Text label="Price" value={price} onChange={setPrice} mask={Field.MASKS.Currency} />
 *
 * // Select dropdown
 * <Field.Select label="Country" value={country} onChange={setCountry}>
 *   <Field.Select.Item value="us">United States</Field.Select.Item>
 *   <Field.Select.Item value="ca">Canada</Field.Select.Item>
 * </Field.Select>
 *
 * // Date picker (YYYY-MM-DD values)
 * <Field.Date label="Start date" value={date} onChange={setDate} minDate="2026-01-01" />
 *
 * // Number input with increment and decrement
 * <Field.Stepper label="Quantity" value={quantity} onChange={setQuantity} min={0} />
 *
 * // Searchable dropdown
 * <Field.Combobox label="State" value={state} onChange={setState}>
 *   <Field.Combobox.Item value="AL">Alabama</Field.Combobox.Item>
 *   <Field.Combobox.Item value="AK">Alaska</Field.Combobox.Item>
 *   <Field.Combobox.Action label="Add a state" onSelect={openStateForm} />
 * </Field.Combobox>
 *
 * // Dropdown that selects several options, shown as tokens
 * <Field.MultiSelect label="States" value={states} onChange={setStates}>
 *   <Field.MultiSelect.Item value="AL">Alabama</Field.MultiSelect.Item>
 *   <Field.MultiSelect.Item value="AK">Alaska</Field.MultiSelect.Item>
 * </Field.MultiSelect>
 * ```
 */
const Field = {
  Text: FieldText,
  Select: FieldSelect,
  Combobox: FieldCombobox,
  MultiSelect: FieldMultiSelect,
  Upload: FieldUpload,
  Date: FieldDate,
  Stepper: FieldStepper,
  MASKS: FIELD_MASKS,
};

export default Field;
