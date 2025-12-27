import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/v1/dashboard"
        );
        setStats(res.data);
      } catch (err) {
        setError("Failed to load dashboard data");
      }
    };

    fetchStats();
  }, []);

  if (error) return <p className="text-red-600 text-center">{error}</p>;
  if (!stats) return <p className="text-center">Loading dashboard...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-center text-yellow-300 mb-8">
        MNREGA Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white text-black p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold">Total Districts</h3>
          <p className="text-3xl font-bold">{stats.totalDistricts}</p>
        </div>

        <div className="bg-white text-black p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold">Registered Workers</h3>
          <p className="text-3xl font-bold">{stats.totalUsers}</p>
        </div>

        <div className="bg-white text-black p-6 rounded-xl shadow-md text-center">
          <h3 className="text-lg font-semibold">Employment Days</h3>
          <p className="text-3xl font-bold">
            {stats.totalEmploymentDays}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
