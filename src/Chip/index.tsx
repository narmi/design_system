import React, { useEffect, useState } from "react";
import cc from "classcat";
import Row from "../Row";
import Count from "../Count";
import Tooltip from "../Tooltip";
import AsElement from "../util/AsElement";
import type { IconName } from "../types/Icon.types";

export const VALID_KINDS = [
  "info",
  "success",
  "warn",
  "error",
  "primary",
  "secondary",
] as const;

export interface ChipProps {
  /** String to render within chip */
  label: string;
  /** Variant of Chip */
  kind?: (typeof VALID_KINDS)[number];
  /** When an `onDismiss` handler is passed, the Chip will render a close button */
  onDismiss?: (e: React.MouseEvent | React.KeyboardEvent) => void;
  /**
   * When an `onClick` handler is passed, renders the entire Chip as a button.
   * OVERRIDES `onDismiss` - only one click target per chip is allowed.
   */
  onClick?: (e: React.MouseEvent | React.KeyboardEvent) => void;
  /** Icon by name, rendered at Chip start */
  startIcon?: IconName;
  /** Icon by name, rendered at Chip end */
  endIcon?: IconName;
  /** Displays a Count after the `label` */
  count?: string | number;
  /** Adds a border to the badge when `true` */
  hasBorder?: boolean;
  /** Defines the border radius size of the chip */
  radiusSize?: "s" | "m" | "l";
  /** Defines if the label is visible */
  isLabelVisible?: boolean;
  /**
   * Allows the label text to be selected/copied when `true`. Off by default since Chips are
   * typically short filter/status tags where accidental text selection is undesirable, but
   * some Chips (e.g. surfacing an error message) carry content a user may want to copy.
   */
  isLabelSelectable?: boolean;
  /**
   * When `true`, a label that is truncated to fit shows in full in a `Tooltip`
   * on hover or keyboard focus. Labels that fit don't get a tooltip.
   */
  hasTooltipWhenTruncated?: boolean;
}

/**
 * Tracks whether an element's text is cut off, rechecking when the element
 * resizes or its text changes.
 */
const useIsTruncated = (element: HTMLElement | null, text: string) => {
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    if (!element) return undefined;
    const update = () =>
      setIsTruncated(element.scrollWidth > element.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, text]);

  return isTruncated;
};

/**
 * Component for rendering status, filters, selection, and more.
 * A `Chip` may contain between 0 and 1 click targets - never more.
 * Long labels truncate to fit; see `hasTooltipWhenTruncated` to show them in full.
 *
 * Supersedes `Tag`.
 */
const Chip = ({
  label,
  kind = "primary",
  count,
  onDismiss,
  onClick,
  startIcon,
  endIcon,
  hasBorder = false,
  radiusSize = "m",
  isLabelVisible = true,
  isLabelSelectable = false,
  hasTooltipWhenTruncated = false,
}: ChipProps) => {
  const [labelElement, setLabelElement] = useState<HTMLDivElement | null>(null);
  const isLabelTruncated = useIsTruncated(
    hasTooltipWhenTruncated ? labelElement : null,
    label,
  );
  const isButton = typeof onClick === "function";
  const isDismissable = !isButton && typeof onDismiss === "function";
  const countKind = kind === "primary" || kind === "secondary" ? "theme" : kind;

  const chipLabel = (
    <div
      ref={hasTooltipWhenTruncated ? setLabelElement : undefined}
      className={cc([
        "nds-chip-label",
        "whiteSpace--truncate",
        { "nds-chip-label--selectable": isLabelSelectable },
      ])}
    >
      {label}
    </div>
  );

  return (
    <AsElement
      elementType={isButton ? "button" : "div"}
      onClick={isButton ? onClick : undefined}
      type={isButton ? "button" : undefined}
      aria-label={isLabelVisible ? undefined : label}
      className={cc([
        "nds-chip",
        "fontSize--s",
        `nds-chip--${kind}`,
        `fontColor--${kind}`,
        {
          "button--reset": isButton,
          "nds-chip--button": isButton,
          "nds-chip--hasBorder": hasBorder,
          "padding--x--xxs": !isLabelVisible,
        },
        `rounded--all--${radiusSize}`,
      ])}
    >
      <Row alignItems="center" gapSize="xs">
        {startIcon && (
          <Row.Item shrink>
            <span
              className={cc(["nds-chip-icon", `narmi-icon-${startIcon}`])}
            />
          </Row.Item>
        )}
        {isLabelVisible && (
          <Row.Item shrink className="nds-chip-labelItem">
            {hasTooltipWhenTruncated && isLabelTruncated ? (
              // A clickable Chip is already focusable, so its tooltip doesn't
              // add a second tab stop.
              <Tooltip
                text={label}
                wrapperDisplay="block"
                focusable={!isButton}
              >
                {chipLabel}
              </Tooltip>
            ) : (
              chipLabel
            )}
          </Row.Item>
        )}
        {count && (
          <Row.Item shrink>
            <Count kind={countKind} value={count} />
          </Row.Item>
        )}
        {endIcon && (
          <Row.Item shrink>
            <span className={cc(["nds-chip-icon", `narmi-icon-${endIcon}`])} />
          </Row.Item>
        )}
        {isDismissable && (
          <Row.Item shrink>
            <button
              onClick={onDismiss}
              aria-label="Remove chip"
              className={cc([
                "nds-chip-dismiss",
                "nds-chip-icon",
                "button--reset",
                `fontColor--${kind}`,
              ])}
            >
              <span className="narmi-icon-x" />
            </button>
          </Row.Item>
        )}
      </Row>
    </AsElement>
  );
};

export default Chip;
