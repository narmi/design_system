import React, { useState } from "react";
import { expect, waitFor } from "storybook/test";
import { FieldText } from "./index";
import { FIELD_MASKS } from "../masks";
import iconSelection from "../../icons/selection.json";

const VALID_ICON_NAMES = iconSelection.icons
  .map((icon) => icon.properties.name)
  .filter(Boolean);

export default {
  title: "Components/Field/Field.Text",
  component: FieldText,
  // Storybook's object control starts at `{}`, which `errors` can't render
  args: { errors: [] },
  argTypes: {
    startIcon: { control: "select", options: [null, ...VALID_ICON_NAMES] },
    endIcon: { control: "select", options: [null, ...VALID_ICON_NAMES] },
  },
};

const Template = (args) => {
  const [value, setValue] = useState(args.value || "");
  return <FieldText {...args} value={value} onChange={setValue} />;
};

export const Overview = Template.bind({});
Overview.args = {
  id: "email",
  label: "Email Address",
  value: "",
};

/**
 * `kind` sets the visual variant of the field. The `"borderless"` kind has no styles of its own yet.
 */
export const Kinds = () => {
  const [value, setValue] = useState("");
  return (
    <div>
      <div className="margin--bottom--l">
        <FieldText
          id="text-kind-default"
          label="Default"
          kind="default"
          placeholder="Enter text"
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="margin--bottom--l">
        <FieldText
          id="text-kind-borderless"
          label="Borderless"
          kind="borderless"
          placeholder="Enter text"
          value={value}
          onChange={setValue}
        />
      </div>
    </div>
  );
};

/**
 * `size` sets the size variant of the field. The `"s"` size has no styles of its own yet.
 */
export const Sizes = () => {
  const [value, setValue] = useState("");
  return (
    <div>
      <div className="margin--bottom--l">
        <FieldText
          id="text-size-m"
          label="Medium"
          size="m"
          placeholder="Enter text"
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="margin--bottom--l">
        <FieldText
          id="text-size-s"
          label="Small"
          size="s"
          placeholder="Enter text"
          value={value}
          onChange={setValue}
        />
      </div>
    </div>
  );
};

/**
 * Interaction test verifying that typing updates the field value.
 */
export const TypesValue = {
  name: "Interaction: Accepts typed input",
  render: () => {
    const ControlledField = () => {
      const [value, setValue] = useState("");
      return (
        <FieldText
          id="full-name"
          label="Full Name"
          value={value}
          onChange={setValue}
        />
      );
    };
    return <ControlledField />;
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: /full name/i });
    await userEvent.type(input, "Ada Lovelace");
    await waitFor(() => expect(input).toHaveValue("Ada Lovelace"));
  },
};

/**
 * Interaction test verifying the clear button empties the field.
 */
export const ClearsValue = {
  name: "Interaction: Clears input on button click",
  render: () => {
    const ClearableField = () => {
      const [value, setValue] = useState("");
      return (
        <FieldText
          id="searchable"
          label="Searchable Text"
          value={value}
          onChange={setValue}
          showClearButton
        />
      );
    };
    return <ClearableField />;
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: /searchable text/i });
    await userEvent.type(input, "hello");
    await waitFor(() => expect(input).toHaveValue("hello"));

    await userEvent.click(canvas.getByRole("button", { name: /clear input/i }));
    await waitFor(() => expect(input).toHaveValue(""));
  },
};

export const WithPlaceholder = Template.bind({});
WithPlaceholder.args = {
  id: "username",
  label: "Username",
  value: "",
  placeholder: "Enter your username",
};

export const WithValue = Template.bind({});
WithValue.args = {
  id: "fullname",
  label: "Full Name",
  value: "Jane Smith",
};

export const WithMask = Template.bind({});
WithMask.args = {
  id: "credit-card",
  label: "Credit Card Number",
  value: "",
  startIcon: "credit-card",
  placeholder: "#### #### #### ####",
  mask: FIELD_MASKS.CCNumber,
};
WithMask.parameters = {
  docs: {
    description: {
      story:
        "`Field.MASKS.CCNumber` is passed to `mask` in this story. The `Field.MASKS` registry contains a number of built in masks for convenience. You may also pass your own valid MakitoOptions directly to the `mask` prop.",
    },
  },
};

export const WithStartIcon = Template.bind({});
WithStartIcon.args = {
  id: "email-icon",
  label: "Email",
  value: "",
  placeholder: "name@example.com",
  startIcon: "mail",
};

export const WithEndIcon = Template.bind({});
WithEndIcon.args = {
  id: "password",
  label: "Password",
  type: "password",
  value: "",
  endIcon: "lock",
};
WithEndIcon.parameters = {
  docs: {
    description: {
      story: 'Password masking is accomplished by passing `type="password"`',
    },
  },
};

export const WithClearButton = () => {
  const [value, setValue] = useState("Sample text");
  return (
    <FieldText
      id="clearable"
      label="Searchable Text"
      value={value}
      onChange={setValue}
      showClearButton
      placeholder="Type to search..."
    />
  );
};
WithClearButton.parameters = {
  docs: {
    description: {
      story:
        "The clear button is only shown when the field has a value and is not disabled. Click the button to clear the input.",
    },
  },
};

export const WithErrors = Template.bind({});
WithErrors.args = {
  id: "email-error",
  label: "Email Address",
  value: "invalid-email",
  errors: ["Please enter a valid email address"],
};

export const WithMultipleErrors = Template.bind({});
WithMultipleErrors.args = {
  id: "password-validation",
  label: "Password",
  value: "weak",
  errors: [
    "Password must be at least 8 characters",
    "Password must include a number",
    "Password must include a special character",
  ],
};

export const Disabled = Template.bind({});
Disabled.args = {
  id: "disabled-field",
  label: "Disabled Field",
  value: "Cannot edit this",
  isDisabled: true,
};

export const DisabledWithError = Template.bind({});
DisabledWithError.args = {
  id: "disabled-error",
  label: "Disabled with Error",
  value: "Cannot edit",
  isDisabled: true,
  errors: ["This field has an error"],
};

export const WithEndContent = () => {
  const [value, setValue] = useState("");
  return (
    <FieldText
      id="percentage"
      label="Discount"
      value={value}
      onChange={setValue}
      endContent={
        <span style={{ color: "var(--font-color-secondary)" }}>%</span>
      }
      placeholder="0"
    />
  );
};
WithEndContent.parameters = {
  docs: {
    description: {
      story:
        "Use `endContent` to display decorative content at the end of the input.",
    },
  },
};

export const WithHelperText = () => {
  const [value, setValue] = useState("");
  return (
    <FieldText
      id="username-helper"
      label="Username"
      value={value}
      onChange={setValue}
      placeholder="Enter your username"
      renderHelperText={() => (
        <span>Must be 3-20 characters, letters and numbers only</span>
      )}
    />
  );
};
WithHelperText.parameters = {
  docs: {
    description: {
      story:
        "`renderHelperText` accepts a function returning a ReactNode. The node is rendered at the end of the label row.",
    },
  },
};

export const FullyDecorated = () => {
  const [value, setValue] = useState("(555) 123-4567");
  return (
    <FieldText
      id="phone"
      label="Phone Number"
      value={value}
      onChange={setValue}
      startIcon="phone"
      showClearButton
      placeholder="(###) ###-####"
      mask={FIELD_MASKS.Phone}
    />
  );
};
FullyDecorated.parameters = {
  docs: {
    description: {
      story:
        "This example combines multiple features: icons, clear button, placeholder text, and input masking.",
    },
  },
};
