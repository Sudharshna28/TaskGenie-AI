import { FaTasks, FaCheckCircle, FaClock, FaChartLine } from "react-icons/fa";

function Dashboard({ total, completed, pending }) {
  const productivity =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  const cards = [
    {
      title: "Total Tasks",
      value: total,
      icon: <FaTasks className="text-3xl text-blue-400" />,
      bg: "from-blue-900 to-slate-900",
    },
    {
      title: "Completed",
      value: completed,
      icon: <FaCheckCircle className="text-3xl text-green-400" />,
      bg: "from-green-900 to-slate-900",
    },
    {
      title: "Pending",
      value: pending,
      icon: <FaClock className="text-3xl text-yellow-400" />,
      bg: "from-yellow-900 to-slate-900",
    },
    {
      title: "Productivity",
      value: `${productivity}%`,
      icon: <FaChartLine className="text-3xl text-pink-400" />,
      bg: "from-pink-900 to-slate-900",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`bg-gradient-to-br ${card.bg} p-6 rounded-2xl shadow-lg border border-slate-700 hover:scale-105 transition duration-300`}
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">{card.title}</p>
              <h2 className="text-3xl font-bold text-white mt-2">
                {card.value}
              </h2>
            </div>

            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;