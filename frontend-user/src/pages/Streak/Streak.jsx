import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Flame, Trophy, Star } from "lucide-react";

export default function Streak() {
  const milestones = [
    { days: "7 Days", badge: "Bronze Badge 🥉" },
    { days: "30 Days", badge: "Silver Badge 🥈" },
    { days: "100 Days", badge: "Gold Badge 🥇" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-6xl mx-auto">

          <h1 className="text-4xl font-bold mb-8">
            Streak Tracker 🔥
          </h1>

          {/* Main Streak Card */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-3xl shadow-xl p-10 mb-10">
            <div className="flex items-center gap-4 mb-4">
              <Flame size={42} />
              <h2 className="text-4xl font-bold">
                12 Day Streak
              </h2>
            </div>

            <p className="text-xl opacity-90">
              Keep learning daily to maintain your streak.
            </p>
          </div>

          {/* Weekly Progress */}
          <div className="bg-white rounded-3xl shadow p-8 mb-10">
            <h3 className="text-2xl font-bold mb-6">
              Weekly Progress
            </h3>

            <div className="flex justify-between">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                <div
                  key={index}
                  className={`w-14 h-14 rounded-full flex items-center justify-center font-bold ${
                    index < 5
                      ? "bg-orange-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-3xl shadow p-8 mb-10">
            <h3 className="text-2xl font-bold mb-6">
              Achievement Milestones
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {milestones.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 text-center"
                >
                  <Trophy className="mx-auto text-yellow-500 mb-4" />
                  <h4 className="text-xl font-bold">
                    {item.days}
                  </h4>
                  <p className="text-gray-500 mt-2">
                    {item.badge}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Motivation */}
          <div className="bg-blue-600 text-white rounded-3xl p-8 shadow-xl">
            <div className="flex items-center gap-4">
              <Star size={32} />
              <div>
                <h3 className="text-2xl font-bold">
                  Motivation Boost 🚀
                </h3>
                <p className="mt-2 opacity-90">
                  You're doing great! 18 more days to unlock Silver Badge.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}