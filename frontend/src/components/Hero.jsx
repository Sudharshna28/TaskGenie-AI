import { FaMagic, FaBrain } from "react-icons/fa";

function Hero() {
  return (
    <div className="mb-10 rounded-3xl bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-900 p-10 shadow-2xl">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-5xl font-extrabold text-white mb-4">
            Organize Your Day with AI
          </h1>

          <p className="text-blue-100 text-lg max-w-2xl leading-8">
            Describe your day in natural language.
            TaskGenie understands your tasks,
            prioritizes them and generates an
            intelligent schedule using Gemini AI.
          </p>

          

        </div>

        <FaBrain className="text-white text-9xl opacity-20"/>

      </div>

    </div>
  );
}

export default Hero;