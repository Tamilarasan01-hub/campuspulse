import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { Bookmark, Trash2 } from "lucide-react";

export default function Bookmarks() {
  const bookmarks = [
    {
      title: "OpenAI introduces powerful new GPT features",
      category: "AI",
      readTime: "5 min read",
    },
    {
      title: "Google launches AI search enhancements",
      category: "Technology",
      readTime: "4 min read",
    },
    {
      title: "Top internships for engineering students this month",
      category: "Career",
      readTime: "6 min read",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">
            My Bookmarks 🔖
          </h1>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarks.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                    {item.category}
                  </span>

                  <Bookmark className="text-blue-600" />
                </div>

                <h2 className="text-xl font-bold mb-4">
                  {item.title}
                </h2>

                <p className="text-gray-500 mb-6">
                  {item.readTime}
                </p>

                <div className="flex justify-between items-center">
                  <button className="text-blue-600 font-semibold hover:underline">
                    Continue Reading →
                  </button>

                  <Trash2 className="text-red-500 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}