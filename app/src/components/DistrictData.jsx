import React, { useEffect, useState } from "react";
import axios from "axios";

const DistrictData = () => {
  const [districts, setDistricts] = useState([]);
  const [selected, setSelected] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch all districts for dropdown
  useEffect(() => {
    const fetchDistricts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/v1/districts"
        );

        console.log("DISTRICTS:", res.data); // ✅ CORRECT PLACE

        setDistricts(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load districts");
      }
    };

    fetchDistricts();
  }, []);

  const handleFetch = async () => {
    if (!selected) return;

    setLoading(true);
    setError("");
    setData(null);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/v1/districts/${selected}`
      );
      setData(res.data);
    } catch (err) {
      setError("District data not found");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white text-black p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        District Data / ज़िला डेटा
      </h2>

      {/* Dropdown */}
      <div className="flex gap-3 mb-4">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="border p-2 rounded-md w-full text-black bg-white"
        >
          <option value="">Select District</option>
          {districts.map((d) => (
            <option key={d._id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleFetch}
          className="bg-blue-600 text-white px-4 rounded-md hover:bg-blue-700"
        >
          View
        </button>
      </div>

      {/* States */}
      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      {/* Data Card */}
      {data && (
        <div className="mt-6 border rounded-lg p-4 bg-gray-50">
          <h3 className="text-xl font-semibold mb-3">{data.name}</h3>
          <p><strong>Population:</strong> {data.population}</p>
          <p><strong>Literacy Rate:</strong> {data.literacyRate}%</p>
          <p><strong>Area:</strong> {data.area} sq km</p>
        </div>
      )}
    </div>
  );
};

export default DistrictData;
