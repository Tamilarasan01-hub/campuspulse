import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Clock, Brain } from "lucide-react";

export default function Quiz() {
  const options = [
    "OpenAI",
    "Google",
    "Microsoft",
    "Amazon",
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-4xl mx-auto">

          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold">
              Daily Quiz 🧠
            </h1>

            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow">
              <Clock size={20} className="text-red-500" />
              <span className="font-semibold">02:30</span>
            </div>
          </div>

          {/* Progress */}
          <div className="w-full bg-gray-300 rounded-full h-4 mb-10">
            <div className="bg-blue-600 h-4 rounded-full w-1/3"></div>
          </div>

          {/* Quiz Card */}
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="flex items-center gap-3 mb-6">
              <Brain className="text-purple-600" size={32} />
              <span className="text-lg text-gray-500">
                Question 1 of 3
              </span>
            </div>

            <h2 className="text-3xl font-bold mb-10">
              Which company launched GPT models?
            </h2>

            <div className="grid gap-5">
              {options.map((option, index) => (
                <button
                  key={index}
                  className="text-left p-5 border rounded-2xl hover:bg-blue-50 hover:border-blue-500 transition font-medium"
                >
                  {option}
                </button>
              ))}
            </div>

            <button className="mt-10 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition">
              Next Question
            </button>
          </div>

          {/* XP Card */}
          <div className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-6 shadow">
            <h3 className="text-2xl font-bold">
              Earn +50 XP today 🚀
            </h3>

            <p className="mt-2 opacity-90">
              Complete today’s quiz and boost your leaderboard rank.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}