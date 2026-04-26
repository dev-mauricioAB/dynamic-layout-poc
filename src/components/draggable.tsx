import { useDraggable } from '@dnd-kit/react';

export function Draggable() {
  const { ref } = useDraggable({
    id: 'draggable',
  });

  return (
    <button type="button" className="bg-purple-400 size-20" ref={ref}>
      Draggable
    </button>
  );
}
