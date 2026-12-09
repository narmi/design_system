import { useEffect, useState } from "react";

/**
 * Elements that own activation and keyboard focus. Disabled controls still
 * match, so a wrapper never takes over for a control that is switched off.
 */
const CONTROL_SELECTOR = [
  "button",
  "a[href]",
  'input:not([type="hidden"])',
  "select",
  "textarea",
  "summary",
  '[tabindex]:not([tabindex="-1"]):not(input[type="hidden"])',
].join(",");

/**
 * Finds the first control rendered inside the element held by `ref`.
 *
 * For components that wrap content they did not render and must not put a
 * second button or tab stop around a control that is already there.
 *
 * Returns the control, `null` when the content has none, or `undefined`
 * before the first check (the server render and the first client render).
 * Checked again after every render and whenever the content changes itself.
 */
const useNestedControl = (
  ref: React.RefObject<HTMLElement | null>,
): Element | null | undefined => {
  const [control, setControl] = useState<Element | null>();

  const check = () => {
    if (ref.current) setControl(ref.current.querySelector(CONTROL_SELECTOR));
  };

  // Content the caller renders is in the DOM by the time its effects run.
  useEffect(check);

  // Content can also re-render on its own state, without the caller rendering.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new MutationObserver(check);
    observer.observe(ref.current, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["tabindex", "href", "type"],
    });
    return () => observer.disconnect();
  }, [ref]);

  return control;
};

export default useNestedControl;
