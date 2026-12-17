import React, { useState } from "react";
import { expect } from "storybook/test";
import ProgressBar from "./";
import Row from "../Row";
import Button from "../Button";

const Template = (args) => <ProgressBar {...args} />;

export const Overview = Template.bind({});
Overview.args = {
  percentComplete: 25,
};

export const FullBleed = Template.bind({});
FullBleed.args = {
  fullBleed: true,
  percentComplete: 50,
};
FullBleed.parameters = {
  docs: {
    description: {
      story:
        "The ProgressBar will fill 100% of its parent container. We typically pad our containers, but in the event the ProgressBar should span the whole container width, the `fullBleed` prop flattens the edges of the bar.",
    },
  },
};

export const Animation = () => {
  const [pct, setPct] = useState(0);

  const handleChange = (amount) => {
    if (amount >= 0 && amount <= 100) {
      setPct((p) => p + amount);
    }
  };

  return (
    <>
      <div className="margin--bottom">
        <ProgressBar percentComplete={pct} />
      </div>
      <Row>
        <Row.Item shrink>
          <Button size="xs" label="Add 25%" onClick={() => handleChange(25)} />
        </Row.Item>
        <Row.Item shrink>
          <Button size="xs" label="Add 33%" onClick={() => handleChange(33)} />
        </Row.Item>
        <Row.Item shrink>
          <Button
            kind="secondary"
            size="xs"
            label="Reset"
            onClick={() => setPct(0)}
          />
        </Row.Item>
      </Row>
    </>
  );
};
Animation.parameters = {
  docs: {
    description: {
      story:
        "The bar will animate (ease out) to its new position when `percentComplete` changes. Animation is disabled for users who prefer reduced motion.",
    },
  },
};

const MOUNT_CASES = [
  { caption: "Default: starts from empty", to: 75 },
  { caption: "Continues forward from 50", from: 50, to: 75 },
  { caption: "Continues backward from 75", from: 75, to: 50 },
  { caption: "Same as percentComplete: no mount animation", from: 75, to: 75 },
];

// Keeps the remount button out of sight while leaving it focusable and
// clickable for the interaction test.
const VISUALLY_HIDDEN = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  border: 0,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

const MountCases = () => {
  const [mountCount, setMountCount] = useState(0);

  return (
    <>
      {/* the `key` remounts every ProgressBar, as navigating a flow would */}
      <div key={mountCount}>
        {MOUNT_CASES.map(({ caption, from, to }) => (
          <div key={caption} className="margin--bottom--l">
            <div className="fontSize--s fontColor--secondary margin--bottom--xs">
              {caption}
            </div>
            <ProgressBar percentComplete={to} initialPercentComplete={from} />
          </div>
        ))}
      </div>
      <button
        type="button"
        style={VISUALLY_HIDDEN}
        onClick={() => setMountCount((count) => count + 1)}
      >
        Remount
      </button>
    </>
  );
};

export const StartsFromInitialPercentComplete = {
  name: "Interaction: Starts from initialPercentComplete on mount",
  render: () => <MountCases />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const getFills = () =>
      Array.from(canvasElement.querySelectorAll(".nds-progressbar-fill"));
    // How much of the track the fill covers right now, from 0 to 100
    const shownPct = (fill) => {
      const { m41: offset } = new DOMMatrixReadOnly(
        getComputedStyle(fill).transform,
      );
      return (1 + offset / fill.offsetWidth) * 100;
    };
    const mountTransition = (fill) =>
      fill
        .getAnimations()
        .find((animation) => animation.transitionProperty === "transform");

    const fillsBefore = getFills();
    await userEvent.click(canvas.getByRole("button", { name: "Remount" }));
    const fills = getFills();
    expect(fills).toHaveLength(MOUNT_CASES.length);

    MOUNT_CASES.forEach(({ from = 0, to }, i) => {
      const fill = fills[i];
      // a new element, so this is a mount and not an update
      expect(fill).not.toBe(fillsBefore[i]);

      const transition = mountTransition(fill);
      if (
        from === to ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        expect(transition).toBeUndefined();
      } else {
        // rewind to the first frame: the bar starts at initialPercentComplete
        transition.pause();
        transition.currentTime = 0;
        expect(shownPct(fill)).toBeCloseTo(from, 0);
        transition.finish();
      }
      expect(shownPct(fill)).toBeCloseTo(to, 0);
    });
  },
  parameters: {
    docs: {
      description: {
        story:
          "The bar only animates between values while it stays mounted. A ProgressBar that mounts animates from `initialPercentComplete` (default `0`) to `percentComplete`, so a flow where each page renders its own ProgressBar refills from empty on every page.<br /><br />To make the bar pick up where it left off, pass the progress of the page the user came from as `initialPercentComplete`. This works in both directions. Pass the same value as `percentComplete` to skip the mount animation entirely.",
      },
    },
  },
};

export default {
  title: "Components/ProgressBar",
  component: ProgressBar,
};
