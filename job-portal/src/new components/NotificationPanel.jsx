
import React, { useState } from "react";

const initialNotifications = [
  {
    id: 1,
    title: "Your application was viewed",
    description: "A recruiter has viewed your job application.",
    category: "Application",
    time: "5 minutes ago",
    icon: "📄",
    isRead: false,
  },
  {
    id: 2,
    title: "New job posted",
    description: "A new React Developer position matches your profile.",
    category: "Jobs",
    time: "20 minutes ago",
    icon: "💼",
    isRead: false,
  },
  {
    id: 3,
    title: "Recruiter sent a message",
    description: "You have received a new message from the hiring team.",
    category: "Messages",
    time: "1 hour ago",
    icon: "✉️",
    isRead: true,
  },
  {
    id: 4,
    title: "Profile update reminder",
    description: "Complete your profile to improve your job visibility.",
    category: "Profile",
    time: "3 hours ago",
    icon: "👤",
    isRead: false,
  },
  {
    id: 5,
    title: "Interview invitation",
    description: "You have been shortlisted for the next interview round.",
    category: "Interview",
    time: "Yesterday",
    icon: "📅",
    isRead: true,
  },
  {
    id: 6,
    title: "Resume downloaded",
    description: "A company recruiter downloaded your resume.",
    category: "Application",
    time: "Yesterday",
    icon: "📥",
    isRead: false,
  },
];

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeFilter, setActiveFilter] = useState("All");

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  const filteredNotifications = notifications.filter(
    (notification) => {
      if (activeFilter === "Unread") {
        return !notification.isRead;
      }

      if (activeFilter === "Read") {
        return notification.isRead;
      }

      return true;
    }
  );

  const markAsRead = (notificationId) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((notification) => ({
        ...notification,
        isRead: true,
      }))
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications((previousNotifications) =>
      previousNotifications.filter(
        (notification) => notification.id !== notificationId
      )
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <section className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Notifications
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            You have {unreadCount} unread notifications.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="px-4 py-2 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 disabled:opacity-50"
          >
            Mark all as read
          </button>

          <button
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
            className="px-4 py-2 text-sm rounded-lg bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50"
          >
            Clear all
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="flex gap-3 px-6 py-4 border-b">
        {["All", "Unread", "Read"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="divide-y divide-gray-100">

        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <article
              key={notification.id}
              className={`flex items-start gap-4 p-5 transition hover:bg-gray-50 ${
                !notification.isRead ? "bg-blue-50/40" : ""
              }`}
            >
              {/* Notification Icon */}
              <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-gray-100 text-2xl">
                {notification.icon}
              </div>

              {/* Notification Details */}
              <div className="flex-1 min-w-0">

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-gray-800">
                    {notification.title}
                  </h3>

                  {!notification.isRead && (
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                  )}
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  {notification.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                    {notification.category}
                  </span>

                  <span className="text-xs text-gray-400">
                    {notification.time}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-3">
                  {!notification.isRead && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Mark as read
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteNotification(notification.id)
                    }
                    className="text-xs font-semibold text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="text-center py-12 px-6">
            <div className="text-5xl mb-3">🔔</div>

            <h3 className="text-lg font-semibold text-gray-700">
              No notifications found
            </h3>

            <p className="text-sm text-gray-400 mt-2">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        )}

      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t">
        <p className="text-center text-xs text-gray-500">
          Showing {filteredNotifications.length} of {notifications.length} notifications
        </p>
      </div>

    </section>
  );
};

export default NotificationPanel;
