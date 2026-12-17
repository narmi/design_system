import React, { forwardRef, useRef } from "react";
import cc from "classcat";
import { useField } from "../useField";
import { useMergeRefs } from "../../hooks/util/useMergeRefs";
import { FieldErrors } from "../Errors/index";

import type { FieldBaseProps, FieldVariantProps } from "../types";

export interface FieldStepperProps
  extends
    Omit<FieldBaseProps, "renderHelperText">,
    FieldVariantProps,
    Pick<React.InputHTMLAttributes<HTMLInputElement>, "name" | "onBlur"> {
  /** Current number, or `null` when the input is empty (controlled) */
  value: number | null;
  /** Called with the new number, or `null` when the input is emptied */
  onChange: (value: number | null) => void;
  /** Lowest allowed value */
  min?: number;
  /** Highest allowed value */
  max?: number;
  /**
   * Amount each increment or decrement changes the value by
   * @default 1
   */
  step?: number;
  /**
   * Where the label sits relative to the control: above it, before it or
   * after it. `start` and `end` follow the reading direction.
   * @default "top"
   */
  labelPosition?: "top" | "start" | "end";
  /**
   * Set to `false` to remove the visible label. `label` is still required
   * and remains the control's accessible name.
   * @default true
   */
  showLabel?: boolean;
}

/**
 * Field.Stepper renders a native `<input type="number">` between a decrement
 * and an increment button. The buttons call the input's own `stepDown()` and
 * `stepUp()`, so stepping, the `min`/`max` bounds and keyboard support all
 * come from the browser.
 *
 * `label` is always the input's accessible name, wherever `labelPosition`
 * puts the visible label and whether or not `showLabel` renders it.
 */
export const FieldStepper = forwardRef<HTMLInputElement, FieldStepperProps>(
  (
    {
      label,
      id,
      value,
      onChange,
      min,
      max,
      step,
      labelPosition = "top",
      showLabel = true,
      kind = "default",
      errors = [],
      isDisabled = false,
      name,
      onBlur,
    },
    forwardedRef,
  ) => {
    const { errorId, hasError, controlProps } = useField({
      id,
      errors,
      isDisabled,
    });

    const inputRef = useRef<HTMLInputElement>(null);
    const mergedRefs = useMergeRefs(
      forwardedRef,
      inputRef,
    ) as React.Ref<HTMLInputElement>;

    const toValue = ({ valueAsNumber }: HTMLInputElement) =>
      Number.isNaN(valueAsNumber) ? null : valueAsNumber;

    const stepInput = (method: "stepUp" | "stepDown") => {
      const input = inputRef.current;
      if (!input) return;
      // Native stepping mutates the input. Only the parent can commit the change.
      const previous = input.value;
      input[method]();
      const next = toValue(input);
      input.value = previous;
      onChange(next);
    };

    return (
      <div
        className={cc([
          "nds-field",
          `nds-field--${kind}`,
          {
            "nds-field--isDisabled": isDisabled,
            "nds-field--hasError": hasError,
          },
        ])}
      >
        <div
          className={cc([
            "nds-field-stepper-layout",
            // Without a visible label, the control takes the full width
            `nds-field-stepper-layout--${showLabel ? labelPosition : "top"}`,
          ])}
        >
          {showLabel && (
            <label
              className="nds-field-label nds-field-stepper-label"
              htmlFor={controlProps.id}
            >
              {label}
            </label>
          )}

          <div className="nds-field-input-box nds-field-stepper-box">
            <button
              type="button"
              className="nds-field-stepper-decrement button--reset"
              aria-label={`Decrease ${label}`}
              disabled={isDisabled}
              onClick={() => stepInput("stepDown")}
            >
              <i className="narmi-icon-minus" aria-hidden="true" />
            </button>
            <input
              ref={mergedRefs}
              type="number"
              value={value ?? ""}
              onChange={({ currentTarget }) => onChange(toValue(currentTarget))}
              min={min}
              max={max}
              step={step}
              name={name}
              onBlur={onBlur}
              aria-label={!showLabel ? label : undefined}
              {...controlProps}
            />
            <button
              type="button"
              className="nds-field-stepper-increment button--reset"
              aria-label={`Increase ${label}`}
              disabled={isDisabled}
              onClick={() => stepInput("stepUp")}
            >
              <i className="narmi-icon-plus" aria-hidden="true" />
            </button>
          </div>
        </div>

        <FieldErrors id={errorId} errors={errors} />
      </div>
    );
  },
);

FieldStepper.displayName = "Field.Stepper";
