
import React, { useState } from "react";

const JobFilterSidebar = () => {
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("All Experience");

  const handleReset = () => {
    setLocation("");
    setExperience("All Experience");
  };

  return (
    <aside className="w-full bg-white p-6 rounded-2xl shadow-lg border border-gray-100">

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          Job Filters
        </h2>

        <button
          onClick={handleReset}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Location Filter */}
      <div className="space-y-2 mb-6">
        <label
          htmlFor="job-location"
          className="block text-sm font-semibold text-gray-700"
        >
          Location
        </label>

        <input
          id="job-location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter city or location"
          className="w-full px-4 py-3 rounded-lg border border-gray-300
          outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Experience Filter */}
      <div className="space-y-2">
        <label
          htmlFor="job-experience"
          className="block text-sm font-semibold text-gray-700"
        >
          Experience Level
        </label>

        <select
          id="job-experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-gray-300
          bg-white outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option>All Experience</option>
          <option>Fresher</option>
          <option>1+ Years</option>
          <option>3+ Years</option>
          <option>5+ Years</option>
        </select>
      </div>

      <button
        className="w-full mt-7 bg-blue-600 hover:bg-blue-700
        text-white font-semibold py-3 rounded-lg transition-colors"
      >
        Apply Filters
      </button>

    </aside>
  );
};

export default JobFilterSidebar;
