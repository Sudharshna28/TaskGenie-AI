import { FaGithub, FaRobot, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950">

      <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center">

        <div>

          <h2 className="text-white text-xl font-bold flex items-center gap-2">

            <FaRobot className="text-cyan-400" />

            TaskGenie

          </h2>

          <p className="text-gray-400 mt-2">
            AI Productivity Assistant powered by Gemini
          </p>

        </div>

        <div className="mt-6 md:mt-0 text-center">

          <p className="text-gray-400 flex items-center gap-2 justify-center">

            Built with

            <FaHeart className="text-red-500" />

            using React • FastAPI • SQLite • Gemini

          </p>

          <p className="text-gray-500 text-sm mt-2">
            © 2026 TaskGenie. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;