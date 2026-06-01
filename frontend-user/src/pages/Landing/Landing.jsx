import { Newspaper, Trophy, Brain, Bell, ArrowRight } from "lucide-react";

export default function Landing() {
  const features = [
    {
      icon: <Newspaper size={32} />,
      title: "Daily Curated News",
      desc: "Get bite-sized technical and general news every day."
    },
    {
      icon: <Trophy size={32} />,
      title: "Leaderboard",
      desc: "Compete with students and earn your rank."
    },
    {
      icon: <Brain size={32} />,
      title: "Daily Quiz",
      desc: "Test what you learn with fun quizzes."
    },
    {
      icon: <Bell size={32} />,
      title: "Notifications",
      desc: "Never miss important updates and trends."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-3xl font-bold text-blue-600">
          CampusPulse
        </h1>

        <div className="flex gap-8 items-center">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#pricing" className="hover:text-blue-600">Pricing</a>
          <a
            href="/login"
            className="px-5 py-2 border border-blue-600 rounded-lg hover:bg-blue-50"
          >
            Login
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-10 py-20 text-center">
        <h2 className="text-6xl font-bold leading-tight text-gray-900">
          Daily curated news <br />
          for students 🚀
        </h2>

        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
          Stay updated with technical news, current affairs, internships,
          quizzes, streaks, and career insights—all in one place.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="/signup"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </a>

          <button className="border border-gray-300 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
            View Demo
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-10 py-20">
        <h3 className="text-4xl font-bold text-center mb-14">
          Why Students Love CampusPulse
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition"
            >
              <div className="text-blue-600 mb-4">
                {feature.icon}
              </div>

              <h4 className="text-xl font-bold mb-3">
                {feature.title}
              </h4>

              <p className="text-gray-600">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-10 py-20 bg-gray-50">
        <h3 className="text-4xl font-bold text-center mb-14">
          Pricing
        </h3>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-lg">
            <h4 className="text-2xl font-bold mb-4">Free Plan</h4>
            <p className="text-5xl font-bold mb-6">₹0</p>

            <ul className="space-y-3 text-gray-600">
              <li>✔ Daily News</li>
              <li>✔ Quizzes</li>
              <li>✔ Streak Tracking</li>
              <li>✔ Leaderboard</li>
            </ul>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-10 shadow-lg">
            <h4 className="text-2xl font-bold mb-4">Premium</h4>
            <p className="text-5xl font-bold mb-6">₹49/mo</p>

            <ul className="space-y-3">
              <li>✔ Internship Alerts</li>
              <li>✔ Placement Updates</li>
              <li>✔ Premium News</li>
              <li>✔ Weekly Digest</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-gray-500">
        © 2026 CampusPulse. Built for students.
      </footer>
    </div>
  );
}