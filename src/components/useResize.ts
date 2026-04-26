import { useState } from 'react';

interface Props {
  // A mutable ref coming from the parent component.
  // The parent decides when resizing starts/stops by changing isResizing.current.
  // Because this is a ref, updating .current does not trigger re-render.
  isResizing: React.RefObject<boolean>;

  // Initial width of the resizable element.
  // Used only on the first render.
  defaultWidth?: number;

  // Initial height of the resizable element.
  // Used only on the first render.
  defaultHeight?: number;

  // Defines which direction the hook should resize:
  // 'x'    = width only
  // 'y'    = height only
  // 'both' = width and height at the same time
  axis?: 'x' | 'y' | 'both';
}

export function useResize({
  isResizing,
  defaultWidth = 240,
  defaultHeight = 240,
  axis = 'x',
}: Props) {
  // Stores current width in React state.
  // Calling setWidth causes React to re-render.
  const [width, setWidth] = useState(defaultWidth);

  // Stores current height in React state.
  // Calling setHeight causes React to re-render.
  const [height, setHeight] = useState(defaultHeight);

  function handlePointerDown(e: React.PointerEvent<HTMLButtonElement>) {
    // Tell the browser to keep sending pointer events
    // to this same element even if the mouse/pointer
    // leaves the element while dragging.
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLButtonElement>) {
    // If the parent says "we are not resizing now",
    // stop here and ignore this movement.
    if (!isResizing.current) return;

    // Resize width when axis is horizontal or both.
    if (axis === 'x' || axis === 'both') {
      // Minimum width allowed.
      const minWidth = 100;

      // Maximum width allowed.
      const maxWidth = 500;

      // e.clientX is the pointer position on the X axis
      // relative to the viewport's left edge.
      //
      // Math.max(e.clientX, minWidth)
      // ensures the value never goes below minWidth.
      //
      // Math.min(..., maxWidth)
      // ensures the value never goes above maxWidth.
      //
      // Final result: width is always clamped
      // between 90 and 500.
      const newWidth = Math.min(Math.max(e.clientX, minWidth), maxWidth);

      // Save the new width into state.
      setWidth(newWidth);
    }

    // Resize height when axis is vertical or both.
    if (axis === 'y' || axis === 'both') {
      // Minimum height allowed.
      const minHeight = 90;

      // Maximum height allowed.
      const maxHeight = 500;

      // e.clientY is the pointer position on the Y axis
      // relative to the viewport's top edge.
      //
      // Same clamp logic as width:
      // never smaller than minHeight
      // and never larger than maxHeight.
      const newHeight = Math.min(Math.max(e.clientY, minHeight), maxHeight);

      // Save the new height into state.
      setHeight(newHeight);
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLButtonElement>) {
    // Release the pointer capture because dragging is finished.
    // After this, the browser no longer forces events
    // to keep going to this element.
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  // Return everything the component needs:
  // - width and height values
  // - pointer handlers to attach on the resize handle
  return {
    width,
    height,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
