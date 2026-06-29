import { useState } from "react";
import { FaBrain, FaPlus } from "react-icons/fa";

function AIAnalyzer({ refresh }) {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;

    setLoading(true);

    const res = await fetch(`${import.meta.env.VITE_API_URL}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
      }),
    });

    const data = await res.json();

    setTasks(data.tasks || []);

    setLoading(false);
  };

  const addAllTasks = async () => {
    for (const task of tasks) {
      await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: task.title,
        }),
      });
    }

    refresh();

    alert("Tasks Added Successfully ✅");

    setTasks([]);
    setText("");
  };

  const priorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-500";
      case "Medium":
        return "bg-yellow-500";
      default:
        return "bg-green-500";
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

      <div className="flex items-center gap-3 mb-5">

        <FaBrain className="text-cyan-400 text-3xl" />

        <div>

          <h2 className="text-2xl font-bold text-white">
            AI Task Extraction
          </h2>

          <p className="text-gray-400">
            Let Gemini understand your day.
          </p>

        </div>

      </div>

      <textarea
        rows={5}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tomorrow I have DBMS assignment, Gym at 6 PM and Hackathon PPT..."
        className="w-full bg-slate-800 rounded-xl p-4 text-white border border-slate-700"
      />

      <button
        onClick={analyze}
        className="mt-5 w-full bg-cyan-600 hover:bg-cyan-700 py-3 rounded-xl text-white font-semibold"
      >
        {loading ? "Analyzing..." : "✨ Analyze My Day"}
      </button>

      {tasks.length > 0 && (
        <>
          <h3 className="text-white text-xl font-bold mt-8 mb-4">
            📋 AI Found Tasks
          </h3>

          {tasks.map((task, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-4 mb-3"
            >
              <div className="flex justify-between items-center">

                <div>

                  <h4 className="text-white font-semibold">
                    {task.title}
                  </h4>

                  <p className="text-gray-400">
                    {task.category}
                  </p>

                </div>

                <span
                  className={`px-3 py-1 rounded-full text-white ${priorityColor(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>

              </div>
            </div>
          ))}

          <button
            onClick={addAllTasks}
            className="mt-5 w-full bg-green-600 hover:bg-green-700 py-3 rounded-xl text-white font-semibold flex justify-center items-center gap-2"
          >
            <FaPlus />

            Add All Tasks
          </button>
        </>
      )}
    </div>
  );
}

export default AIAnalyzer;