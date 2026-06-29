import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function AddTask({ refresh }) {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title.trim()) return;

    const res = await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    if (res.ok) {
      setTitle("");
      refresh();
    }
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl p-7">

      <h2 className="text-2xl font-bold text-white mb-2">
        ➕ Quick Task
      </h2>

      <p className="text-gray-400 mb-6">
        Quickly add a task to your workspace.
      </p>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What do you need to do?"
        className="w-full p-4 rounded-xl bg-slate-800 text-white border border-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={addTask}
        className="mt-5 w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-105 transition rounded-xl py-4 text-white font-semibold flex justify-center items-center gap-3"
      >
        <FaPlus />
        Add Task
      </button>

    </div>
  );
}

export default AddTask;