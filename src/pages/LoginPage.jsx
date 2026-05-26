// src/pages/LoginPage.jsx

import { useState } from "react";
import { loginUser } from "../services/api";

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password");
      return;
    }

    setLoading(true);

    try {
      const data = await loginUser(email, password);

      if (data.message === "Login successful") {
        localStorage.setItem("user_id",   data.user_id);
        localStorage.setItem("user_name", data.user_name);

        //to dashboard
        onLoginSuccess({ id: data.user_id, name: data.user_name });

      } else {
        setError(data.message || "Login failed");
      }

    } catch (err) {
      setError("Cannot connect to server. Try again.");
      console.error(err);   
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-sm p-8 w-full max-w-sm">


        <div className="mb-8 text-center">
          <h1 className="text-blue-600 font-bold text-[26px]">SUPPORTIT</h1>
          <p className="text-[10px] text-gray-400 tracking-[2px] uppercase">
            IT Services & Solutions
          </p>
          <h2 className="text-2xl font-bold text-gray-800 mt-6">Welcome back</h2>
          <p className="text-sm text-gray-400 mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <div>
            <label className="text-sm text-gray-600 block mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white rounded-2xl py-3 text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50 mt-2"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

        </form>
      </div>
    </div>
  );
}