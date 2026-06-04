import {
  User,
  Mail,
  Lock,
  Building2,
  BookOpen,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleSignup = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password,
        }
      );

      alert(
        "Account created successfully 🎉"
      );

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Signup Failed"
      );
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">

      {/* Left Branding */}
      <div className="hidden md:flex flex-col justify-center items-center bg-blue-600 text-white p-12">
        <h1 className="text-5xl font-bold mb-6">
          Join CampusPulse 🚀
        </h1>

        <p className="text-xl text-center max-w-md">
          Start your daily learning journey
          with curated news, quizzes,
          streak rewards, and student
          growth tools.
        </p>
      </div>

      {/* Right Form */}
      <div className="flex justify-center items-center bg-gray-50 p-6">
        <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-lg">

          <h2 className="text-3xl font-bold text-center mb-2">
            Create Account
          </h2>

          <p className="text-center text-gray-500 mb-8">
            Begin your knowledge streak
            today
          </p>

          {/* Name */}
          <div className="relative mb-4">
            <User
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="relative mb-4">
            <Mail
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="relative mb-4">
            <Lock
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* College */}
          <div className="relative mb-4">
            <Building2
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="College Name"
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Department */}
          <div className="relative mb-4">
            <BookOpen
              className="absolute left-4 top-4 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Department"
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Year */}
          <select className="w-full px-4 py-4 border rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Select Year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

          <button
            onClick={handleSignup}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Create Account
          </button>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?

            <a
              href="/login"
              className="text-blue-600 font-semibold ml-2"
            >
              Login
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}
