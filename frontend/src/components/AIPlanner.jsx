import { useState } from "react";
import { FaRobot, FaMagic } from "react-icons/fa";

function AIPlanner() {
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/planner/auto`);

      const data = await res.json();

      setPlan(data.plan);
    } catch (error) {
      console.error(error);
      setPlan("Something went wrong while generating the schedule.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl p-7">

      <div className="flex items-center gap-3 mb-3">

        <FaRobot className="text-3xl text-cyan-400" />

        <div>

          <h2 className="text-2xl font-bold text-white">
            Smart AI Planner
          </h2>

          <p className="text-gray-400 text-sm">
            Generate an optimized schedule using your pending tasks.
          </p>

        </div>

      </div>

      <button
        onClick={generatePlan}
        className="mt-6 w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition rounded-xl py-4 text-white font-semibold flex justify-center items-center gap-3"
      >
        <FaMagic />

        {loading ? "Generating Schedule..." : "✨ Generate Today's Schedule"}
      </button>

      {plan && (
        <div className="mt-6 bg-slate-800 border border-slate-700 rounded-xl p-5">

          <h3 className="text-green-400 font-bold mb-3">
            📅 Today's AI Schedule
          </h3>

          <pre className="text-gray-200 whitespace-pre-wrap leading-7">
            {plan}
          </pre>

        </div>
      )}

    </div>
  );
}

export default AIPlanner;