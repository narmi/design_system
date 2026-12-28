import React, { useState } from "react";
import { expect, screen, waitFor } from "storybook/test";
import { FieldMultiSelect } from "./index";

export default {
  title: "Components/Field/Field.MultiSelect",
  component: FieldMultiSelect,
  // Storybook's object control starts at `{}`, which `errors` can't render
  args: { errors: [] },
};

const COUNTRIES = [
  { value: "us", label: "United States" },
  { value: "ca", label: "Canada" },
  { value: "mx", label: "Mexico" },
  { value: "gb", label: "United Kingdom" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
];

const Template = (args) => {
  const [value, setValue] = useState(args.value || []);
  return (
    <FieldMultiSelect {...args} value={value} onChange={setValue}>
      {COUNTRIES.map(({ value, label }) => (
        <FieldMultiSelect.Item key={value} value={value}>
          {label}
        </FieldMultiSelect.Item>
      ))}
    </FieldMultiSelect>
  );
};

export const Overview = Template.bind({});
Overview.args = {
  label: "Countries",
  placeholder: "Select countries",
};

export const WithValue = Template.bind({});
WithValue.args = {
  label: "Countries",
  value: ["ca", "mx"],
};

/**
 * Tokens wrap onto more rows as needed, and the field grows with them.
 */
export const ManySelections = () => (
  <div style={{ maxWidth: 360 }}>
    <Template label="Countries" value={COUNTRIES.map(({ value }) => value)} />
  </div>
);

/**
 * `kind` sets the visual variant of the field. The `"borderless"` kind has no border
 * until it is hovered, focused or has an error.
 */
export const Kinds = () => (
  // On a grey surface, so the borderless field's white box is visible
  <div className="bgColor--smokeGrey padding--all--l rounded--all">
    <div className="margin--bottom--l">
      <Template
        id="multiselect-kind-default"
        label="Default"
        kind="default"
        placeholder="Select countries"
      />
    </div>
    <div className="margin--bottom--l">
      <Template
        id="multiselect-kind-borderless"
        label="Borderless"
        kind="borderless"
        placeholder="Select countries"
      />
    </div>
  </div>
);

/**
 * By default, a token shows its item's text. Use `tokenLabel` on an item for
 * a shorter token, or when the item's content is not plain text.
 */
export const TokenLabels = () => {
  const [value, setValue] = useState(["checking"]);
  return (
    <FieldMultiSelect label="Accounts" value={value} onChange={setValue}>
      <FieldMultiSelect.Item value="checking" tokenLabel="Checking">
        <div>
          <div className="fontWeight--semibold">Checking</div>
          <div className="fontSize--s">Primary Checking (0123)</div>
        </div>
      </FieldMultiSelect.Item>
      <FieldMultiSelect.Item value="savings" tokenLabel="Savings">
        <div>
          <div className="fontWeight--semibold">Savings</div>
          <div className="fontSize--s">Rainy Day Savings (4567)</div>
        </div>
      </FieldMultiSelect.Item>
    </FieldMultiSelect>
  );
};

export const WithErrors = Template.bind({});
WithErrors.args = {
  label: "Countries",
  placeholder: "Select countries",
  errors: ["Please select at least one country"],
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: "Countries",
  value: ["us", "ca"],
  isDisabled: true,
};

export const WithHelperText = Template.bind({});
WithHelperText.args = {
  label: "Countries",
  placeholder: "Select countries",
  renderHelperText: () => <span>Choose every country you bank in</span>,
};
WithHelperText.parameters = {
  docs: {
    description: {
      story:
        "`renderHelperText` accepts a function returning a ReactNode. The node is rendered at the end of the label row.",
    },
  },
};

/**
 * Interaction test that opens the Field.MultiSelect so Chromatic can snapshot
 * the dropdown. Options render in a dropdown layer, queried via `screen`.
 */
export const Opens = {
  name: "Interaction: Opens on click",
  render: () => (
    <Template label="Countries" placeholder="Select countries" value={["ca"]} />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: /countries/i }));
    await waitFor(() =>
      expect(
        screen.getByRole("option", { name: /united states/i }),
      ).toBeVisible(),
    );
  },
};

/**
 * Interaction test for the selection flow: open, pick two options, and
 * verify both show as tokens while the menu stays open.
 */
export const SelectsOptions = {
  name: "Interaction: Selects multiple options",
  render: () => <Template label="Countries" placeholder="Select countries" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: /countries/i }));
    await waitFor(() =>
      expect(screen.getByRole("option", { name: /canada/i })).toBeVisible(),
    );

    await userEvent.click(screen.getByRole("option", { name: /canada/i }));
    await userEvent.click(screen.getByRole("option", { name: /mexico/i }));

    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: /remove mexico/i }),
      ).toBeVisible(),
    );
    expect(
      canvas.getByRole("button", { name: /remove canada/i }),
    ).toBeVisible();
    expect(screen.getByRole("option", { name: /canada/i })).toBeVisible();
  },
};

/**
 * Interaction test for removal: dismiss one token, then clear the rest.
 */
export const RemovesSelections = {
  name: "Interaction: Removes selections",
  render: () => <Template label="Countries" value={["us", "ca", "mx"]} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /remove canada/i }),
    );
    await waitFor(() =>
      expect(canvas.queryByText("Canada")).not.toBeInTheDocument(),
    );
    expect(canvas.getByText("Mexico")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: /clear all/i }));
    await waitFor(() =>
      expect(canvas.queryByText("Mexico")).not.toBeInTheDocument(),
    );
  },
};
