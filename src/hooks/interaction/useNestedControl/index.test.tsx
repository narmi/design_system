// The fixtures are deliberately bare or invalid markup.
/* eslint-disable jsx-a11y/anchor-has-content, jsx-a11y/anchor-is-valid, jsx-a11y/no-noninteractive-tabindex */
import React, { useRef, useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import useNestedControl from ".";

const Harness = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const control = useNestedControl(ref);
  return (
    <div
      ref={ref}
      data-testid="wrapper"
      data-control={control ? control.tagName.toLowerCase() : String(control)}
    >
      {children}
    </div>
  );
};

const getResult = () => screen.getByTestId("wrapper").dataset.control;

describe("useNestedControl", () => {
  it.each([
    ["a button", <button key="c">x</button>, "button"],
    ["a disabled button", <button key="c" disabled />, "button"],
    ["a link", <a key="c" href="/x" />, "a"],
    ["an input", <input key="c" />, "input"],
    ["an element in the tab order", <span key="c" tabIndex={0} />, "span"],
    ["a control nested in markup", <p key="c">{<select />}</p>, "select"],
  ])("finds %s", (_name, content, expected) => {
    render(<Harness>{content}</Harness>);
    expect(getResult()).toBe(expected);
  });

  it.each([
    ["text", "plain"],
    ["static markup", <span key="c">plain</span>],
    ["an anchor without href", <a key="c">plain</a>],
    ["an element out of the tab order", <span key="c" tabIndex={-1} />],
    ["a role with no tab stop", <span key="c" role="button" />],
  ])("returns null for %s", (_name, content) => {
    render(<Harness>{content}</Harness>);
    expect(getResult()).toBe("null");
  });

  it("returns the first of several controls", () => {
    render(
      <Harness>
        <a href="/x">first</a>
        <button>second</button>
      </Harness>,
    );
    expect(getResult()).toBe("a");
  });

  it("follows the content when it changes", () => {
    const { rerender } = render(<Harness>plain</Harness>);
    expect(getResult()).toBe("null");
    rerender(
      <Harness>
        <button>x</button>
      </Harness>,
    );
    expect(getResult()).toBe("button");
    rerender(<Harness>plain</Harness>);
    expect(getResult()).toBe("null");
  });

  it("follows content that re-renders on its own state", async () => {
    const user = userEvent.setup();
    const renders = vi.fn();
    const Content = () => {
      const [isControl, setIsControl] = useState(false);
      const swap = () => setIsControl((value) => !value);
      return isControl ? (
        <button onClick={swap}>control</button>
      ) : (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <span onClick={swap}>plain</span>
      );
    };
    const Parent = () => {
      renders();
      return (
        <Harness>
          <Content />
        </Harness>
      );
    };
    render(<Parent />);
    expect(getResult()).toBe("null");

    await user.click(screen.getByText("plain"));
    await waitFor(() => expect(getResult()).toBe("button"));

    await user.click(screen.getByText("control"));
    await waitFor(() => expect(getResult()).toBe("null"));

    // the caller never re-rendered; only the content did
    expect(renders).toHaveBeenCalledTimes(1);
  });
});
