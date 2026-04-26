import { useDroppable } from '@dnd-kit/react';
import type { ReactNode } from 'react';

interface Props {
  id: string;
  children: ReactNode;
}

export function Droppable({ id, children }: Props) {
  const { ref } = useDroppable({
    id,
  });

  return (
    <div className="w-full">
      <div
        ref={ref}
        className={`
        size-1/2
        transition-colors
        flex flex-col gap-1 items-center justify-center
        ${!children ? 'bg-gray-300' : 'bg-amber-200'}
      `}
      >
        <span>Droppable</span>
        {children}
      </div>
    </div>
  );
}
