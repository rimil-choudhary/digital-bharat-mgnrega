import React, { useState } from "react";
import axios from "axios";

const CsvUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a CSV file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/csv/upload",
        formData
      );
      setMessage(res.data.message);
    } catch (error) {
      setMessage("CSV upload failed");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto bg-white text-black p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
        Upload MNREGA CSV Data
      </h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-4"
      />

      <button
        type="button"
        onClick={handleUpload}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Upload CSV
      </button>

      {loading && <p className="mt-3">Uploading...</p>}
      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
};

export default CsvUpload;
