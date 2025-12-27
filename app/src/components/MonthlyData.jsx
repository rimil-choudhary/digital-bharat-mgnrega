import React, { useEffect, useState } from "react";
import axios from "axios";

const MonthlyData = () => {
  const [districts, setDistricts] = useState([]);
  const [district, setDistrict] = useState("");
  const [month, setMonth] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Fetch districts
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        setError(""); // 🔥 clear old error
        const res = await axios.get(
          "http://localhost:5000/api/v1/districts"
        );
        setDistricts(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load districts");
      }
    };

    fetchDistricts();
  }, []);

  const fetchMonthlyData = async () => {
    if (!district || !month) {
      setError("Please select district and month");
      return;
    }

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/v1/monthly?district=${district.toLowerCase()}&month=${month.toLowerCase()}`
      );
      setData(res.data);
    } catch (err) {
      setError("No data found for selected district and month");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white text-black p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Monthly MNREGA Data
      </h2>

      {/* Dropdowns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="border p-2 rounded-md bg-white text-black"
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d._id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          className="border p-2 rounded-md bg-white text-black"
        >
          <option value="">Select Month</option>
          <option value="January">January</option>
          <option value="February">February</option>
          <option value="March">March</option>
        </select>

        <button
          type="button"
          onClick={fetchMonthlyData}
          className="bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          View
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      {data && (
        <div className="mt-6 border rounded-lg p-4 bg-gray-50">
          <p><strong>District:</strong> {data.district}</p>
          <p><strong>Month:</strong> {data.month}</p>
          <p><strong>Employment Days:</strong> {data.employment_days}</p>
          <p><strong>Work Done:</strong> {data.work_done}</p>
          <p><strong>Total Households:</strong> {data.total_households}</p>
        </div>
      )}
    </div>
  );
};

export default MonthlyData;
