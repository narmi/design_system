import React from "react";
import { render } from "@testing-library/react";
import Field from "./index";

import type { FieldVariantProps } from "./types";

/**
 * `kind` and `size` are shared across Fields, so their plumbing to the root
 * element's modifier classes is covered here in one place.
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

  // Field.Upload defines its own `kind`, so it only shares `size`
  describe("Field.Upload", () => {
    const renderUpload = (props: Pick<FieldVariantProps, "size">) => (
      <Field.Upload
        label="Label"
        files={[]}
        onFilesChange={() => {}}
        {...props}
      />
    );

    it("defaults to the m size", () => {
      expect(getRoot(renderUpload({}))).toHaveClass("nds-field--m");
    });

    it("sets the size class on the root", () => {
      const root = getRoot(renderUpload({ size: "s" }));

      expect(root).toHaveClass("nds-field--s");
      expect(root).not.toHaveClass("nds-field--m");
    });
  });
});
