import { DragDropProvider } from '@dnd-kit/react';
import { Draggable } from './draggable';
import { Droppable } from './droppable';
import { useState } from 'react';

export function BodyContainer() {
  const [isDropped, setIsDropped] = useState(false);
  return (
    <div className="bg-gray-400 w-full h-full p-3">
      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return;

          const { target } = event.operation;
          setIsDropped(target?.id === 'droppable');
        }}
      >
        <div className="flex gap-2 w-full h-full">
          {!isDropped && <Draggable />}

          <Droppable id="droppable">{isDropped && <Draggable />}</Droppable>
        </div>
      </DragDropProvider>
    </div>
  );
}
