import { FaTrash, FaCheck } from "react-icons/fa";

function TaskCard({ task, refresh }) {

  const completeTask = async () => {
    await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, {
      method: "PUT",
    });

    refresh();
  };

  const deleteTask = async () => {
    await fetch(`${import.meta.env.VITE_API_URL}/tasks/${task.id}`, {
      method: "DELETE",
    });

    refresh();
  };

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-xl mb-3 transition ${
        task.completed
          ? "bg-green-700"
          : "bg-slate-800 hover:bg-slate-700"
      }`}
    >
      <h3
        className={`text-white text-lg ${
          task.completed ? "line-through" : ""
        }`}
      >
        {task.title}
      </h3>

      <div className="flex gap-3">
        {!task.completed && (
          <button
            onClick={completeTask}
            className="bg-green-600 hover:bg-green-700 p-2 rounded-lg"
          >
            <FaCheck className="text-white" />
          </button>
        )}

        <button
          onClick={deleteTask}
          className="bg-red-600 hover:bg-red-700 p-2 rounded-lg"
        >
          <FaTrash className="text-white" />
        </button>
      </div>
    </div>
  );
}

export default TaskCard;