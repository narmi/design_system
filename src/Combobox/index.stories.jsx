/* eslint-disable jsx-a11y/anchor-is-valid,react/jsx-key */
import React, { useState } from "react";
import { expect, screen, waitFor } from "storybook/test";
import Combobox, { VALID_ICON_NAMES } from "./";
import ComboboxItem from "./ComboboxItem";
import ComboboxHeading from "./ComboboxHeading";
import Row from "../Row";
import Dialog from "../Dialog";
import Drawer from "../Drawer";
import { options_states } from "./util";

const Template = (args) => <Combobox {...args} />;

const children = options_states.map((state) => (
  <Combobox.Item key={state} value={state} searchValue={state}>
    {state}
  </Combobox.Item>
));

export const Overview = Template.bind({});
Overview.args = {
  label: "Select your state",
  children,
};

/**
 * Interaction test that opens the Combobox so Chromatic can snapshot
 * the dropdown's placement.
 */
export const Open = {
  name: "Interaction: Opens on click",
  render: () => <Combobox label="Select your state">{children}</Combobox>,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    await waitFor(() =>
      expect(screen.getByRole("option", { name: /alabama/i })).toBeVisible(),
    );
  },
};

/**
 * A consumer can fill the input from outside the dropdown (for example after
 * creating a new recipient in a drawer). Blurring the input must keep that
 * text and select the matching item, rather than clearing it.
 */
const PrefilledFromOutside = () => {
  const [inputValue, setInputValue] = useState("");
  const [value, setValue] = useState("");
  return (
    <Row>
      <Row.Item>
        <Combobox
          label="Select your state"
          inputValue={inputValue}
          onInputChange={setInputValue}
          onChange={setValue}
        >
          {children}
        </Combobox>
        <p className="margin--top--s">
          Selected: <span data-testid="selected-value">{value}</span>
        </p>
      </Row.Item>
      <Row.Item shrink>
        <button type="button" onClick={() => setInputValue("New York")}>
          Fill with New York
        </button>
      </Row.Item>
    </Row>
  );
};

export const KeepsPrefilledInputOnBlur = {
  name: "Interaction: Keeps prefilled input on blur",
  render: () => <PrefilledFromOutside />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Fill with New York" }),
    );
    const input = canvas.getByRole("combobox");
    await expect(input).toHaveValue("New York");

    // focus then blur the input
    await userEvent.click(input);
    await userEvent.tab();

    await waitFor(() => expect(input).toHaveValue("New York"));
    await expect(canvas.getByTestId("selected-value")).toHaveTextContent(
      "New York",
    );
  },
};

export const WithIcon = Template.bind({});
WithIcon.args = {
  label: "Select your state",
  icon: "search",
  children,
};

export const CustomSearchStrings = (args) => (
  <Combobox label={`Favorite Emoji (e.g. "Cactus")`} {...args}>
    <Combobox.Item value="🐪" searchValue="Camel" />
    <Combobox.Item value="📷" searchValue="Camera" />
    <Combobox.Item value="🌵" searchValue="Cactus" />
    <Combobox.Item value="🚬" searchValue="Cigarette" />
    <Combobox.Item value="⭕️" searchValue="Circle Mark" />
    <Combobox.Item value="🥒" searchValue="Cucumber" />
    <Combobox.Item value="🇨🇺" searchValue="Cuban Flag" />
    <Combobox.Item value="🥌" searchValue="Curling Stone" />
    <Combobox.Item value="🐓" searchValue="Chicken" />
    <Combobox.Item value="🎊" searchValue="Confetti Ball" />
    <Combobox.Item value="🧥" searchValue="Coat" />
    <Combobox.Item value="🧁" searchValue="Cupcake" />
  </Combobox>
);
CustomSearchStrings.parameters = {
  docs: {
    description: {
      story:
        "By default typeahead is based on `value`. You may use `searchValue` to explicitly set the string the typeahead should match against.",
    },
  },
};

export const WithHeadings = (args) => (
  <Combobox label="Select Account" {...args}>
    <Combobox.Heading text="Checking" />
    <Combobox.Item
      value="Primary Checking - 4567"
      searchValue="Primary Checking - 4567"
    />
    <Combobox.Item
      value="Secondary Checking - 9876"
      searchValue="Secondary Checking - 9876"
    />
    <Combobox.Heading text="Savings" />
    <Combobox.Item
      value="Primary Savings - 1234"
      searchValue="Primary Savings - 1234"
    />
    <Combobox.Item
      value="Cheese Fund - 5432"
      searchValue="Cheese Fund - 5432"
    />
  </Combobox>
);

export const WithHintHeadings = (args) => (
  <Combobox label="Select Account" {...args}>
    <Combobox.Heading text="Checking" kind="hint" />
    <Combobox.Item
      value="Primary Checking - 4567"
      searchValue="Primary Checking - 4567"
    />
    <Combobox.Item
      value="Secondary Checking - 9876"
      searchValue="Secondary Checking - 9876"
    />
    <Combobox.Heading text="Savings" kind="hint" />
    <Combobox.Item
      value="Primary Savings - 1234"
      searchValue="Primary Savings - 1234"
    />
    <Combobox.Item
      value="Cheese Fund - 5432"
      searchValue="Cheese Fund - 5432"
    />
  </Combobox>
);

export const WithError = Template.bind({});
WithError.args = {
  label: "Select your state",
  errorText: "Can not be blank",
  children,
};

export const NoChildren = Template.bind({});
NoChildren.args = {
  label: "State",
  children: null,
};
NoChildren.parameters = {
  docs: {
    description: {
      story:
        "If no children are passed, the `Combobox` will render a plain input",
    },
  },
};

export const FullyControlled = () => {
  const [inputValue, setInputValue] = useState("");
  const [allItems, setAllItems] = useState([
    "Primary Checking - 4567",
    "Secondary Checking - 9876",
    "Primary Savings - 1234",
    "Cheese Fund - 5432",
  ]);

  return (
    <div>
      <Combobox
        label="Select Account"
        inputValue={inputValue}
        onInputChange={(val) => setInputValue(val)}
      >
        {allItems.map((item, i) => (
          <Combobox.Item key={`${i}-${item}`} value={item} searchValue={item} />
        ))}
      </Combobox>
      <div className="margin--top">
        <Row>
          <Row.Item shrink>
            <button
              className="margin--top"
              onClick={() => {
                setInputValue("");
              }}
            >
              Clear input value
            </button>
          </Row.Item>
          <Row.Item shrink>
            <button
              className="margin--top"
              onClick={() => {
                setAllItems((items) => ["Extra Item!", ...items]);
              }}
            >
              Add an item to the top of the list
            </button>
          </Row.Item>
        </Row>
      </div>
    </div>
  );
};
FullyControlled.parameters = {
  docs: {
    description: {
      story:
        "To fully control the value input, use `inputValue` and `onInputChange`.",
    },
  },
};

export const InADialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(true);
        }}
      >
        Open dialog
      </button>
      <Dialog
        title="Dialog with a Combobox"
        isOpen={isOpen}
        onUserDismiss={() => setIsOpen(false)}
      >
        <Combobox label="Select Account">
          <Combobox.Heading text="Checking" />
          <Combobox.Item
            value="Primary Checking - 4567"
            searchValue="Primary Checking - 4567"
          />
          <Combobox.Item
            value="Secondary Checking - 9876"
            searchValue="Secondary Checking - 9876"
          />
          <Combobox.Item
            value="Other Checking - 1112"
            searchValue="Other Checking - 1112"
          />
          <Combobox.Item
            value="Wow, more Checking - 3112"
            searchValue="Wow, more Checking - 3112"
          />
          <Combobox.Heading text="Savings" />
          <Combobox.Item
            value="Primary Savings - 1234"
            searchValue="Primary Savings - 1234"
          />
          <Combobox.Item
            value="Cheese Fund - 5432"
            searchValue="Cheese Fund - 5432"
          />
        </Combobox>
      </Dialog>
    </>
  );
};

export const WithCategories = Template.bind({});
WithCategories.args = {
  id: "withCategories",
  label: "Transfer to",
  children: [
    <Combobox.Category label="Checking">
      <Combobox.Item searchValue="Business Checking" value="checking1">
        Business Checking - 11234
      </Combobox.Item>
      <Combobox.Item searchValue="Main Checking" value="checking2">
        Main Checking - 13989
      </Combobox.Item>
      <Combobox.Item searchValue="Joint Checking" value="checking3">
        Joint Checking - 14857
      </Combobox.Item>
    </Combobox.Category>,
    <Combobox.Category label="Savings">
      <Combobox.Item searchValue="Business Checking" value="savings1">
        Business Savings - 13938
      </Combobox.Item>
      <Combobox.Item searchValue="Main Savings" value="savings2">
        Main Savings - 48274
      </Combobox.Item>
      <Combobox.Item searchValue="Joint Savings" value="savings3">
        Joint Savings - 48284
      </Combobox.Item>
    </Combobox.Category>,
    <Combobox.Category label="External Accounts">
      <Combobox.Item value="Sasha" searchValue="Sasha">
        Sasha - 84839
      </Combobox.Item>
      <Combobox.Item value="Joan" searchValue="Joan">
        Joan - 36183
      </Combobox.Item>
      <Combobox.Item value="Benoit" searchValue="Benoit">
        Benoit - 53261
      </Combobox.Item>
    </Combobox.Category>,
  ],
};
WithCategories.parameters = {
  docs: {
    description: {
      story:
        "You may group `Combobox.Item` elements by category with `Combobox.Category`. When using categories, you **must** make all direct children of `Combobox` a `Combobox.Category`; no orphan items are allowed when using categories.",
    },
  },
};

export const CustomFiltering = Template.bind({});
CustomFiltering.args = {
  id: "customFiltering",
  label: "Transfer to",
  children: [
    <Combobox.Item searchValue="Main Checking - 67289" value="checking2">
      Main Checking - 67289
    </Combobox.Item>,
    <Combobox.Item searchValue="Joint Checking - 14857" value="checking3">
      Joint Checking - 14857
    </Combobox.Item>,
    <Combobox.Item searchValue="Business Checking - 11234" value="checking1">
      Business Checking - 11234
    </Combobox.Item>,
    <Combobox.Item searchValue="Business Savings - 62947" value="savings1">
      Business Savings - 62947
    </Combobox.Item>,
  ],
  filterItemsByInput: (items, inputVal) =>
    items.filter((item) => {
      const query = (item.props.searchValue || item.props.value).toLowerCase();
      return query.includes(inputVal);
    }),
};
CustomFiltering.parameters = {
  docs: {
    description: {
      story:
        "In this example, a custom `filterItemsByInput` function is used to enable search by either account name OR first four.",
    },
  },
};

export const WithActions = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  return (
    <>
      <Combobox
        label="Select Account"
        inputValue={inputValue}
        onInputChange={(val) => setInputValue(val)}
      >
        <Combobox.Item
          value="Primary Checking - 4567"
          searchValue="Primary Checking - 4567"
        />
        <Combobox.Item
          value="Cheese Fund - 5432"
          searchValue="Cheese Fund - 5432"
        />
        <Combobox.Item
          value="Primary Savings - 1234"
          searchValue="Primary Savings - 1234"
        />
        <Combobox.Item
          value="Secondary Checking - 7892"
          searchValue="Secondary Checking - 7892"
        />
        <Combobox.Action
          onSelect={() => {
            setIsOpen(true);
          }}
          label="Do Action"
        />
      </Combobox>
      <Drawer isOpen={isOpen} onUserDismiss={() => setIsOpen(false)}>
        <div className="padding--y--s">🎬 Action!</div>
      </Drawer>
    </>
  );
};

/** The action stays pinned to the bottom of the list while the options scroll. */
export const WithActionAndManyOptions = () => (
  <Combobox label="State">
    {children}
    <Combobox.Action label="Add a new state" onSelect={() => {}} />
  </Combobox>
);

export const KeepsActionPinnedWhileScrolling = {
  name: "Interaction: Keeps the action pinned while scrolling",
  render: () => <WithActionAndManyOptions />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox"));
    const action = await screen.findByRole("option", {
      name: "Add a new state",
    });
    const layer = action.closest(".nds-combobox-list");
    await expect(layer.scrollHeight).toBeGreaterThan(layer.clientHeight);

    const expectPinned = () => {
      const gap =
        layer.getBoundingClientRect().bottom -
        action.getBoundingClientRect().bottom;
      expect(Math.abs(gap)).toBeLessThanOrEqual(2);
    };
    await waitFor(expectPinned);
    layer.scrollTop = 200;
    await waitFor(expectPinned);
  },
};

export const ScrollingBehavior = () => {
  return (
    <main style={{ height: "200vh" }}>
      <div className="margin--bottom" style={{ marginTop: "100vh" }} />
      <Combobox label="Account">
        <Combobox.Item value="checking1234" searchValue="checking1234">
          Checking (1234)
        </Combobox.Item>
        <Combobox.Item value="savings4321" searchValue="savings4321">
          Savings (4321)
        </Combobox.Item>
        <Combobox.Item value="checking5678" searchValue="checking5678">
          Checking (5678)
        </Combobox.Item>
        <Combobox.Item value="savings9876" searchValue="savings9876">
          Savings (9876)
        </Combobox.Item>
        <Combobox.Item value="money_market2468" searchValue="money_market2468">
          Money Market (2468)
        </Combobox.Item>
        <Combobox.Item value="cd1357" searchValue="cd1357">
          Certificate of Deposit (1357)
        </Combobox.Item>
        <Combobox.Item value="checking9999" searchValue="checking9999">
          Checking (9999)
        </Combobox.Item>
        <Combobox.Item value="savings1111" searchValue="savings1111">
          Savings (1111)
        </Combobox.Item>
        <Combobox.Item value="ira8642" searchValue="ira8642">
          IRA (8642)
        </Combobox.Item>
        <Combobox.Item value="checking7531" searchValue="checking7531">
          Checking (7531)
        </Combobox.Item>
        <Combobox.Item value="savings0246" searchValue="savings0246">
          Savings (0246)
        </Combobox.Item>
        <Combobox.Item value="money_market8024" searchValue="money_market8024">
          Money Market (8024)
        </Combobox.Item>
        <Combobox.Item value="checking3698" searchValue="checking3698">
          Checking (3698)
        </Combobox.Item>
        <Combobox.Item value="savings7410" searchValue="savings7410">
          Savings (7410)
        </Combobox.Item>
        <Combobox.Item value="cd9630" searchValue="cd9630">
          Certificate of Deposit (9630)
        </Combobox.Item>
        <Combobox.Item value="checking1593" searchValue="checking1593">
          Checking (1593)
        </Combobox.Item>
        <Combobox.Item value="savings7529" searchValue="savings7529">
          Savings (7529)
        </Combobox.Item>
        <Combobox.Item value="ira4816" searchValue="ira4816">
          IRA (4816)
        </Combobox.Item>
        <Combobox.Item value="money_market3571" searchValue="money_market3571">
          Money Market (3571)
        </Combobox.Item>
        <Combobox.Item value="checking8642" searchValue="checking8642">
          Checking (8642)
        </Combobox.Item>
      </Combobox>
    </main>
  );
};

export const ClearingSelectionWithAction = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  return (
    <>
      <Combobox
        label="Select Account"
        inputValue={inputValue}
        onInputChange={(val) => setInputValue(val)}
        clearSelectionOnAction={true}
      >
        <Combobox.Item
          value="Primary Checking - 4567"
          searchValue="Primary Checking - 4567"
        />
        <Combobox.Item
          value="Cheese Fund - 5432"
          searchValue="Cheese Fund - 5432"
        />
        <Combobox.Item
          value="Primary Savings - 1234"
          searchValue="Primary Savings - 1234"
        />
        <Combobox.Item
          value="Secondary Checking - 7892"
          searchValue="Secondary Checking - 7892"
        />
        <Combobox.Action
          onSelect={() => {
            setIsOpen(true);
          }}
          label="Do Action"
        />
      </Combobox>
      <Drawer isOpen={isOpen} onUserDismiss={() => setIsOpen(false)}>
        <div className="padding--y--s">🎬 Action!</div>
      </Drawer>
    </>
  );
};

export default {
  title: "Components/Combobox",
  component: Combobox,
  subcomponents: { ComboboxItem, ComboboxHeading },
  argTypes: {
    icon: { options: ["", ...VALID_ICON_NAMES] },
  },
};

export const WithCategoriesInForm = () => {
  const [inputValue, setInputValue] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  return (
    <>
      <div>selected value {selectedValue}</div>
      <Combobox
        label="Select item"
        inputValue={inputValue}
        onChange={(selected) => {
          setSelectedValue(selected);
        }}
        filterItemsByInput={(items, inputVal) => {
          return items.filter((item) => {
            if (!item) return false;
            const query = (
              item.props.searchValue || item.props.value
            ).toLowerCase();
            return query.includes(inputVal);
          });
        }}
        onInputChange={(selected) => {
          setInputValue(selected);
        }}
      >
        <Combobox.Category label="Checking">
          <Combobox.Item searchValue="Business Checking" value="checking1">
            Business Checking - 11234
          </Combobox.Item>
          <Combobox.Item searchValue="Main Checking" value="checking2">
            Main Checking - 13989
          </Combobox.Item>
          <Combobox.Item searchValue="Joint Checking" value="checking3">
            Joint Checking - 14857
          </Combobox.Item>
        </Combobox.Category>
        <Combobox.Category label="Savings">
          <Combobox.Item searchValue="Business Checking" value="savings1">
            Business Savings - 13938
          </Combobox.Item>
          <Combobox.Item searchValue="Main Savings" value="savings2">
            Main Savings - 48274
          </Combobox.Item>
          <Combobox.Item searchValue="Joint Savings" value="savings3">
            Joint Savings - 48284
          </Combobox.Item>
        </Combobox.Category>
        <Combobox.Category label="External Accounts">
          <Combobox.Item value="Sasha" searchValue="Sasha">
            Sasha - 84839
          </Combobox.Item>
          <Combobox.Item value="Joan" searchValue="Joan">
            Joan - 36183
          </Combobox.Item>
          <Combobox.Item value="Benoit" searchValue="Benoit">
            Benoit - 53261
          </Combobox.Item>
        </Combobox.Category>
      </Combobox>
    </>
  );
};

export const WithLongLabels = () => (
  <div style={{ width: "300px" }}>
    <Combobox label="Select an account with a very long label">
      <Combobox.Item
        value="business_checking_12345"
        searchValue="Business Checking - 12345678901234567890"
      >
        This is a very long business checking account name that might wrap to
        multiple lines - 12345678901234567890
      </Combobox.Item>
      <Combobox.Item
        value="personal_savings_abcde"
        searchValue="Personal Savings - ABCDEFGHIJKLMNOPQRSTUVWXYZ"
      >
        A personal savings account with an exceptionally long descriptive label
        for testing width constraints and text wrapping behavior
      </Combobox.Item>
      <Combobox.Item
        value="joint_account_xyz"
        searchValue="Joint Account - XYZ"
      >
        Joint Family Account - Main Household Banking with Extended Description
        for Financial Planning
      </Combobox.Item>
      <Combobox.Item
        value="investment_portfolio"
        searchValue="Investment Portfolio - Retirement Planning 2050"
      >
        Investment Portfolio & Retirement Planning Account with Very Long Name
        for Testing Dropdown Width Constraints
      </Combobox.Item>
    </Combobox>
  </div>
);
WithLongLabels.parameters = {
  docs: {
    description: {
      story:
        "Test how the dropdown handles very long display labels and values. This story verifies width constraints and text wrapping behavior.",
    },
  },
};

export const OverridingMenuHeight = Template.bind({});
OverridingMenuHeight.args = {
  label: "Select your state",
  icon: "search",
  children,
};
