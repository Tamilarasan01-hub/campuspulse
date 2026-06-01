import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Login from "../pages/Login/Login";
import Signup from "../pages/Signup/Signup";
import Home from "../pages/Home/Home";
import NewsDetail from "../pages/NewsDetail/NewsDetail";
import Categories from "../pages/Categories/Categories";
import Quiz from "../pages/Quiz/Quiz";
import Leaderboard from "../pages/Leaderboard/Leaderboard";
import Bookmarks from "../pages/Bookmarks/Bookmarks";
import Streak from "../pages/Streak/Streak";
import Profile from "../pages/Profile/Profile";
import Subscription from "../pages/Subscription/Subscription";
import Settings from "../pages/Settings/Settings";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/news" element={<NewsDetail />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/streak" element={<Streak />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}