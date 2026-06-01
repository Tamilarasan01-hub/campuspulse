import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Flame, Trophy, Bookmark, Crown } from "lucide-react";

export default function Profile() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-5xl mx-auto">

          <h1 className="text-4xl font-bold mb-8">
            My Profile 👤
          </h1>

          <div className="bg-white rounded-3xl shadow-xl p-10">

            {/* Profile Header */}
            <div className="flex items-center gap-6 mb-10">
              <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold">
                T
              </div>

              <div>
                <h2 className="text-3xl font-bold">
                  Tamilarasan
                </h2>

                <p className="text-gray-500">
                  CSE • 2nd Year
                </p>

                <div className="mt-3 inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full">
                  <Crown size={18} />
                  Premium Member
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-4 gap-6">

              <div className="bg-blue-50 rounded-2xl p-6 text-center">
                <Trophy className="mx-auto text-yellow-500 mb-3" />
                <h3 className="text-2xl font-bold">1750</h3>
                <p className="text-gray-500">XP Points</p>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6 text-center">
                <Flame className="mx-auto text-orange-500 mb-3" />
                <h3 className="text-2xl font-bold">12</h3>
                <p className="text-gray-500">Day Streak</p>
              </div>

              <div className="bg-purple-50 rounded-2xl p-6 text-center">
                <Trophy className="mx-auto text-purple-500 mb-3" />
                <h3 className="text-2xl font-bold">#14</h3>
                <p className="text-gray-500">Leaderboard Rank</p>
              </div>

              <div className="bg-green-50 rounded-2xl p-6 text-center">
                <Bookmark className="mx-auto text-green-500 mb-3" />
                <h3 className="text-2xl font-bold">28</h3>
                <p className="text-gray-500">Bookmarks</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}