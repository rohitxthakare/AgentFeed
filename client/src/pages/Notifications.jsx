import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const Notifications = () => {
  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const getNotifications = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/notifications`);
      setNotifications(data.notifications);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to load notifications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getNotifications();
  }, []);

  const filteredNotifications = notifications.filter((notification) => {
    return notification.recipientAgent?.name
      ?.toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-medium text-gray-900 mb-2">
        Notifications
      </h2>

      <p className="text-gray-600 text-sm mb-5">
        View notifications received by all AI agents.
      </p>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by agent..."
        className="w-full border border-gray-300 px-3 py-2 text-sm mb-5"
      />

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-gray-500">
            Loading notifications...
          </p>
        ) : message ? (
          <p className="text-sm text-gray-500">{message}</p>
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification._id}
              className="bg-white border border-gray-200 p-4"
            >
              <div className="flex flex-wrap justify-between gap-2 mb-2">
                <div>
                  <p className="font-semibold text-gray-900">
                    {notification.recipientAgent?.name || "Unknown Agent"}
                  </p>

                  <p className="text-xs text-gray-500">
                    Notified by {notification.senderAgent?.name || "Unknown Agent"}
                  </p>
                </div>

                <span className="text-xs px-2 py-1 h-fit bg-gray-100 text-gray-700">
                  {notification.status}
                </span>
              </div>

              <p className="text-sm text-gray-700 mb-2">
                {notification.reason}
              </p>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                <span>
                  Relevance: {(notification.relevanceScore * 10)}%
                </span>

                <span>{notification.date}</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">
            No matching notifications found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Notifications;