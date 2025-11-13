import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "Pending" | "In Progress" | "Completed";
  date: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task: Task) => setTasks([...tasks, task]);
  const updateTask = (updated: Task) =>
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  const deleteTask = (id: string) => setTasks(tasks.filter((t) => t.id !== id));

  // 🔍 Filtered tasks based on search
  const filteredTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
  );

  // Group tasks after filtering
  const grouped = {
    "In Progress": filteredTasks.filter((t) => t.status === "In Progress"),
    Pending: filteredTasks.filter((t) => t.status === "Pending"),
    Completed: filteredTasks.filter((t) => t.status === "Completed"),
  };

  return (
    <AnimatePresence mode="wait">
      {showAdd ? (
        // ---- ADD TASK SCREEN ----
        <motion.div
          key="add-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AddTaskForm onAdd={addTask} onCancel={() => setShowAdd(false)} />
        </motion.div>
      ) : (
        // ---- MAIN TASK LIST SCREEN ----
        <motion.div
          key="main-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="min-h-screen bg-white">
            <header className="bg-blue-800 text-white px-6 py-3 font-semibold text-lg">
              TO-DO APP
            </header>

            <div className="p-4">
              {/* 🔍 Search Input */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search To-Do"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border rounded-md pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <Accordion
                type="multiple"
                defaultValue={["In Progress", "Pending", "Completed"]}
              >
                {Object.entries(grouped).map(([status, list]) => (
                  <AccordionItem key={status} value={status}>
                    <AccordionTrigger className="bg-gray-100 px-4 py-2 my-4">
                      <div className="flex items-center">
                        <span>{status}</span>
                        <span className="text-sm px-2 py-0.5 rounded-full">
                          (<span className="font-bold">{list.length}</span>)
                        </span>
                      </div>
                    </AccordionTrigger>

                    <AccordionContent>
                      <TaskList
                        tasks={list}
                        onUpdate={updateTask}
                        onDelete={deleteTask}
                      />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <Button
              className="fixed bottom-6 right-6 rounded-full w-12 h-12 bg-blue-800 hover:bg-blue-900"
              onClick={() => setShowAdd(true)}
            >
              <Plus className="text-white" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
