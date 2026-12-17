import React from "react";
import { render } from "@testing-library/react";
import Field from "./index";

import type { FieldVariantProps } from "./types";

/**
 * `kind` and `size` are shared by every input-like Field, so their plumbing
 * to the root element's modifier classes is covered here in one place.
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
      "Field.Date",
      (props) => (
        <Field.Date label="Label" value="" onChange={() => {}} {...props} />
      ),
    ],
  ];

  const getRoot = (element: React.ReactElement) =>
    render(element).container.querySelector(".nds-field") as HTMLElement;

  describe.each(fields)("%s", (_name, renderField) => {
    it("defaults to the default kind and m size", () => {
      const root = getRoot(renderField({}));

      expect(root).toHaveClass("nds-field--default", "nds-field--m");
      expect(root).not.toHaveClass("nds-field--borderless", "nds-field--s");
    });

    it("sets the kind and size classes on the root", () => {
      const root = getRoot(renderField({ kind: "borderless", size: "s" }));

      expect(root).toHaveClass("nds-field--borderless", "nds-field--s");
      expect(root).not.toHaveClass("nds-field--default", "nds-field--m");
    });
  });
});
