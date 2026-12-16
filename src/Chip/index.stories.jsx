/* eslint-disable jsx-a11y/anchor-is-valid,react/jsx-key */
import React from "react";
import Row from "../Row";
import Chip, { VALID_KINDS } from "./";

const Template = (args) => <Chip {...args} />;

export const Overview = Template.bind({});
Overview.args = {
  label: "Label",
  onDismiss: () => {},
  count: 5,
};

export const WithDismiss = () => (
  <>
    <p>
      When an <code>onDismiss</code> handler is passed, a close icon will render
      as a button at the end of the Chip
    </p>
    <Chip label="Dismissable" onDismiss={() => {}} />
  </>
);

export const AsButton = () => (
  <>
    <p>
      When an <code>onClick</code> handler is passed, the entire chip becomes
      clickable.
    </p>
    <Chip label="Clickable Chip" onClick={() => {}} />
  </>
);

export const WithBorder = () => (
  <>
    <p>
      When the <code>hasBorder</code> prop is set to true, a border will be
      rendered based on the `kind` of the Chip.
    </p>
    <Chip kind="warn" label="Bordered" hasBorder={true} />
  </>
);

export const SelectableLabel = () => (
  <>
    <p>
      By default a Chip&apos;s label is not selectable, since Chips are
      typically short filter/status tags. When the{" "}
      <code>isLabelSelectable</code> prop is set to true, the label text can be
      selected/copied — useful when a Chip surfaces content like an error
      message.
    </p>
    <Chip kind="error" label="Selectable error text" isLabelSelectable={true} />
  </>
);

export const RadiusSize = () => (
  <>
    <p>
      The <code>radiusSize</code> prop controls the border radius of the Chip.
      Accepts <code>&quot;s&quot;</code>, <code>&quot;m&quot;</code> (default),
      or <code>&quot;l&quot;</code>.
    </p>
    <Row alignItems="center" gapSize="s">
      {["s", "m", "l"].map((size) => (
        <Row.Item key={size} shrink>
          <Chip label={`radiusSize "${size}"`} radiusSize={size} />
        </Row.Item>
      ))}
    </Row>
  </>
);

export const CustomIcon = () => (
  <>
    <p>
      Chip accepts both a <code>startIcon</code> and <code>endIcon</code> prop.
    </p>
    <Chip
      kind="info"
      label="Trigger Dropdown"
      onClick={() => {}}
      endIcon="chevron-down"
    />
  </>
);

export const IconOnly = () => (
  <>
    <p>
      Chip accepts both a <code>startIcon</code> and <code>endIcon</code> prop.
    </p>
    <Chip kind="info" isLabelVisible={false} onClick={() => {}} endIcon="zap" />
  </>
);

const storyIcons = ["anchor", "wifi", "sun", "phone-off", "moon", "music"];
export const Kinds = () => (
  <ul className="list--reset">
    {VALID_KINDS.map((k, i) => (
      <li key={`${k}-${i}`} className="margin--bottom">
        <Row alignItems="center" gapSize="xs">
          <Row.Item shrink>
            <Chip kind={k} label="Label" />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} label="Label" startIcon={storyIcons[i]} />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} label="Label" count="5" />
          </Row.Item>
          <Row.Item shrink>
            <Chip kind={k} {...Overview.args} />
          </Row.Item>
          <Row.Item shrink>
            <div
              style={{ textTransform: "capitalize" }}
              className="padding--right--xl"
            >
              {k}
            </div>
          </Row.Item>
        </Row>
      </li>
    ))}
  </ul>
);

const longLabel =
  "A very long label that keeps going well past the width of its container";
export const LabelTruncation = () => (
  <>
    <div className="margin--bottom">
      <Chip kind="info" label={`${longLabel} and past the 60ch limit`} />
    </div>
    <div className="margin--bottom" style={{ width: "160px" }}>
      <Chip kind="error" label={longLabel} />
    </div>
    <div className="margin--bottom" style={{ width: "160px" }}>
      <Chip kind="success" label={longLabel} startIcon="sun" count="5" />
    </div>
    <div style={{ width: "160px" }}>
      <Chip kind="warn" label="Short label" />
    </div>
  </>
);
LabelTruncation.parameters = {
  docs: {
    description: {
      story:
        "Long labels truncate with an ellipsis at 60 characters wide, or sooner when the Chip's container is narrower.",
    },
  },
};

export const TooltipWhenTruncated = () => (
  <>
    <div className="margin--bottom" style={{ width: "160px" }}>
      <Chip kind="info" label={longLabel} hasTooltipWhenTruncated />
    </div>
    <div style={{ width: "160px" }}>
      <Chip kind="info" label="Short label" hasTooltipWhenTruncated />
    </div>
  </>
);
TooltipWhenTruncated.parameters = {
  docs: {
    description: {
      story:
        "With `hasTooltipWhenTruncated`, a truncated label shows in full in a Tooltip on hover or keyboard focus. Labels that fit don't get a tooltip.",
    },
  },
};

export default {
  title: "Components/Chip",
  component: Chip,
};
