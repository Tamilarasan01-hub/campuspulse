import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

export default function Categories() {
  const categories = [
    "AI",
    "Technology",
    "Coding",
    "Current Affairs",
    "Placements",
    "Internships",
    "Hackathons",
    "Startups",
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">
            News Categories 📚
          </h1>

          <div className="grid md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow p-8 text-center hover:shadow-xl cursor-pointer"
              >
                <h2 className="text-2xl font-bold text-blue-600">
                  {category}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}