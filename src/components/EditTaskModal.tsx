import { useState } from "react";
import { ArrowLeft, Trash, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import type { Task } from "../App";

interface Props {
  task: Task;
  onClose: () => void;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function EditTaskModal({ task, onClose, onUpdate, onDelete }: Props) {
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.description);
  const [status, setStatus] = useState<Task["status"]>(task.status);
  const [openDropdown, setOpenDropdown] = useState(false);

  const handleSave = () => {
    onUpdate({ ...task, title, description: desc, status });
    onClose();
  };

  const statusColors: Record<Task["status"], string> = {
    Pending: "bg-gray-400",
    "In Progress": "bg-yellow-500",
    Completed: "bg-green-500",
  };

  const statuses: Task["status"][] = ["Pending", "In Progress", "Completed"];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-white z-50"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <header className="bg-blue-800 text-white flex items-center px-4 py-3">
            <ArrowLeft className="mr-3 cursor-pointer" onClick={onClose} />
            <h1 className="text-lg font-semibold">Edit Task</h1>
          </header>

          <div className="p-4 space-y-4">
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} />

            {/* ✅ Custom dropdown with color circles */}
            <div className="relative">
              <label className="block text-sm font-medium mb-2">Status</label>

              <button
                onClick={() => setOpenDropdown(!openDropdown)}
                className="flex justify-between items-center w-full border rounded-md px-3 py-2 text-sm bg-white"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`}
                  ></span>
                  {status}
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openDropdown && (
                <div className="absolute z-10 w-full mt-1 border rounded-md bg-white shadow-md">
                  {statuses.map((s) => (
                    <div
                      key={s}
                      onClick={() => {
                        setStatus(s);
                        setOpenDropdown(false);
                      }}
                      className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${statusColors[s]}`}
                      ></span>
                      {s}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-4">
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => {
                  onDelete(task.id);
                  onClose();
                }}
              >
                <Trash className="w-4 h-4 mr-1" /> Delete
              </Button>
              <Button className="flex-1 bg-blue-800" onClick={handleSave}>
                Save
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
