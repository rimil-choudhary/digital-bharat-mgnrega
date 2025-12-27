import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import gandhijiImg from "./assets/gandhiji.jpg";
import MonthlyData from "./components/MonthlyData";
import CsvUpload from "./components/CsvUpload";
import Dashboard from "./components/Dashboard";

import Register from "./components/Register";
import Success from "./components/Success";
import DistrictData from "./components/DistrictData";
import RegisteredUsers from "./components/RegisteredUsers";

const App = () => {
  return (
    <Router>
      <div
        className="min-h-screen bg-cover bg-center flex flex-col text-white relative"
        style={{
          backgroundImage: `url(${gandhijiImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

        {/* Navbar */}
        <nav className="relative z-10 bg-blue-800 bg-opacity-80 p-4 flex flex-wrap justify-between items-center shadow-lg">
          <h1 className="text-xl sm:text-2xl font-bold text-yellow-300 drop-shadow-md">
            Our Voice, Our Rights / हमारी आवाज़, हमारे अधिकार 🇮🇳
          </h1>

          <div className="space-x-4 mt-2 sm:mt-0">
            <Link to="/" className="hover:text-yellow-300 font-semibold">
              Home
            </Link>
            <Link to="/register" className="hover:text-yellow-300 font-semibold">
              Register
            </Link>
            <Link to="/district" className="hover:text-yellow-300 font-semibold">
              District Data
            </Link>
            <Link to="/monthly" className="hover:text-yellow-300 font-semibold">
  Monthly Data
</Link>

            <Link to="/users" className="hover:text-yellow-300 font-semibold">
              Registered Users
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 py-10">
          <Routes>
            {/* Home */}
            <Route
              path="/"
              element={
                <div className="max-w-4xl bg-black bg-opacity-50 p-8 rounded-2xl shadow-2xl">
                  <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 text-yellow-300">
                    MGNREGA – Empowering Rural India
                  </h2>
                  <p className="text-lg text-gray-200 mb-4">
                    “The soul of India lives in its villages.” – Mahatma Gandhi
                  </p>

                  <div className="mt-8 space-x-4">
                    <Link
                      to="/register"
                      className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold"
                    >
                      Register
                    </Link>
                    <Link
                      to="/district"
                      className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-md font-semibold"
                    >
                      View District Data
                    </Link>
                    <Link to="/upload" className="hover:text-yellow-300 font-semibold">
  Upload CSV
</Link>
<Link to="/dashboard" className="hover:text-yellow-300 font-semibold">
  Dashboard
</Link>


                  </div>
                </div>
              }
            />

            {/* Routes */}
            <Route path="/register" element={<Register />} />
            <Route path="/success" element={<Success />} />
            <Route path="/district" element={<DistrictData />} />
            <Route path="/users" element={<RegisteredUsers />} />
            <Route path="/monthly" element={<MonthlyData />} />
            <Route path="/upload" element={<CsvUpload />} />
             <Route path="/dashboard" element={<Dashboard />} />

          </Routes>
        </main>

        {/* Footer */}
        <footer className="relative z-10 bg-blue-900 bg-opacity-80 text-center py-4 text-sm text-gray-200">
          © 2025 MGNREGA Awareness Project | Built for Rural Empowerment 🇮🇳
        </footer>
      </div>
    </Router>
  );
};

export default App;
