import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";

const Board = ({ columns, setColumns, updateColumn }) => {
  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    // Same column reorder
    if (source.droppableId === destination.droppableId) {
      const column = columns[source.droppableId];
      const copiedTasks = [...column.tasks];
      const [moved] = copiedTasks.splice(source.index, 1);
      copiedTasks.splice(destination.index, 0, moved);
      updateColumn(source.droppableId, copiedTasks);
    } else {
      // Move to another column
      const fromColumn = columns[source.droppableId];
      const toColumn = columns[destination.droppableId];
      const fromTasks = [...fromColumn.tasks];
      const toTasks = [...toColumn.tasks];

      const [moved] = fromTasks.splice(source.index, 1);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex flex-nowrap gap-6 px-4">
        {Object.entries(columns).map(([key, column]) => (
          <Column
            key={key}
            droppableId={key}
            column={column}
            updateColumn={updateColumn}
          />
        ))}
      </div>
    </DragDropContext>
  );
};

export default Board;
