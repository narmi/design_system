import React, { useState } from "react";
import {
  render,
  screen,
  fireEvent,
  act,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Popover from "./";

const TRIGGER_TEXT = "Toggle Popover";
const CONTENT_TEXT = "Popover content";

const renderButtonTrigger = () => <button type="button">{TRIGGER_TEXT}</button>;

const renderPopover = (props) =>
  render(
    <Popover
      content={<p>{CONTENT_TEXT}</p>}
      renderTrigger={renderButtonTrigger}
      {...props}
    />,
  );

const renderPlainPopover = (props) =>
  renderPopover({ renderTrigger: () => <span>{TRIGGER_TEXT}</span>, ...props });

const getWrapper = () => screen.getByTestId("nds-popover-trigger");
const getButton = () => screen.getByRole("button", { name: TRIGGER_TEXT });
const queryContent = () => screen.queryByText(CONTENT_TEXT);

const ACTIVATIONS = [
  ["pointer click", (user) => user.click(getButton())],
  ["Enter", (user) => user.keyboard("{Enter}")],
  ["Space", (user) => user.keyboard(" ")],
];

describe("Popover", () => {
  it("renders the trigger without errors", () => {
    renderPopover();
    expect(getButton()).toBeInTheDocument();
  });

  it("supports the legacy `children` trigger", async () => {
    const user = userEvent.setup();
    render(
      <Popover content={<p>{CONTENT_TEXT}</p>}>
        <button type="button">{TRIGGER_TEXT}</button>
      </Popover>,
    );
    await user.click(getButton());
    expect(queryContent()).toBeInTheDocument();
  });

  describe("with a native button trigger", () => {
    it("is the only button, and carries the popup state", async () => {
      const user = userEvent.setup();
      renderPopover();
      expect(screen.getAllByRole("button")).toHaveLength(1);
      expect(getWrapper()).not.toHaveAttribute("role");
      expect(getWrapper()).not.toHaveAttribute("tabindex");
      expect(getWrapper()).not.toHaveAttribute("aria-expanded");
      expect(getButton()).toHaveAttribute("aria-haspopup", "true");
      expect(getButton()).toHaveAttribute("aria-expanded", "false");
      await user.click(getButton());
      expect(getButton()).toHaveAttribute("aria-expanded", "true");
    });

    it.each(ACTIVATIONS)("toggles once per %s", async (_name, activate) => {
      const user = userEvent.setup();
      renderPopover();
      await user.tab();
      expect(getButton()).toHaveFocus();
      await activate(user);
      expect(queryContent()).toBeInTheDocument();
      await activate(user);
      expect(queryContent()).not.toBeInTheDocument();
    });

    it.each(ACTIVATIONS)(
      "calls each controlled callback once on %s",
      async (_name, activate) => {
        const user = userEvent.setup();
        const onUserEnable = vi.fn();
        const onUserDismiss = vi.fn();
        const props = { onUserEnable, onUserDismiss };
        const { rerender } = renderPopover({ ...props, isOpen: false });
        await user.tab();
        await activate(user);
        expect(onUserEnable).toHaveBeenCalledTimes(1);
        expect(onUserDismiss).not.toHaveBeenCalled();

        rerender(
          <Popover
            content={<p>{CONTENT_TEXT}</p>}
            renderTrigger={renderButtonTrigger}
            {...props}
            isOpen={true}
          />,
        );
        await activate(user);
        expect(onUserEnable).toHaveBeenCalledTimes(1);
        expect(onUserDismiss).toHaveBeenCalledTimes(1);
      },
    );

    it("does not make the wrapper a button when the trigger is disabled", async () => {
      const user = userEvent.setup();
      renderPopover({
        renderTrigger: () => (
          <button type="button" disabled>
            {TRIGGER_TEXT}
          </button>
        ),
      });
      expect(getWrapper()).not.toHaveAttribute("tabindex");
      await user.click(getButton());
      expect(queryContent()).not.toBeInTheDocument();
    });
  });

  describe("with plain trigger content", () => {
    it("makes the wrapper the button", () => {
      renderPlainPopover();
      expect(getWrapper()).toBe(getButton());
      expect(getWrapper()).toHaveAttribute("tabindex", "0");
      expect(getWrapper()).toHaveAttribute("aria-haspopup", "true");
      expect(getWrapper()).toHaveAttribute("aria-expanded", "false");
    });

    it.each(ACTIVATIONS)("toggles once per %s", async (_name, activate) => {
      const user = userEvent.setup();
      renderPlainPopover();
      await user.tab();
      expect(getWrapper()).toHaveFocus();
      await activate(user);
      expect(queryContent()).toBeInTheDocument();
      expect(getWrapper()).toHaveAttribute("aria-expanded", "true");
      await activate(user);
      expect(queryContent()).not.toBeInTheDocument();
    });

    it.each(ACTIVATIONS)(
      "calls onUserEnable once when controlled, on %s",
      async (_name, activate) => {
        const user = userEvent.setup();
        const onUserEnable = vi.fn();
        renderPlainPopover({ isOpen: false, onUserEnable });
        await user.tab();
        await activate(user);
        expect(onUserEnable).toHaveBeenCalledTimes(1);
      },
    );
  });

  it("keeps up with a trigger that swaps its own content", async () => {
    const user = userEvent.setup();
    let finishLoading;
    const Trigger = () => {
      const [isLoaded, setIsLoaded] = useState(false);
      finishLoading = () => setIsLoaded(true);
      return isLoaded ? (
        <button type="button">{TRIGGER_TEXT}</button>
      ) : (
        <span>Loading</span>
      );
    };
    renderPopover({ renderTrigger: () => <Trigger /> });
    expect(getWrapper()).toHaveAttribute("role", "button");

    // only the trigger re-renders; Popover does not
    act(() => finishLoading());

    await waitFor(() => expect(getWrapper()).not.toHaveAttribute("role"));
    expect(getButton()).toHaveAttribute("aria-expanded", "false");
    await user.click(getButton());
    expect(getButton()).toHaveAttribute("aria-expanded", "true");
  });

  it("dismisses popover on outside click", () => {
    renderPopover();
    fireEvent.click(getButton());
    expect(queryContent()).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(queryContent()).not.toBeInTheDocument();
  });

  it("dismisses popover on escape key", () => {
    renderPopover();
    fireEvent.click(getButton());
    expect(queryContent()).toBeInTheDocument();
    fireEvent.keyDown(getButton(), { key: "Escape" });
    expect(queryContent()).not.toBeInTheDocument();
  });

  it("shows popover on controlled", () => {
    renderPopover({ isOpen: true });
    expect(queryContent()).toBeInTheDocument();
  });

  it("calls onUserDismiss on escape key", () => {
    const onUserDismiss = vi.fn();
    renderPopover({ isOpen: true, onUserDismiss });
    expect(queryContent()).toBeInTheDocument();
    act(() => fireEvent.keyDown(getButton(), { key: "Escape" }));
    expect(queryContent()).toBeInTheDocument();

    expect(onUserDismiss).toHaveBeenCalledTimes(1);
  });

  it("calls onUserDismiss on outside click", () => {
    const onUserDismiss = vi.fn();
    renderPopover({ onUserDismiss });
    act(() => fireEvent.click(getButton()));
    expect(queryContent()).toBeInTheDocument();
    act(() => fireEvent.mouseDown(document.body));
    expect(queryContent()).not.toBeInTheDocument();

    expect(onUserDismiss).toHaveBeenCalledTimes(1);
  });
});
