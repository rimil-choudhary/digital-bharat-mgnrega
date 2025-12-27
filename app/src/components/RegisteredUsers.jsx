import React, { useState } from "react";
import axios from "axios";

const RegisteredUsers = () => {
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleUsers = async () => {
    if (show) {
      setShow(false);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        "http://localhost:5000/api/v1/users"
      );
      setUsers(res.data);
      setShow(true);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <button
        onClick={toggleUsers}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        {show ? "Hide Registered Users" : "Show Registered Users"}
      </button>

      {loading && <p className="mt-4">Loading...</p>}

      {show && users.length === 0 && (
        <p className="mt-4">No registered users found</p>
      )}

      {show && users.length > 0 && (
        <table className="w-full mt-6 border bg-white text-black">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Age</th>
              <th className="border p-2">Gender</th>
              <th className="border p-2">District</th>
              <th className="border p-2">Work Type</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.age}</td>
                <td className="border p-2">{u.gender}</td>
                <td className="border p-2">{u.district}</td>
                <td className="border p-2">{u.workType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RegisteredUsers;
