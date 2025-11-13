import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft } from "lucide-react";
import type { Task } from "../App";

interface Props {
  onAdd: (task: Task) => void;
  onCancel: () => void;
}

export default function AddTaskForm({ onAdd, onCancel }: Props) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({
      id: crypto.randomUUID(),
      title,
      description: desc,
      status: "Pending",
      date: new Date().toDateString(),
    });
    onCancel();
  };

  return (
    <div className="min-h-screen">
      <header className="bg-blue-800 text-white flex items-center px-4 py-3">
        <ArrowLeft className="mr-3 cursor-pointer" onClick={onCancel} />
        <h1 className="text-lg font-semibold">Add Task</h1>
      </header>

      <div className="p-4 space-y-4">
        <Input
          placeholder="Enter the title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Textarea
          placeholder="Enter the description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />

        <div className="flex gap-3 mt-4">
          <Button variant="outline" className="flex-1" onClick={onCancel}>
            Cancel
          </Button>
          <Button className="flex-1 bg-blue-800" onClick={handleAdd}>
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
