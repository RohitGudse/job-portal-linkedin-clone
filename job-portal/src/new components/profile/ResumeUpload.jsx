
import React, { useState } from "react";

const ResumeUpload = () => {
  const [resume, setResume] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        alert("Please upload a PDF file.");
        event.target.value = "";
        return;
      }

      setResume(selectedFile);
    }
  };

  const removeResume = () => {
    setResume(null);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-800">
          Upload Your Resume
        </h2>
        <span className="text-sm text-gray-400">PDF only</span>
      </div>

      <label
        htmlFor="resumeFile"
        className="flex flex-col items-center justify-center 
        border-2 border-dashed border-blue-300 rounded-xl 
        p-8 cursor-pointer hover:bg-blue-50 transition"
      >
        <span className="text-4xl mb-3">📄</span>

        <p className="font-semibold text-gray-700">
          Click to select your resume
        </p>

        <p className="text-sm text-gray-400 mt-2">
          Upload your resume in PDF format
        </p>

        <input
          id="resumeFile"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {resume && (
        <div className="flex items-center justify-between mt-4 p-3 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-gray-700">
              {resume.name}
            </p>
            <p className="text-xs text-gray-400">
              {(resume.size / 1024).toFixed(2)} KB
            </p>
          </div>

          <button
            onClick={removeResume}
            className="text-red-500 hover:text-red-700 font-medium"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
