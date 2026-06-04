import { Mail, Lock } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful 🚀");

      navigate("/home");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left Panel */}
      <div className="hidden md:flex flex-col justify-center items-center bg-blue-600 text-white p-12">
        <h1 className="text-5xl font-bold mb-6">
          CampusPulse
        </h1>

        <p className="text-xl text-center max-w-md">
          Stay updated with technical news,
          current affairs, quizzes,
          internships, and streak-based
          learning.
        </p>
      </div>

      {/* Right Panel */}
      <div className="flex justify-center items-center bg-gray-50">
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
          <h2 className="text-3xl font-bold text-center mb-2">
            Welcome Back 👋
          </h2>

          <p className="text-center text-gray-500 mb-8">
            Login to continue your learning
            streak
          </p>

          {/* Email */}
          <div className="relative mb-5">
            <Mail
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="relative mb-6">
            <Lock
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>

          <div className="my-6 text-center text-gray-400">
            OR
          </div>

          <button className="w-full border py-4 rounded-xl font-semibold hover:bg-gray-100 transition">
            Continue with Google
          </button>

          <p className="text-center mt-6 text-gray-600">
            Don't have an account?
            <a
              href="/signup"
              className="text-blue-600 font-semibold ml-2"
            >
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

