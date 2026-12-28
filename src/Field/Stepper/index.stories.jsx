import React, { useState } from "react";
import { FieldStepper } from "./index";

export default {
  title: "Components/Field/Field.Stepper",
  component: FieldStepper,
};

const Template = (args) => {
  const [value, setValue] = useState(args.value ?? null);
  return (
    <>
      <FieldStepper {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>
  );
};

export const Overview = Template.bind({});
Overview.args = {
  id: "rewards-checking",
  label: "Rewards Checking",
  value: 1,
};

/**
 * `kind` sets the visual variant of the field. The `"borderless"` kind has no border
 * until it is hovered, focused or has an error.
 */
export const Kinds = () => {
  const [value, setValue] = useState(1);
  return (
    // On a grey surface, so the borderless field's white box is visible
    <div className="bgColor--smokeGrey padding--all--l rounded--all">
      <div className="margin--bottom--l">
        <FieldStepper
          id="stepper-kind-default"
          label="Default"
          kind="default"
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="margin--bottom--l">
        <FieldStepper
          id="stepper-kind-borderless"
          label="Borderless"
          kind="borderless"
          value={value}
          onChange={setValue}
        />
      </div>
    </div>
  );
};

export const WithMinAndMax = Template.bind({});
WithMinAndMax.args = {
  id: "with-min-and-max",
  label: "Savings and Checking",
  value: 2,
  min: 0,
  max: 5,
};

export const LabelAtStart = Template.bind({});
LabelAtStart.args = {
  id: "label-at-start",
  label: "Rewards Checking",
  value: 2,
  labelPosition: "start",
};
LabelAtStart.parameters = {
  docs: {
    description: {
      story:
        "`labelPosition` places the label above the control (`top`, the default), before it (`start`) or after it (`end`).",
    },
  },
};

export const LabelAtEnd = Template.bind({});
LabelAtEnd.args = {
  id: "label-at-end",
  label: "Rewards Checking",
  value: 2,
  labelPosition: "end",
};

export const HiddenLabel = Template.bind({});
HiddenLabel.args = {
  id: "hidden-label",
  label: "Rewards Checking",
  value: 1,
  showLabel: false,
};
HiddenLabel.parameters = {
  docs: {
    description: {
      story:
        "`showLabel={false}` removes the visible label. `label` is still required: it stays the input's accessible name.",
    },
  },
};

export const WithErrors = Template.bind({});
WithErrors.args = {
  id: "with-errors",
  label: "Rewards Checking",
  value: 0,
  errors: ["Choose at least one account"],
};

export const Disabled = Template.bind({});
Disabled.args = {
  id: "disabled",
  label: "Rewards Checking",
  value: 1,
  isDisabled: true,
};
