import React from "react";
import PropTypes from "prop-types";
import cc from "classcat";

const noop = () => {};

export interface FieldTokenProps {
  /** Label text of tag. */
  label: string;
  /**
   * Callback for user dismissal action,
   * called with token label as the argument
   */
  onDismiss?: (label: string) => void;
  /** Optional value for `data-testid` attribute */
  testId?: string;
  /**
   * Disabled state for FieldToken
   */
  disabled?: boolean;
  /**
   * Makes the token itself focusable.
   * Use with `onKeyDown` when a parent moves focus between tokens with the keyboard.
   */
  tabIndex?: number;
  /** Click handler for the token itself. Not called when the dismiss button is clicked. */
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  /** Key down handler for the token itself */
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
}

/**
 * Shared component to render "tokens" inside inputs, active filters,
 * or other user selections we want to tokenize.
 */
const FieldToken = React.forwardRef<HTMLDivElement, FieldTokenProps>(
  function FieldToken(
    {
      label,
      onDismiss = noop,
      disabled = false,
      testId,
      tabIndex,
      onClick,
      onKeyDown,
    },
    forwardedRef,
  ) {
    return (
      // A parent that moves focus between tokens with the arrow keys
      // (e.g. Field.MultiSelect) needs the token itself to take focus and keys
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
      <div
        ref={forwardedRef}
        role="listitem"
        className={cc([
          "nds-fieldToken",
          "padding--y--none",
          "padding--left--s",
          "padding--right--xs",
          "rounded--all--m",
          "fontSize--xs",
          "fontWeight--semibold",
          {
            "nds-fieldToken--disabled": disabled,
          },
        ])}
        data-testid={testId}
        tabIndex={tabIndex}
        onClick={onClick}
        onKeyDown={onKeyDown}
      >
        <div className="whiteSpace--truncate" style={{ userSelect: "none" }}>
          {label}
        </div>
        {!disabled && (
          <div
            className="narmi-icon-x margin--left--xs"
            role="button"
            aria-label={`Remove ${label}`}
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onDismiss(label);
            }}
            onKeyUp={({ key }) => {
              if (key === "Enter" || key === " ") {
                onDismiss(label);
              }
            }}
          />
        )}
      </div>
    );
  },
);

FieldToken.propTypes = {
  /** Label text of tag. */
  label: PropTypes.string.isRequired,
  /**
   * Callback for user dismissal action,
   * called with token label as the argument
   */
  onDismiss: PropTypes.func,
  /** Optional value for `data-testid` attribute */
  testId: PropTypes.string,
  /**
   * Disabled state for FieldToken
   */
  disabled: PropTypes.bool,
  /**
   * Makes the token itself focusable.
   * Use with `onKeyDown` when a parent moves focus between tokens with the keyboard.
   */
  tabIndex: PropTypes.number,
  /** Click handler for the token itself. Not called when the dismiss button is clicked. */
  onClick: PropTypes.func,
  /** Key down handler for the token itself */
  onKeyDown: PropTypes.func,
};

export default FieldToken;
