import { motion, AnimatePresence } from "framer-motion";
import type { Task } from "../App";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onUpdate: (t: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onUpdate, onDelete }: Props) {
  if (!tasks.length)
    return <p className="text-gray-400 text-sm px-4">No tasks found</p>;

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {tasks.map((task) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <TaskItem task={task} onUpdate={onUpdate} onDelete={onDelete} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
