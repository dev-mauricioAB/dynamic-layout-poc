import { useSortable } from '@dnd-kit/react/sortable';
import { createCards, randomColor } from '../utils/card-colors';

interface Props {
  id: string;
  index: number;
}

function Sortable({ id, index }: Props) {
  const { ref } = useSortable({ id, index });

  return (
    <li ref={ref} className="p-3" style={{ backgroundColor: randomColor() }}>
      Item {id}
    </li>
  );
}

export default function SortableList() {
  const items = createCards(4);

  return (
    <ul className="bg-blue-300">
      {items.map(({ id }, index) => (
        <div className={`w-full h-full`}>
          <Sortable key={id} id={id} index={index} />
        </div>
      ))}
    </ul>
  );
}
