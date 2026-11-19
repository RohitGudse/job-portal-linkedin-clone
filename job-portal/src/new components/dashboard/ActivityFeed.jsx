
import React from "react";
import {
  BriefcaseBusiness,
  Building2,
  UserRound,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Applied for React Developer",
    description: "You submitted a new job application.",
    time: "10 minutes ago",
    icon: BriefcaseBusiness,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "New Company Registered",
    description: "A new company joined the platform.",
    time: "1 hour ago",
    icon: Building2,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    title: "Profile Updated",
    description: "Your personal information was updated.",
    time: "Yesterday",
    icon: UserRound,
    color: "bg-purple-100 text-purple-600",
  },
];

const ActivityFeed = () => {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            Activity Feed
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Your recent platform activities
          </p>
        </div>

        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
          {activities.length} Activities
        </span>
      </div>

      {/* Activity List */}
      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 group"
            >
              <div
                className={`p-3 rounded-xl ${activity.color}`}
              >
                <Icon size={20} />
              </div>

              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 text-sm">
                  {activity.title}
                </h3>

                <p className="text-gray-500 text-xs mt-1">
                  {activity.description}
                </p>

                <div className="flex items-center gap-1 mt-2 text-gray-400">
                  <Clock size={13} />
                  <span className="text-xs">
                    {activity.time}
                  </span>
                </div>
              </div>

              <ArrowUpRight
                size={17}
                className="text-gray-300 group-hover:text-blue-500 transition-colors"
              />
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <button className="w-full mt-6 py-3 rounded-lg bg-gray-50 text-blue-600 font-semibold text-sm hover:bg-blue-50 transition">
        View All Activities
      </button>

    </section>
  );
};

export default ActivityFeed;
