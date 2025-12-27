import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      setIsLoggedIn(true);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials ❌ / अमान्य विवरण");
    }
  };

  return (
    <div className="flex justify-center items-center py-20 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-black/60 p-8 rounded-2xl shadow-xl w-80"
      >
        <h1 className="text-3xl font-bold mb-6 text-center text-yellow-300">
          Login / लॉगिन
        </h1>

        <input
          type="text"
          placeholder="Username / उपयोगकर्ता नाम"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-white/80 text-black"
        />
        <input
          type="password"
          placeholder="Password / पासवर्ड"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 rounded bg-white/80 text-black"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-lg"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
