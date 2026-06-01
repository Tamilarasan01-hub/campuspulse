import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Crown } from "lucide-react";

export default function Subscription() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-10">
            Subscription Plans 💳
          </h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Free */}
            <div className="bg-white rounded-3xl shadow p-10">
              <h2 className="text-3xl font-bold mb-4">Free Plan</h2>
              <p className="text-5xl font-bold mb-6">₹0</p>

              <ul className="space-y-4 text-gray-600">
                <li>✔ Daily News</li>
                <li>✔ Quiz Access</li>
                <li>✔ Streak Tracker</li>
                <li>✔ Leaderboard</li>
              </ul>
            </div>

            {/* Premium */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-3xl shadow p-10">
              <div className="flex items-center gap-3 mb-4">
                <Crown />
                <h2 className="text-3xl font-bold">Premium</h2>
              </div>

              <p className="text-5xl font-bold mb-6">₹49/mo</p>

              <ul className="space-y-4 mb-8">
                <li>✔ Internship Alerts</li>
                <li>✔ Placement Updates</li>
                <li>✔ Premium News</li>
                <li>✔ Weekly Digest</li>
              </ul>

              <button className="bg-white text-blue-600 px-6 py-4 rounded-xl font-bold">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}