import { useState } from "react";
import { Droppable, Draggable } from "@hello-pangea/dnd";
import { IconButton, Input } from "@mui/joy";
import { IoAddCircleOutline } from "react-icons/io5";
import { GrEdit } from "react-icons/gr";
import TaskCard from "./TaskCard";

const Column = ({ droppableId, column, updateColumn }) => {
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

    const newTaskObj = {
      title: newTask,
      status: "todo",
      deadline: new Date().toLocaleDateString("en-GB"), // or leave blank
    };

    updateColumn(droppableId, [...column.tasks, newTaskObj]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    updateColumn(
      droppableId,
      column.tasks.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="bg-white rounded-xl border border-indigo-500 shadow-md p-4 w-72 h-fit">
      <div className="flex justify-between items-center text-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">{column.name}</h2>
        <IconButton variant="soft" sx={{ "--IconButton-size": "36px" }}>
          <GrEdit />
        </IconButton>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={droppableId}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className={`min-h-[100px] max-h-[75vh] overflow-y-auto rounded-md p-2 transition-colors duration-200 ${
              snapshot.isDraggingOver ? "bg-blue-50" : "bg-gray-50"
            }`}
          >
            {column.tasks.map((task, index) => (
              <Draggable
                key={`${droppableId}-${index}-${task.title}`}
                draggableId={`${droppableId}-${index}-${task.title}`}
                index={index}
              >
                {(provided) => (
                  <div
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    ref={provided.innerRef}
                    className="mb-2"
                  >
                    <TaskCard task={task} onDelete={() => deleteTask(index)} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      {/* Add new task */}
      <div className="mt-4 flex gap-2">
        <Input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="New task..."
          variant="outlined"
          color="primary"
        />
        <IconButton
          sx={{ "--IconButton-size": "36px" }}
          variant="solid"
          onClick={addTask}
          color="primary"
        >
          <IoAddCircleOutline size={20} color="white" />
        </IconButton>
      </div>
    </div>
  );
};

export default Column;
