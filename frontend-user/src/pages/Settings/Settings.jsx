import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";

export default function Settings() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-8 max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">Settings ⚙️</h1>

          <div className="bg-white rounded-3xl shadow p-8 space-y-6">
            <div>
              <label className="block mb-2 font-semibold">
                Change Name
              </label>
              <input
                className="w-full border rounded-xl p-4"
                placeholder="Tamilarasan"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">
                Email Notifications
              </label>
              <select className="w-full border rounded-xl p-4">
                <option>Enabled</option>
                <option>Disabled</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-semibold">
                Theme
              </label>
              <select className="w-full border rounded-xl p-4">
                <option>Light</option>
                <option>Dark</option>
              </select>
            </div>

            <button className="bg-blue-600 text-white px-6 py-4 rounded-xl font-semibold">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}