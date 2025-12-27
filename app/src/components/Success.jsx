import React from "react";
import { useNavigate } from "react-router-dom";

const Success = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100 text-center p-8">
      <div className="bg-white p-10 rounded-2xl shadow-lg max-w-lg">
        <h1 className="text-4xl font-bold text-green-700 mb-4">
          ✅ Registration Successful!
        </h1>
        <p className="text-gray-700 text-lg mb-4">
          Thank you for registering with <strong>MGNREGA</strong>.  
          Your details have been successfully submitted.
        </p>
        <p className="text-gray-600 text-base mb-6">
          <strong>पंजीकरण सफल हुआ!</strong>  
          मनरेगा में शामिल होने के लिए धन्यवाद।  
          आपकी जानकारी सफलतापूर्वक जमा हो गई है।
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
        >
          Go Back / वापस जाएँ
        </button>
      </div>
    </div>
  );
};

export default Success;
