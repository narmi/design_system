import React from "react";
import { render } from "@testing-library/react";
import Field from "./index";

import type { FieldVariantProps } from "./types";

/**
 * `kind` is shared by every input-like Field, so its plumbing to the root
 * element's modifier class is covered here in one place.
 */
describe("Field variants", () => {
  const fields: [string, (props: FieldVariantProps) => React.ReactElement][] = [
    [
      "Field.Text",
      (props) => (
        <Field.Text label="Label" value="" onChange={() => {}} {...props} />
      ),
    ],
    [
      "Field.Select",
      (props) => (
        <Field.Select label="Label" value="" onChange={() => {}} {...props}>
          <Field.Select.Item value="a">A</Field.Select.Item>
        </Field.Select>
      ),
    ],
    [
      "Field.Combobox",
      (props) => (
        <Field.Combobox label="Label" value="" onChange={() => {}} {...props}>
          <Field.Combobox.Item value="a">A</Field.Combobox.Item>
        </Field.Combobox>
      ),
    ],
    [
      "Field.MultiSelect",
      (props) => (
        <Field.MultiSelect
          label="Label"
          value={[]}
          onChange={() => {}}
          {...props}
        >
          <Field.MultiSelect.Item value="a">A</Field.MultiSelect.Item>
        </Field.MultiSelect>
      ),
    ],
    [
      "Field.Date",
      (props) => (
        <Field.Date label="Label" value="" onChange={() => {}} {...props} />
      ),
    ],
    [
      "Field.Stepper",
      (props) => (
        <Field.Stepper label="Label" value={1} onChange={() => {}} {...props} />
      ),
    ],
  ];

  const getRoot = (element: React.ReactElement) =>
    render(element).container.querySelector(".nds-field") as HTMLElement;

  describe.each(fields)("%s", (_name, renderField) => {
    it("defaults to the default kind", () => {
      const root = getRoot(renderField({}));

      expect(root).toHaveClass("nds-field--default");
      expect(root).not.toHaveClass("nds-field--borderless");
    });

    it("sets the kind class on the root", () => {
      const root = getRoot(renderField({ kind: "borderless" }));

      expect(root).toHaveClass("nds-field--borderless");
      expect(root).not.toHaveClass("nds-field--default");
    });
  });
});
