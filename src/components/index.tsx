import { useRef } from 'react';
import { useResize } from './useResize';
// import { BodyContainer } from './body';
import SortableList from './sortable-list';

export function MainLayout() {
  // Ref that tracks whether the SIDEBAR is currently being resized.
  // A ref is useful here because we want a mutable value that does not trigger re-render.
  const isResizing = useRef(false);

  // Horizontal resize hook for the sidebar.
  // - width: current sidebar width in pixels
  // - handlePointerDown / Move / Up: event handlers used by the resize handle button
  const { handlePointerDown, handlePointerMove, handlePointerUp, width } = useResize({
    isResizing,
    defaultWidth: 240,
    axis: 'x',
  });

  // Separate ref for the HEADER resize state.
  // Keeping this separate avoids the sidebar and header sharing the same resize flag.
  const isHeaderResizing = useRef(false);

  // Vertical resize hook for the header.
  // - height: current header height in pixels
  // - axis: 'y' means only the Y axis (height) changes
  const {
    handlePointerDown: handlePointerDownS,
    handlePointerMove: handlePointerMoveS,
    handlePointerUp: handlePointerUpS,
    height,
  } = useResize({
    isResizing: isHeaderResizing,
    defaultHeight: 80,
    axis: 'y',
  });

  return (
    // <main> is the root application container.
    // Semantic meaning:
    // - <main> represents the primary content region of the page.
    // Layout meaning:
    // - It acts like the full-screen shell of the app.
    // Tailwind classes:
    // - flex: turns <main> into a flex container
    // - flex-col: stacks direct children vertically (top to bottom)
    // - w-screen: width = 100vw (full viewport width)
    // - h-screen: height = 100vh (full viewport height)
    // - overflow-hidden: if any child tries to overflow the screen, hide the excess
    <main className="flex flex-col w-screen h-screen overflow-hidden">
      {/*
        <header> is the top area of the app.
        Semantic meaning:
        - <header> identifies introductory or top-level content for this layout section.
        Layout meaning:
        - This is a horizontal bar at the top.
        - Because <main> uses flex-col, this header sits ABOVE the content area below.

        Tailwind classes:
        - w-full: take 100% of the parent's width
        - shrink-0: do not allow flexbox to shrink this element smaller than its set size
        - group: allows child elements to react to hover on this parent via group-hover:*
        - relative: creates a positioning context for absolutely positioned children

        Inline style:
        - style={{ height }} uses the value coming from the resize hook.
      */}
      <header className="w-full shrink-0 bg-blue-400 p-4 group relative" style={{ height }}>
        HEADER
        {/*
          This <button> is the resize handle for the header.
          Why use a button?
          - It is an interactive element by nature.
          - It can receive pointer events.
          - It is better for accessibility than a plain <div> pretending to be interactive.

          Structure idea:
          - The button is placed at the bottom edge of the header.
          - It spans the full width, but is only a few pixels tall.
          - The user drags this strip to resize the header height.

          Tailwind classes:
          - absolute: remove from normal flow and position relative to the header
          - bottom-0 left-0: attach to the bottom-left corner of the header
          - w-full: span entire header width
          - h-2: clickable area is 0.5rem tall
          - cursor-row-resize: show vertical-resize cursor (up/down resize)
          - touch-none: prevents default touch gestures from interfering with drag

          Pseudo-element classes (after:*):
          - after:absolute: position the pseudo-element absolutely
          - after:bottom-0 after:left-0: align the line to the bottom edge
          - after:w-full: make the line stretch across the full width
          - after:h-px: line thickness = 1px
          - after:bg-slate-700: dark gray line color
          - after:opacity-0: line hidden by default
          - after:transition-opacity: fade line in/out smoothly

          Hover behavior:
          - group-hover:after:opacity-100: show the line when hovering the whole header
          - hover:after:opacity-100: also show the line when hovering the handle itself
        */}
        <button
          type="button"
          aria-label="Resize header"
          onPointerDown={(e) => {
            // Mark the header as currently resizing.
            isHeaderResizing.current = true;

            // Let the hook start pointer capture logic.
            handlePointerDownS(e);
          }}
          onPointerMove={handlePointerMoveS}
          onPointerUp={(e) => {
            // Stop resizing mode.
            isHeaderResizing.current = false;

            // Let the hook release pointer capture.
            handlePointerUpS(e);
          }}
          className="
            absolute bottom-0 left-0 w-full h-2 cursor-row-resize
            touch-none
            after:absolute after:bottom-0 after:left-0 after:w-full after:h-px
            after:bg-slate-700 after:opacity-0 after:transition-opacity
            group-hover:after:opacity-100 hover:after:opacity-100
          "
        />
      </header>

      {/*
        This <div> is the bottom region of the app, located BELOW the header.
        Because <main> is flex-col, this div receives the remaining vertical space.

        Tailwind classes:
        - flex: makes this a horizontal flex container for sidebar + body
        - flex-1: take all remaining space left after the header uses its height
        - min-h-0: important in flex layouts; allows children to shrink properly instead of overflowing
        - w-full: full width of parent
        - overflow-hidden: clips any child overflow
        - bg-amber-950: dark background mainly useful for visual debugging / background

        Structural meaning:
        - Inside this div, children are placed side by side because flex defaults to row direction.
        - So <aside> goes on the left and <section> fills the rest.
      */}
      <div className="flex flex-1 min-h-0 w-full overflow-hidden bg-amber-950">
        {/*
          <aside> is the sidebar area.
          Semantic meaning:
          - <aside> is appropriate for side content, navigation, filters, panels, etc.

          Tailwind classes:
          - group: lets nested elements use group-hover for hover effects
          - relative: needed because the resize handle inside is absolutely positioned
          - shrink-0: do not allow flexbox to compress the sidebar automatically
          - h-full: height = 100% of the bottom container's height
          - bg-amber-300: background color

          Inline style:
          - style={{ width }} applies the current width from the resize hook.
        */}
        <aside style={{ width }} className="group relative shrink-0 h-full bg-amber-300">
          {/*
            This inner div is the visible content area of the sidebar.

            Tailwind classes:
            - h-full: fill the sidebar height
            - p-4: internal spacing so text/content does not touch the edges
          */}
          <div className="h-full p-4">SIDEBAR</div>

          {/*
            Sidebar resize handle.
            Structure idea:
            - It is a thin vertical strip attached to the right edge of the sidebar.
            - The visible line is 1px wide.
            - The clickable area is wider (w-3), which makes dragging easier for the user.

            Tailwind classes:
            - absolute: position independently inside the aside
            - top-0 right-0: place handle at top-right corner
            - h-full: full height of the sidebar
            - w-3: clickable strip width = 0.75rem
            - cursor-col-resize: horizontal resize cursor (left/right resize)
            - touch-none: avoid touch scrolling interference

            Pseudo-element classes:
            - after:absolute: pseudo-element positioned absolutely
            - after:top-0 after:right-0: line stays on the right edge
            - after:h-full: full sidebar height
            - after:w-px: line thickness = 1px
            - after:bg-slate-700: line color
            - after:opacity-0: hidden by default
            - after:transition-opacity: fade animation

            Hover behavior:
            - group-hover:after:opacity-100: line appears when sidebar is hovered
            - hover:after:opacity-100: also appears when directly hovering the handle
          */}
          <button
            type="button"
            aria-label="Resize sidebar"
            onPointerDown={(e) => {
              // Mark sidebar resize mode as active.
              isResizing.current = true;

              // Let the hook capture the pointer.
              handlePointerDown(e);
            }}
            onPointerMove={handlePointerMove}
            onPointerUp={(e) => {
              // End sidebar resize mode.
              isResizing.current = false;

              // Let the hook release the pointer.
              handlePointerUp(e);
            }}
            className="
              absolute top-0 right-0 h-full w-2 cursor-col-resize
              touch-none
              after:absolute after:top-0 after:right-0 after:h-full after:w-px
              after:bg-slate-700 after:opacity-0 after:transition-opacity
              group-hover:after:opacity-100 hover:after:opacity-100
            "
          />
        </aside>

        {/*
          <section> is the main body/content region next to the sidebar.
          Semantic meaning:
          - <section> groups a distinct part of the interface.
          - Here it represents the main working area.

          Tailwind classes:
          - flex-1: consume all remaining horizontal space after sidebar width is taken
          - min-w-0: VERY important in flex layouts; allows this area to shrink instead of overflowing horizontally
          - min-h-0: allows nested full-height children to shrink correctly
          - overflow-hidden: keeps BodyContainer visually clipped to this area

          Why min-w-0 and min-h-0 matter:
          - In flexbox, children often keep their “minimum content size” by default.
          - That can make them overflow the parent even when using w-full or h-full.
          - These classes tell the browser it is allowed to shrink this region within the parent.
        */}
        {/* <section className="flex-1 min-w-0 min-h-0 overflow-hidden">
          <BodyContainer />
        </section> */}

        <section className="flex-1 min-w-0 min-h-0 overflow-hidden">
          <SortableList />
        </section>
      </div>
    </main>
  );
}
