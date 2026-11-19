
import React from "react";

const CompanyCard = ({ company }) => {
  const {
    name,
    logo,
    location,
    industry,
    employees,
    website,
  } = company;

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Company Header */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
          <img
            src={logo || "https://placehold.co/100x100?text=Logo"}
            alt={`${name} logo`}
            className="w-full h-full object-contain p-2"
          />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {name}
          </h2>

          <span className="text-sm text-blue-600 font-medium">
            {industry || "Technology"}
          </span>
        </div>
      </div>

      {/* Company Details */}
      <div className="space-y-3 text-sm text-gray-600">

        <p className="flex items-center gap-2">
          <span>📍</span>
          {location || "Location not available"}
        </p>

        <p className="flex items-center gap-2">
          <span>👥</span>
          {employees || "Not specified"} Employees
        </p>

      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">

        <span className="text-xs text-gray-400">
          Company Profile
        </span>

        {website ? (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold hover:text-blue-800"
          >
            Visit Website →
          </a>
        ) : (
          <span className="text-gray-400 text-xs">
            Website unavailable
          </span>
        )}

      </div>
    </div>
  );
};

export default CompanyCard;
