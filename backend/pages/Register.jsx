import React, { useState } from "react";
import { registerUser } from "../services/api";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await registerUser(formData);
    setMessage(result.message);
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form className="flex flex-col w-80" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 mb-2" />
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 mb-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border p-2 mb-2" />
        <button type="submit" className="bg-blue-500 text-white py-2">Register</button>
      </form>
      {message && <p className="mt-3 text-green-600">{message}</p>}
    </div>
  );
}
