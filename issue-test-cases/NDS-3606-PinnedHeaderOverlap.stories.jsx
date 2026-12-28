/* eslint-disable react/prop-types */
import React, { useLayoutEffect, useRef } from "react";
import Table from "src/Table";

const storyDescription =
  "Reproduction for NDS-3606. A pinned column's body cells have a " +
  "background, but its header cell did not: the header row of a default " +
  "(`kind` unset) table is transparent. When the table scrolls " +
  "horizontally, the header cells that move beneath the pinned column " +
  "showed through it, so two headers overlapped (`DATA` + `AMOUNT` in the " +
  'ticket). Only `kind="editable"` tables composited their pinned header ' +
  "cell with a color. " +
  "Expected: the pinned header cell covers the headers scrolling beneath " +
  "it, the same way the pinned body cells do. The cover color is " +
  "`--nds-table-surface-bgColor`, which defaults to `--bgColor-white` and " +
  "is set by the consumer when the table sits on another surface.";

const COLUMNS = "92px 229px 121px 157px 214px 146px 225px 214px 119px";

const ROWS = [
  ["1", "TAKOMA PARK PEST", "Collect", "CCD", "0998871111", "October 19"],
  ["1", "MORDANT, INC", "Collect", "CCD", "0998871111", "October 19"],
  ["1", "ROSEMARY CATERING", "Collect", "CCD", "0998871111", "October 19"],
];

/**
 * Scrolls the table's horizontal scroll container on mount so the Data
 * header sits beneath the pinned column, as in the ticket's screenshot.
 */
const useScrollUnderPinnedColumn = (scrollLeft) => {
  const wrapperRef = useRef(null);
  useLayoutEffect(() => {
    const container = wrapperRef.current?.querySelector(
      ".nds-table-scroll-container",
    );
    if (container) container.scrollLeft = scrollLeft;
  }, [scrollLeft]);
  return wrapperRef;
};

const PassthroughTable = ({ pinColumns, kind }) => (
  <Table
    kind={kind}
    pinColumns={pinColumns}
    colVisibility={["*", "*", "*", "*", "*", "*", "*", "*", "*"]}
    colLayout={{ s: COLUMNS, m: COLUMNS, l: COLUMNS }}
  >
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell>Batch #</Table.HeaderCell>
        <Table.HeaderCell>To/From</Table.HeaderCell>
        <Table.HeaderCell>Action</Table.HeaderCell>
        <Table.HeaderCell>SEC code</Table.HeaderCell>
        <Table.HeaderCell>Company ID</Table.HeaderCell>
        <Table.HeaderCell>Effective date</Table.HeaderCell>
        <Table.HeaderCell>Data</Table.HeaderCell>
        <Table.HeaderCell>Trace number</Table.HeaderCell>
        <Table.HeaderCell>Amount</Table.HeaderCell>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {ROWS.map(([batch, name, action, sec, company, date], index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Table.Row key={index}>
          <Table.Cell>{batch}</Table.Cell>
          <Table.Cell>{name}</Table.Cell>
          <Table.Cell>{action}</Table.Cell>
          <Table.Cell>{sec}</Table.Cell>
          <Table.Cell>{company}</Table.Cell>
          <Table.Cell>{date}</Table.Cell>
          <Table.Cell>-</Table.Cell>
          <Table.Cell>09988711000000{index}</Table.Cell>
          <Table.Cell>$31.01</Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table>
);

const Frame = ({ children, scrollLeft, surface, setsSurfaceProperty }) => {
  const wrapperRef = useScrollUnderPinnedColumn(scrollLeft);
  return (
    <div
      ref={wrapperRef}
      style={{
        background: surface,
        padding: "16px",
        // Constrain width so the table scrolls horizontally
        maxWidth: "900px",
        ...(setsSurfaceProperty
          ? { "--nds-table-surface-bgColor": surface }
          : {}),
      }}
    >
      {children}
    </div>
  );
};

const argTypes = {
  scrollLeft: {
    control: { type: "range", min: 0, max: 700, step: 5 },
    description: "Horizontal scroll applied to the table on mount.",
  },
  pinColumns: {
    control: { type: "inline-radio" },
    options: ["start", "end", "both"],
  },
};

export const OnWhiteSurface = ({ scrollLeft, pinColumns }) => (
  <Frame scrollLeft={scrollLeft} surface="var(--bgColor-white)">
    <PassthroughTable pinColumns={pinColumns} />
  </Frame>
);
OnWhiteSurface.args = { scrollLeft: 240, pinColumns: "end" };
OnWhiteSurface.argTypes = argTypes;
OnWhiteSurface.parameters = {
  docs: {
    description: {
      story:
        "Default table on a white surface, scrolled so the `Data` header passes " +
        "beneath the pinned `Amount` header. " +
        "No consumer configuration is needed.",
    },
  },
};

export const OnGreySurfaceWithProperty = ({ scrollLeft, pinColumns }) => (
  <Frame
    scrollLeft={scrollLeft}
    surface="var(--bgColor-blueGrey)"
    setsSurfaceProperty
  >
    <PassthroughTable pinColumns={pinColumns} />
  </Frame>
);
OnGreySurfaceWithProperty.args = { scrollLeft: 240, pinColumns: "end" };
OnGreySurfaceWithProperty.argTypes = argTypes;
OnGreySurfaceWithProperty.parameters = {
  docs: {
    description: {
      story:
        "The table sits on `--bgColor-blueGrey` and an ancestor sets " +
        "`--nds-table-surface-bgColor` to the same color, so the pinned " +
        "header cell blends with the surface.",
    },
  },
};

export const OnGreySurfaceWithoutProperty = ({ scrollLeft, pinColumns }) => (
  <Frame scrollLeft={scrollLeft} surface="var(--bgColor-blueGrey)">
    <PassthroughTable pinColumns={pinColumns} />
  </Frame>
);
OnGreySurfaceWithoutProperty.args = { scrollLeft: 240, pinColumns: "end" };
OnGreySurfaceWithoutProperty.argTypes = argTypes;
OnGreySurfaceWithoutProperty.parameters = {
  docs: {
    description: {
      story:
        "The same grey surface without the property: the pinned header " +
        "cell falls back to white. Headers no longer overlap, but the cell " +
        "is visible against the surface.",
    },
  },
};

export const EditableOnGreySurface = ({ scrollLeft, pinColumns }) => (
  <Frame
    scrollLeft={scrollLeft}
    surface="var(--bgColor-blueGrey)"
    setsSurfaceProperty
  >
    <PassthroughTable pinColumns={pinColumns} kind="editable" />
  </Frame>
);
EditableOnGreySurface.args = { scrollLeft: 240, pinColumns: "end" };
EditableOnGreySurface.argTypes = argTypes;
EditableOnGreySurface.parameters = {
  docs: {
    description: {
      story:
        "Editable tables tint their header row. The pinned header cell " +
        "composites that tint over the same surface color, so it matches " +
        "the rest of the header.",
    },
  },
};

export default {
  title: "NDS-3606 Pinned table header overlap",
  tags: ["!autodocs", "NDS-3606"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: storyDescription,
      },
    },
  },
};
