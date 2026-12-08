
import React, { useState, useMemo } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Briefcase,
  MapPin,
  IndianRupee,
  Search,
  Trash2,
  Clock,
  Building2,
  Filter,
  ExternalLink,
  CheckCircle,
} from "lucide-react";

const initialJobs = [
  {
    id: 1,
    title: "React Developer",
    company: "Tech Solutions",
    location: "Mumbai, India",
    salary: "₹4 - 6 LPA",
    type: "Full Time",
    experience: "1-2 Years",
    posted: "2 days ago",
    description:
      "Looking for a React Developer with knowledge of JavaScript, React Hooks, APIs and responsive UI development.",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 2,
    title: "WordPress Developer",
    company: "Digital Agency",
    location: "Pune, India",
    salary: "₹3 - 5 LPA",
    type: "Remote",
    experience: "1-3 Years",
    posted: "1 day ago",
    description:
      "Develop and maintain WordPress websites using Elementor, PHP, HTML, CSS and JavaScript.",
    skills: ["WordPress", "PHP", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Creative Web Studio",
    location: "Bangalore, India",
    salary: "₹5 - 7 LPA",
    type: "Full Time",
    experience: "2-3 Years",
    posted: "3 days ago",
    description:
      "Build modern and responsive web applications with reusable frontend components.",
    skills: ["React", "Tailwind CSS", "JavaScript"],
  },
  {
    id: 4,
    title: "UI Developer",
    company: "Pixel Technologies",
    location: "Mumbai, India",
    salary: "₹3 - 4 LPA",
    type: "Part Time",
    experience: "Fresher",
    posted: "5 days ago",
    description:
      "Create clean and user-friendly interfaces using HTML, CSS and modern frontend technologies.",
    skills: ["HTML", "CSS", "Bootstrap", "Figma"],
  },
];

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([1, 2]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [notification, setNotification] = useState("");

  const availableJobs = initialJobs;

  const savedJobDetails = useMemo(() => {
    return availableJobs.filter((job) => savedJobs.includes(job.id));
  }, [savedJobs]);

  const filteredJobs = useMemo(() => {
    return savedJobDetails.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesType =
        selectedType === "All" || job.type === selectedType;

      return matchesSearch && matchesType;
    });
  }, [savedJobDetails, searchTerm, selectedType]);

  const showNotification = (message) => {
    setNotification(message);

    setTimeout(() => {
      setNotification("");
    }, 2500);
  };

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs((previous) =>
        previous.filter((id) => id !== jobId)
      );

      showNotification("Job removed from saved list");
    } else {
      setSavedJobs((previous) => [...previous, jobId]);

      showNotification("Job saved successfully!");
    }
  };

  const removeJob = (jobId) => {
    setSavedJobs((previous) =>
      previous.filter((id) => id !== jobId)
    );

    showNotification("Saved job deleted successfully");
  };

  const clearAllJobs = () => {
    setSavedJobs([]);
    showNotification("All saved jobs have been removed");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">

      {/* Notification */}
      {notification && (
        <div className="fixed right-5 top-5 z-50 flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm text-white shadow-xl">
          <CheckCircle size={18} className="text-green-400" />
          {notification}
        </div>
      )}

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-blue-600">
              <BookmarkCheck size={22} />
              <span className="text-sm font-semibold">
                MY CAREER
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Saved Jobs
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage and track all your bookmarked job opportunities.
            </p>
          </div>

          <button
            onClick={clearAllJobs}
            disabled={savedJobs.length === 0}
            className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={17} />
            Clear All
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Total Saved Jobs
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {savedJobs.length}
                </h2>
              </div>

              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Bookmark size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Full Time Jobs
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {savedJobDetails.filter(
                    (job) => job.type === "Full Time"
                  ).length}
                </h2>
              </div>

              <div className="rounded-xl bg-green-50 p-3 text-green-600">
                <Briefcase size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  Remote Jobs
                </p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {savedJobDetails.filter(
                    (job) => job.type === "Remote"
                  ).length}
                </h2>
              </div>

              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <Building2 size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-4 md:flex-row">

            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search job title, company or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="relative md:w-56">
              <Filter
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Job Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Remote">Remote</option>
                <option value="Part Time">Part Time</option>
              </select>
            </div>
          </div>
        </div>

        {/* Jobs Heading */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-800">
            Your Bookmarked Jobs
          </h2>

          <span className="text-sm text-gray-500">
            {filteredJobs.length} Jobs Found
          </span>
        </div>

        {/* Saved Jobs List */}
        <div className="space-y-4">

          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (

              <div
                key={job.id}
                className="group rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >

                <div className="flex flex-col gap-5 md:flex-row md:items-start">

                  {/* Company Icon */}
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Building2 size={28} />
                  </div>

                  {/* Job Details */}
                  <div className="min-w-0 flex-1">

                    <div className="flex flex-wrap items-start justify-between gap-3">

                      <div>
                        <h3 className="text-lg font-bold text-gray-900 transition group-hover:text-blue-600">
                          {job.title}
                        </h3>

                        <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                          <Building2 size={15} />
                          {job.company}
                        </p>
                      </div>

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        {job.type}
                      </span>
                    </div>

                    {/* Job Information */}
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-500">

                      <span className="flex items-center gap-1.5">
                        <MapPin size={16} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <IndianRupee size={16} />
                        {job.salary}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Clock size={16} />
                        {job.experience}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-6 text-gray-600">
                      {job.description}
                    </p>

                    {/* Skills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex flex-col justify-between gap-4 border-t border-gray-100 pt-4 sm:flex-row sm:items-center">

                      <span className="text-xs text-gray-400">
                        Posted {job.posted}
                      </span>

                      <div className="flex flex-wrap items-center gap-3">

                        <button
                          onClick={() => removeJob(job.id)}
                          className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                          Remove
                        </button>

                        <button
                          onClick={() => toggleSaveJob(job.id)}
                          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          <ExternalLink size={16} />
                          View Job
                        </button>

                      </div>
                    </div>

                  </div>
                </div>
              </div>

            ))
          ) : (

            /* Empty State */
            <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                <Bookmark size={30} />
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                No Saved Jobs Found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                {searchTerm || selectedType !== "All"
                  ? "Try changing your search or filter to find saved jobs."
                  : "You haven't saved any jobs yet. Explore opportunities and bookmark jobs you like."}
              </p>

              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedType("All");
                }}
                className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Reset Filters
              </button>

            </div>
          )}

        </div>

        {/* Bottom Information */}
        <div className="mt-8 rounded-xl bg-blue-50 p-5">
          <div className="flex items-start gap-3">
            <BookmarkCheck className="mt-1 shrink-0 text-blue-600" size={22} />

            <div>
              <h3 className="font-semibold text-gray-800">
                Keep Track of Your Opportunities
              </h3>

              <p className="mt-1 text-sm leading-6 text-gray-600">
                Save interesting jobs, review their requirements and
                organize your job search in one place.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SavedJobs;
