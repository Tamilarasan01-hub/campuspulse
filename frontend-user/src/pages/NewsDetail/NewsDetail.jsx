import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

export default function NewsDetail() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow p-10">
            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full">
              AI
            </span>

            <h1 className="text-4xl font-bold mt-6 mb-4">
              OpenAI launches powerful next-generation GPT model
            </h1>

            <p className="text-gray-500 mb-8">
              Published today • 5 min read
            </p>

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
              alt="news"
              className="rounded-2xl mb-8"
            />

            <p className="text-lg text-gray-700 leading-8">
              OpenAI has introduced a major update to its GPT family,
              improving reasoning, coding ability, and response quality.
              Students and developers can benefit from faster and smarter
              AI assistance in learning, productivity, and innovation.
            </p>

            <button className="mt-8 bg-blue-600 text-white px-6 py-4 rounded-xl">
              Take Quiz Based on This News
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}                                                                                                                                         