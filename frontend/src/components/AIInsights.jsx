import { useState } from "react";
import { FaChartLine } from "react-icons/fa";

function AIInsights() {
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeProgress = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/insights`);

      const data = await res.json();

      setInsights(data.insights);
    } catch (err) {
      console.error(err);
      setInsights("Unable to generate productivity insights.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 shadow-xl p-7">

      <div className="flex items-center gap-3">

        <FaChartLine className="text-3xl text-green-400"/>

        <div>

          <h2 className="text-2xl font-bold text-white">
            AI Productivity Insights
          </h2>

          <p className="text-gray-400 text-sm">
            Let Gemini analyze your progress.
          </p>

        </div>

      </div>

      <button
        onClick={analyzeProgress}
        className="mt-6 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition rounded-xl py-4 text-white font-semibold"
      >
        {loading ? "Analyzing..." : "📊 Analyze My Progress"}
      </button>

      {insights && (

        <div className="mt-6 bg-slate-800 border border-slate-700 rounded-xl p-5">

          <h3 className="text-green-400 font-bold mb-3">
            Productivity Report
          </h3>

          <pre className="text-gray-200 whitespace-pre-wrap leading-7">
            {insights}
          </pre>

        </div>

      )}

    </div>
  );
}

export default AIInsights;