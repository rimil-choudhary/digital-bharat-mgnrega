import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    district: "",
    age: "",
    workType: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        ...form,
        age: Number(form.age), // age number me convert
      };

      await axios.post(
        "http://localhost:5000/api/v1/users/register",
        payload
      );

      setMessage("✅ Registration successful!");
      setForm({
        name: "",
        gender: "",
        district: "",
        age: "",
        workType: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "❌ Registration failed");
    }
  };

  return (
    <section className="flex justify-center items-center py-16 bg-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
          Register Worker / श्रमिक पंजीकरण
        </h2>

        {/* Name */}
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded-md text-black bg-white"
        />

        {/* District */}
        <input
          name="district"
          placeholder="District"
          value={form.district}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded-md text-black bg-white"
        />

        {/* Age */}
        <input
          name="age"
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded-md text-black bg-white"
        />

        {/* Work Type */}
        <input
          name="workType"
          placeholder="Work Type"
          value={form.workType}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded-md text-black bg-white"
        />

        {/* Gender */}
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          required
          className="border p-2 w-full mb-3 rounded-md text-black bg-white"
        >
          <option value="">Select Gender / लिंग चुनें</option>
          <option value="Male">Male / पुरुष</option>
          <option value="Female">Female / महिला</option>
          <option value="Other">Other / अन्य</option>
        </select>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-md w-full hover:bg-blue-700 transition"
        >
          Submit / जमा करें
        </button>

        {/* Messages */}
        {message && (
          <p className="text-center mt-3 text-green-600 font-semibold">
            {message}
          </p>
        )}

        {error && (
          <p className="text-center mt-3 text-red-600 font-semibold">
            {error}
          </p>
        )}
      </form>
    </section>
  );
};

export default Register;
