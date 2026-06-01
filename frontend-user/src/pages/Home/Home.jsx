import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import {
  Newspaper,
  Trophy,
  Flame,
  Brain,
} from "lucide-react";

export default function Home() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/news")
      .then((res) => {
        setNews(res.data.news);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching news:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800">
              Welcome back 🚀
            </h1>

            <p className="text-gray-500 mt-2">
              Stay updated and keep your streak alive.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-6 mb-10">

            <div className="bg-white rounded-2xl p-6 shadow">
              <Newspaper className="text-blue-600 mb-4" size={32} />
              <h2 className="text-2xl font-bold">{news.length}</h2>
              <p className="text-gray-500">Today's News</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <Flame className="text-orange-500 mb-4" size={32} />
              <h2 className="text-2xl font-bold">12 Days</h2>
              <p className="text-gray-500">Current Streak</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <Brain className="text-purple-600 mb-4" size={32} />
              <h2 className="text-2xl font-bold">35</h2>
              <p className="text-gray-500">Quizzes Taken</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <Trophy className="text-yellow-500 mb-4" size={32} />
              <h2 className="text-2xl font-bold">#14</h2>
              <p className="text-gray-500">Leaderboard Rank</p>
            </div>

          </div>

          {/* News Section */}
          <div>

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">
                Today's Top 5 News 🚀
              </h2>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                Live Updates
              </span>
            </div>

            {loading ? (
              <div className="bg-white p-6 rounded-2xl shadow">
                Loading latest news...
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                {news.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-xl transition duration-300"
                  >

                    <img
                      src={
                        item.image ||
                        "https://via.placeholder.com/400x200?text=CampusPulse"
                      }
                      alt={item.title}
                      className="w-full h-48 object-cover"
                    />

                    <div className="p-6">

                      <div className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm mb-4">
                        {item.category}
                      </div>

                      <h3 className="text-xl font-bold mb-3 line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {item.description}
                      </p>

                      <p className="text-sm text-gray-500 mb-4">
                        {item.publishedAt
                          ? new Date(item.publishedAt).toLocaleDateString()
                          : "Today"}
                      </p>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        Read Full Article →
                      </a>

                    </div>

                  </div>
                ))}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

