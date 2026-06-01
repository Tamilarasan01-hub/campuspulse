import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Trophy } from "lucide-react";

export default function Leaderboard() {
  const users = [
    { rank: 1, name: "Arun Kumar", xp: 2450, streak: "35 days" },
    { rank: 2, name: "Priya", xp: 2210, streak: "28 days" },
    { rank: 3, name: "Rahul", xp: 1980, streak: "21 days" },
    { rank: 4, name: "You", xp: 1750, streak: "12 days" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-4xl font-bold mb-8">
            Leaderboard 🏆
          </h1>

          <div className="space-y-5">
            {users.map((user, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow p-6 flex justify-between items-center"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {user.rank}
                  </div>

                  <div>
                    <h2 className="text-xl font-bold">
                      {user.name}
                    </h2>

                    <p className="text-gray-500">
                      Streak: {user.streak}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Trophy className="text-yellow-500" />
                  <span className="font-bold text-lg">
                    {user.xp} XP
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}