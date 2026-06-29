import TaskCard from "./TaskCard";

function TaskList({ tasks, refresh }) {

  if (tasks.length === 0) {
    return (
      <p className="text-gray-400">
        No tasks yet.
      </p>
    );
  }

  return (
    <>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          refresh={refresh}
        />
      ))}
    </>
  );
}

export default TaskList;