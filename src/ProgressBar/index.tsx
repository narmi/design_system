import React from "react";
import cc from "classcat";

export interface ProgressBarProps {
  /**
   * Int from 0 to 100
   */
  percentComplete: number;
  /**
   * Int from 0 to 100; where the bar starts when it first appears.
   * The bar animates from here to `percentComplete` on mount.
   *
   * Pass the last known progress when the ProgressBar remounts
   * (e.g. between steps of a flow) so it picks up where it left off
   * instead of animating from empty. Pass the same value as
   * `percentComplete` to skip the mount animation.
   */
  initialPercentComplete?: number;
  /**
   * CSS Value; Total width of progress bar.
   * (e.g. "50%" or "200px")
   */
  totalWidth?: string;
  /**
   * Size (height) of the ProgressBar
   */
  size?: "s" | "m";
  /**
   * Flattens left and right sides of ProgressBar
   * when you want to create a full-bleed effect
   */
  fullBleed?: boolean;
}

const clampPct = (value: number) =>
  Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

/**
 * The fill is positioned purely by CSS custom properties. Movement between
 * values is a CSS transition, and the mount animation is `@starting-style`,
 * so there is no animation state to keep in sync with React's lifecycle.
 */
const ProgressBar = ({
  totalWidth = "100%",
  percentComplete = 0,
  initialPercentComplete = 0,
  size = "m",
  fullBleed = false,
}: ProgressBarProps) => {
  const pct = clampPct(percentComplete);

  return (
    <div
      className={cc([
        "nds-progressbar",
        `nds-progressbar--${size}`,
        {
          "nds-progressbar--fullBleed": fullBleed,
          "nds-progressbar--complete": pct === 100,
        },
      ])}
      style={{ width: `${totalWidth}` }}
    >
      <div
        className="nds-progressbar-fill"
        style={
          {
            "--nds-progressbar-pct": `${pct}%`,
            "--nds-progressbar-from": `${clampPct(initialPercentComplete)}%`,
          } as React.CSSProperties
        }
      />
    </div>
  );
};

export default ProgressBar;
