import { Bell } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="text-2xl font-bold text-blue-600">
        CampusPulse
      </h1>

      <div className="flex items-center gap-4">
        <Bell />
        <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
}