import React from "react";

function Home() {
  return (
    <div className="text-center text-white py-20">
      <h1 className="text-5xl font-bold mb-4 drop-shadow-md">
        Welcome to MGNREGA Portal
      </h1>
      <h2 className="text-2xl font-semibold text-yellow-300 mb-6">
        मनरेगा योजना - ग्रामीण भारत का सशक्तिकरण
      </h2>

      <p className="max-w-3xl mx-auto text-lg text-gray-100 leading-relaxed bg-black/30 p-4 rounded-xl">
        The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)
        aims to enhance livelihood security in rural areas by providing at
        least 100 days of wage employment in a financial year.  
        <br />
        महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (मनरेगा) ग्रामीण
        क्षेत्रों में आजीविका सुरक्षा को सशक्त बनाता है।
      </p>
    </div>
  );
}

export default Home;
