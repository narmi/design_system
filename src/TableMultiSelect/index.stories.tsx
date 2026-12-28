import React, { useState } from "react";
import { expect, screen, waitFor } from "storybook/test";
import TableMultiSelect from ".";
import Table from "../Table";

export default {
  title: "Components/TableMultiSelect",
  component: TableMultiSelect,
};

const mockItems = [
  "Apple",
  "Apricot",
  "Banana",
  "Blueberry",
  "Cherry",
  "Grape",
  "Grapefruit",
  "Lemon",
  "Lime",
  "Mango",
  "Orange",
  "Peach",
  "Pear",
];

type TemplateProps = Partial<
  Omit<React.ComponentProps<typeof TableMultiSelect>, "onChange" | "children">
>;

const Template = ({ value: initialValue = [], ...args }: TemplateProps) => {
  const [value, setValue] = useState(initialValue);
  return (
    <TableMultiSelect
      id="fruit-multiselect"
      label="Select fruits"
      {...args}
      value={value}
      onChange={setValue}
    >
      {mockItems.map((item) => (
        <TableMultiSelect.Item key={item} value={item}>
          {item}
        </TableMultiSelect.Item>
      ))}
    </TableMultiSelect>
  );
};

export const Basic = Template.bind({});
Basic.args = {
  id: "fruit-multiselect",
  label: "Select fruits",
  isDisabled: false,
  hasError: false,
};

/**
 * The cell shows the first selected item and a count of the rest.
 * Hover or focus the field to show its "Clear all" button.
 */
export const PreSelectedValues = () => (
  <Template id="fruit-preselected" value={["Grape", "Lemon", "Mango"]} />
);

/**
 * In a narrow column, the first item is cut short and the count stays in view.
 */
export const NarrowColumn = () => (
  <div style={{ width: 120 }}>
    <Template id="fruit-narrow" value={["Grapefruit", "Blueberry", "Lime"]} />
  </div>
);

/**
 * When an item's content is not plain text, `searchValue` is the text shown
 * in the cell for it.
 */
export const WithCustomContent = () => {
  const [value, setValue] = useState(["checking-001"]);
  return (
    <TableMultiSelect
      id="account-multiselect"
      label="Select accounts"
      value={value}
      onChange={setValue}
    >
      <TableMultiSelect.Item
        value="checking-001"
        searchValue="Checking - ***001"
      >
        <div>
          <div>Checking Account</div>
          <div className="fontSize--xs fontColor--secondary">***001</div>
        </div>
      </TableMultiSelect.Item>
      <TableMultiSelect.Item value="savings-001" searchValue="Savings - ***001">
        <div>
          <div>Savings Account</div>
          <div className="fontSize--xs fontColor--secondary">***001</div>
        </div>
      </TableMultiSelect.Item>
      <TableMultiSelect.Item value="credit-003" searchValue="Credit - ***003">
        <div>
          <div>Credit Card</div>
          <div className="fontSize--xs fontColor--secondary">***003</div>
        </div>
      </TableMultiSelect.Item>
    </TableMultiSelect>
  );
};

export const Disabled = () => (
  <Template id="fruit-disabled" value={["Apple", "Pear"]} isDisabled />
);

export const WithError = () => (
  <Template id="fruit-error" value={["Apple", "Pear"]} hasError />
);

export const InATable = () => {
  const [data, setData] = useState([
    { id: 1, name: "Jane Cooper", teams: ["Engineering", "Design"] },
    { id: 2, name: "Wade Warren", teams: ["Sales"] },
    { id: 3, name: "Esther Howard", teams: [] },
  ]);
  const teams = ["Engineering", "Marketing", "Sales", "Design", "HR"];

  return (
    <Table
      kind="editable"
      colVisibility={["*", "*"]}
      colLayout={{ s: "1fr 1fr", m: "1fr 1fr", l: "1fr 1fr" }}
    >
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Name</Table.HeaderCell>
          <Table.HeaderCell>Teams</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {data.map((row) => (
          <Table.Row key={row.id}>
            <Table.Cell>{row.name}</Table.Cell>
            <Table.Cell>
              <TableMultiSelect
                id={`teams-${row.id}`}
                label={`Teams for ${row.name}`}
                value={row.teams}
                onChange={(next) =>
                  setData((prev) =>
                    prev.map((r) =>
                      r.id === row.id ? { ...r, teams: next } : r,
                    ),
                  )
                }
              >
                {teams.map((team) => (
                  <TableMultiSelect.Item key={team} value={team}>
                    {team}
                  </TableMultiSelect.Item>
                ))}
              </TableMultiSelect>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
};

/**
 * Interaction test that opens the TableMultiSelect so Chromatic can snapshot
 * the dropdown. The menu is portalled to the body, so options are queried
 * via `screen`.
 */
export const Opens = {
  name: "Interaction: Opens on click",
  render: () => <Template id="fruit-open" value={["Apricot"]} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("combobox", { name: /select fruits/i }),
    );
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Apple" })).toBeVisible(),
    );
  },
};

/**
 * Interaction test for the selection flow: open, pick two options, and
 * verify the trigger shows the first with a count while the menu stays open.
 */
export const SelectsOptions = {
  name: "Interaction: Selects multiple options",
  render: () => <Template id="fruit-selects" />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: /select fruits/i });
    await userEvent.click(trigger);
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "Banana" })).toBeVisible(),
    );

    await userEvent.click(screen.getByRole("option", { name: "Banana" }));
    await userEvent.click(screen.getByRole("option", { name: "Cherry" }));

    await waitFor(() => expect(trigger).toHaveTextContent("Banana+1"));
    expect(screen.getByRole("option", { name: "Cherry" })).toBeVisible();
  },
};

/**
 * Interaction test for "Clear all": it empties the field and returns focus
 * to the trigger.
 */
export const ClearsAll = {
  name: "Interaction: Clears all",
  render: () => <Template id="fruit-clears" value={["Apple", "Pear"]} />,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: /select fruits/i });
    await userEvent.click(canvas.getByRole("button", { name: /clear all/i }));

    await waitFor(() => expect(trigger).not.toHaveTextContent("Apple"));
    expect(trigger).toHaveFocus();
  },
};
