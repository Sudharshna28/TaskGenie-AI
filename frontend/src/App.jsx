import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import AIPlanner from "./components/AIPlanner";
import Dashboard from "./components/Dashboard";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import AIAnalyzer from "./components/AIAnalyzer";
import AIInsights from "./components/AIInsights";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/tasks`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const completed = tasks.filter((task) => task.completed).length;
const pending = tasks.length - completed;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8">

       <Hero/>

        <Dashboard
  total={tasks.length}
  completed={completed}
  pending={pending}
/>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AddTask refresh={fetchTasks} />
          <AIAnalyzer refresh={fetchTasks} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
           <AIPlanner />
           <AIInsights />
        </div>

        <div className="mt-8 bg-slate-900 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-5">
            My Tasks
          </h2>

          <TaskList
            tasks={tasks}
            refresh={fetchTasks}
          />
        </div>
         <Footer />
      </div>
    </div>
  );
}

export default App;