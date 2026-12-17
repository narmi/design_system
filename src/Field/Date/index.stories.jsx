import React, { useState } from "react";
import { expect, waitFor } from "storybook/test";
import { FieldDate } from "./index";
import Button from "../../Button";
import Dialog from "../../Dialog";

export default {
  title: "Components/Field/Field.Date",
  component: FieldDate,
};

const Template = (args) => {
  const [value, setValue] = useState(args.value || "");
  return (
    <>
      <FieldDate {...args} value={value} onChange={setValue} />
      <p className="fontSize--s fontColor--secondary margin--top--s">
        value: <code>{JSON.stringify(value)}</code>
      </p>
    </>
  );
};

export const Overview = Template.bind({});
Overview.args = {
  id: "start-date",
  label: "Start date",
  value: "",
};
Overview.parameters = {
  docs: {
    description: {
      story:
        "Type a date as `MM/DD/YYYY`, or pick one from the calendar that opens while the field is focused. `value` and `onChange` always use `YYYY-MM-DD`; `onChange` is called with `\"\"` while the field is empty, incomplete or holds a date it can't accept. On phones and tablets the browser's native date picker is used instead (see **Native on touch devices**).",
    },
  },
};

/**
 * `kind` sets the visual variant of the field. The `"borderless"` kind has no styles of its own yet.
 */
export const Kinds = () => {
  const [value, setValue] = useState("");
  return (
    <div>
      <div className="margin--bottom--l">
        <FieldDate
          id="date-kind-default"
          label="Default"
          kind="default"
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="margin--bottom--l">
        <FieldDate
          id="date-kind-borderless"
          label="Borderless"
          kind="borderless"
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
        <FieldDate
          id="date-size-m"
          label="Medium"
          size="m"
          value={value}
          onChange={setValue}
        />
      </div>
      <div className="margin--bottom--l">
        <FieldDate
          id="date-size-s"
          label="Small"
          size="s"
          value={value}
          onChange={setValue}
        />
      </div>
    </div>
  );
};

export const WithValue = Template.bind({});
WithValue.args = {
  id: "with-value",
  label: "Statement date",
  value: "2026-10-14",
};

export const WithMinAndMax = Template.bind({});
WithMinAndMax.args = {
  id: "scheduled",
  label: "Scheduled for",
  value: "",
  minDate: "2026-10-15",
  maxDate: "2026-11-30",
  renderHelperText: () => "Within the next 45 days",
};
WithMinAndMax.parameters = {
  docs: {
    description: {
      story:
        '`minDate` and `maxDate` are inclusive `YYYY-MM-DD` strings. Days outside the range are disabled in the calendar, navigation stops at its edges, and a typed date outside it is reported as `""`.',
    },
  },
};

const isWeekend = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  const day = new Date(y, m - 1, d).getDay();
  return day === 0 || day === 6;
};

export const WithUnavailableDates = Template.bind({});
WithUnavailableDates.args = {
  id: "transfer",
  label: "Transfer date",
  value: "",
  isDateUnavailable: isWeekend,
  renderHelperText: () => "Business days only",
};
WithUnavailableDates.parameters = {
  docs: {
    description: {
      story:
        "`isDateUnavailable` receives each `YYYY-MM-DD` and returns `true` for days that can't be picked. Here weekends are unavailable.",
    },
  },
};

export const CustomFooter = () => {
  const [value, setValue] = useState("");
  return (
    <FieldDate
      id="custom-footer"
      label="Payment date"
      value={value}
      onChange={setValue}
      renderFooter={({ clear, close }) => (
        <>
          <Button kind="secondary" size="s" label="Clear" onClick={clear} />
          <Button kind="primary" size="s" label="Continue" onClick={close} />
        </>
      )}
    />
  );
};
CustomFooter.parameters = {
  docs: {
    description: {
      story:
        "By default the calendar's footer holds a **Clear** and a **Today** button. `renderFooter` replaces it and receives `{ clear, selectToday, close, isTodaySelectable }` so custom buttons can drive the field. Clicking a footer button keeps the calendar open unless it calls `close`.",
    },
  },
};

export const NoFooter = Template.bind({});
NoFooter.args = {
  id: "no-footer",
  label: "Start date",
  value: "",
  renderFooter: () => null,
};
NoFooter.parameters = {
  docs: {
    description: {
      story: "Pass `renderFooter={() => null}` to hide the footer entirely.",
    },
  },
};

export const WithErrors = Template.bind({});
WithErrors.args = {
  id: "with-errors",
  label: "Start date",
  value: "",
  errors: ["Start date is required"],
};

export const Disabled = Template.bind({});
Disabled.args = {
  id: "disabled",
  label: "Start date",
  value: "2026-10-14",
  isDisabled: true,
};

export const InADialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [value, setValue] = useState("");
  return (
    <>
      <Button label="Open dialog" onClick={() => setIsOpen(true)} />
      <Dialog
        title="Schedule a payment"
        isOpen={isOpen}
        onUserDismiss={() => setIsOpen(false)}
      >
        <FieldDate
          id="in-dialog"
          label="Payment date"
          value={value}
          onChange={setValue}
          isPortalled
        />
      </Dialog>
    </>
  );
};
InADialog.parameters = {
  docs: {
    description: {
      story:
        "Set `isPortalled` when the field sits inside a Dialog or Drawer so the calendar layers above it.",
    },
  },
};

export const NativeOnTouchDevices = Template.bind({});
NativeOnTouchDevices.args = {
  id: "native",
  label: "Start date",
  value: "",
  shouldUseNativeOnTouch: true,
};
NativeOnTouchDevices.parameters = {
  docs: {
    description: {
      story:
        'By default, devices whose primary pointer is coarse (`(pointer: coarse)` — phones and tablets, but not a touchscreen laptop driven by a trackpad) get a native `<input type="date">` instead of the calendar. Open this story on a phone, or emulate one in devtools, to see it. Set `shouldUseNativeOnTouch={false}` to always use the calendar. Native pickers can\'t grey out individual days, so an `isDateUnavailable` date is reported as `""` after the fact; show why with `errors`.',
    },
  },
};

export const Narrow = () => {
  const [value, setValue] = useState("");
  return (
    <div style={{ width: 320 }}>
      <FieldDate
        id="narrow"
        label="Start date"
        value={value}
        onChange={setValue}
      />
    </div>
  );
};

/**
 * Interaction test for the keyboard path through the calendar.
 */
export const KeyboardSelection = {
  name: "Interaction: Picks a date with the keyboard",
  render: () => {
    const Controlled = () => {
      const [value, setValue] = useState("2026-10-14");
      return (
        <FieldDate
          id="keyboard"
          label="Start date"
          value={value}
          onChange={setValue}
        />
      );
    };
    return <Controlled />;
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Start date");
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: /selected/i })).toHaveFocus(),
    );

    await userEvent.keyboard("{ArrowRight}{ArrowDown}{Enter}");

    await waitFor(() => expect(input).toHaveValue("10/22/2026"));
    await waitFor(() => expect(input).toHaveFocus());
  },
};

/**
 * Interaction test verifying typed input is parsed and reported.
 */
export const TypedInput = {
  name: "Interaction: Accepts a typed date",
  render: () => {
    const Controlled = () => {
      const [value, setValue] = useState("");
      return (
        <>
          <FieldDate
            id="typed"
            label="Start date"
            value={value}
            onChange={setValue}
          />
          <output data-testid="value">{value}</output>
        </>
      );
    };
    return <Controlled />;
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText("Start date");
    await userEvent.type(input, "10142026");
    await waitFor(() => expect(input).toHaveValue("10/14/2026"));
    await waitFor(() =>
      expect(canvas.getByTestId("value")).toHaveTextContent("2026-10-14"),
    );
  },
};
