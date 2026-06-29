import { FaRobot } from "react-icons/fa";

function Navbar() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <nav className="bg-slate-900 border-b border-slate-800 shadow-xl">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-white">
            TaskGenie
          </h1>

          <p className="text-gray-400 mt-1">
            AI Productivity Assistant
          </p>
        </div>

        <div className="text-right">

          <FaRobot className="text-blue-400 text-3xl ml-auto mb-2"/>

          <p className="text-gray-300">
            {today}
          </p>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;