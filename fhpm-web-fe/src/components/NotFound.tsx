import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center font-nunito">
        <h1 className="text-6xl font-bold text-green-vogue mb-4 font-oswald">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-shuttle-gray mb-6 font-oswald">
          Page Not Found
        </h2>
        <p className="text-shuttle-gray mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center mx-auto text-green-vogue hover:text-green-vogue/80 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
