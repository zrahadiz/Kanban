import { useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import { DragDropContext } from "@hello-pangea/dnd";

// Joy UI
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Input from "@mui/joy/Input";
import Typography from "@mui/joy/Typography";

// Local components
import Column from "@/components/Column";

import kanbanBG from "@/assets/images/kanbanBG.jpg";

export default function Kanban() {
  const [columns, setColumns] = useState({
    backlog: {
      name: "Backlog",
      tasks: [
        { title: "Buy groceries", status: "todo", deadline: "20-07-2025" },
        { title: "Finish report", status: "todo", deadline: "20-07-2025" },
      ],
    },
    staging: {
      name: "Staging",
      tasks: [
        {
          title: "Build Kanban app",
          status: "in-progress",
          deadline: "20-07-2025",
        },
      ],
    },
    onTesting: {
      name: "On Testing",
      tasks: [{ title: "Learn React", status: "done", deadline: "20-07-2025" }],
    },
    deployed: {
      name: "Deployed",
      tasks: [{ title: "Learn React", status: "done", deadline: "20-07-2025" }],
    },
  });

  const [newListName, setNewListName] = useState("");

  const addNewList = () => {
    const key = newListName.trim().toLowerCase().replace(/\s+/g, "-");
    if (!key || columns[key]) return;

    setColumns((prev) => ({
      ...prev,
      [key]: {
        name: newListName,
        tasks: [],
      },
    }));
    setNewListName("");
  };

  // Update a column’s task order or task list
  const updateColumn = (colKey, tasks) => {
    setColumns((prev) => ({
      ...prev,
      [colKey]: { ...prev[colKey], tasks },
    }));
  };

  // Handle drag and drop logic
  const onDragEnd = (result) => {
    const { source, destination } = result;
    console.log("Drag result:", result);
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
      toTasks.splice(destination.index, 0, moved);
      updateColumn(source.droppableId, fromTasks);
      updateColumn(destination.droppableId, toTasks);

      // ✅ 1. Use destination droppableId as the new status (more reliable)
      // const updatedTask = {
      //   ...moved,
      //   status: destination.droppableId,
      // };

      // // ✅ 2. Insert the updated task into destination column
      // toTasks.splice(destination.index, 0, updatedTask);

      // // ✅ 3. Persist both updates properly
      // setColumns((prev) => ({
      //   ...prev,
      //   [source.droppableId]: { ...fromColumn, tasks: fromTasks },
      //   [destination.droppableId]: { ...toColumn, tasks: toTasks },
      // }));
    }
  };

  return (
    <div className="h-screen overflow-x-auto overflow-y-hidden scroll-smooth bg-[url('@/assets/images/kanbanBG.jpg')] bg-cover bg-fixed p-6">
      <div className="flex space-x-6 p-6 min-w-max">
        <DragDropContext onDragEnd={onDragEnd}>
          {Object.entries(columns).map(([key, column]) => (
            <Column
              key={key}
              droppableId={key}
              column={column}
              updateColumn={updateColumn}
            />
          ))}
        </DragDropContext>

        {/* Add new list card */}
        <Card
          sx={{
            width: 320,
            maxHeight: 120,
            borderWidth: 1,
            borderColor: "var(--color-indigo-500)",
            backgroundColor: "#fff",
          }}
        >
          <div>
            <Input
              placeholder="New list name..."
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              variant="outlined"
              color="primary"
              className="mb-2 w-full"
            />
            <Button
              startDecorator={<IoAddCircleOutline size={20} />}
              className="w-full"
              onClick={addNewList}
            >
              Add list
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
