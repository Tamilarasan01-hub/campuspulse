import {
  Home,
  Trophy,
  Bookmark,
  User,
  Flame,
  Brain,
  CreditCard,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Home", icon: Home, path: "/home" },
  { name: "Leaderboard", icon: Trophy, path: "/leaderboard" },
  { name: "Bookmarks", icon: Bookmark, path: "/bookmarks" },
  { name: "Streak", icon: Flame, path: "/streak" },
  { name: "Quiz", icon: Brain, path: "/quiz" },
  { name: "Subscription", icon: CreditCard, path: "/subscription" },
  { name: "Profile", icon: User, path: "/profile" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <div className="w-72 min-h-screen bg-blue-700 text-white p-6 shadow-xl">

      <h2 className="text-3xl font-bold mb-10">
        CampusPulse
      </h2>

      <nav className="space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-xl transition ${
                  isActive
                    ? "bg-white text-blue-700 font-semibold"
                    : "hover:bg-blue-600"
                }`
              }
            >
              <Icon size={22} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}