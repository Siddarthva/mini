import React, { useState } from "react";
import Card from "../components/ui/Card";

export default function AuthPage({ setUser, setPage }) {
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!form.email || !form.password)
      return setError("Email & password required");

    // ⭐ Static demo user for prototype
    const demoUser = {
      name: "Bipul Kumar",
      email: "bipulkumarr@gmail.com",
      role: "Investor",
    };

    localStorage.setItem("user", JSON.stringify(demoUser));
    setUser(demoUser);
    setPage("trending"); // Redirect to main page
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center p-6">
      <Card className="max-w-lg w-full p-8">
        <h2 className="text-3xl font-serif font-bold mb-6 text-center">
          Sign In to Udaan
        </h2>

        <input
          className="w-full p-3 mb-3 border rounded-lg"
          placeholder="Email"
          type="email"
          name="email"
          onChange={handleChange}
        />

        <input
          className="w-full p-3 mb-3 border rounded-lg"
          placeholder="Password"
          type="password"
          name="password"
          onChange={handleChange}
        />

        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
        )}

        <button
          className="w-full bg-black text-white p-3 rounded-xl mb-3"
          onClick={handleLogin}
        >
          Login
        </button>
      </Card>
    </div>
  );
}
