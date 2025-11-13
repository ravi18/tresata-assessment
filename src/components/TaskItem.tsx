import { useState } from "react";
import { EditTaskModal } from "./EditTaskModal";
import type { Task } from "../App";
import { Badge } from "@/components/ui/badge";

interface Props {
  task: Task;
  onUpdate: (t: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ task, onUpdate, onDelete }: Props) {
  const [open, setOpen] = useState(false);

  const circleColor =
    task.status === "Completed"
      ? "bg-green-500"
      : task.status === "In Progress"
      ? "bg-yellow-500"
      : "bg-gray-400";

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="rounded-md p-4 hover:bg-gray-50 cursor-pointer flex flex-col gap-1"
      >
        <div className="flex justify-between items-center">
          <p className="font-semibold text-blue-800">{task.title}</p>

          <Badge className="flex items-center gap-2 bg-transparent text-black text-xs font-medium px-2 py-1">
            <span className={`w-2.5 h-2.5 rounded-full ${circleColor}`}></span>
            {task.status}
          </Badge>
        </div>

        <p className="text-sm text-gray-500">{task.description}</p>
        <span className="text-xs text-gray-400">{task.date}</span>
      </div>

      {open && (
        <EditTaskModal
          task={task}
          onClose={() => setOpen(false)}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      )}
    </>
  );
}
