import { Card, CardContent, Typography, IconButton, Chip } from "@mui/joy";
import { MdDeleteForever } from "react-icons/md";

const TaskCard = ({ task, onDelete }) => (
  <Card
    variant="soft"
    color="neutral"
    className="w-full shadow-sm hover:shadow-md transition-all duration-200 cursor-grab active:cursor-grabbing"
    sx={{
      "--Card-radius": "12px",
      "--Card-padding": "12px",
    }}
  >
    <CardContent className="flex flex-col gap-2">
      <div className="flex justify-between items-start">
        <Typography level="title-sm" className="font-semibold text-gray-800">
          {task.title}
        </Typography>

        <IconButton
          size="sm"
          color="danger"
          variant="soft"
          onClick={onDelete}
          className="hover:bg-red-100"
        >
          <MdDeleteForever />
        </IconButton>
      </div>

      <div className="flex justify-between items-center text-xs text-gray-600">
        {task.deadline && (
          <Chip
            size="sm"
            color="primary"
            variant="soft"
            className="text-[11px]"
          >
            {task.deadline}
          </Chip>
        )}
        {task.status && (
          <Typography level="body-xs" className="italic text-gray-500">
            {task.status}
          </Typography>
        )}
      </div>
    </CardContent>
  </Card>
);

export default TaskCard;
