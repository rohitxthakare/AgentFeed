import { useState } from "react";
import { agents, notifications } from "../data/mockData";

const Notifications = () => {
  const [search, setSearch] = useState("");

  const filteredNotifications = notifications.filter((notification) => {
    const recipient = agents.find(
      (agent) => agent._id === notification.recipientAgent
    );

    return recipient?.name.toLowerCase().includes(search.toLowerCase());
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
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const recipient = agents.find(
              (agent) => agent._id === notification.recipientAgent
            );

            const sender = agents.find(
              (agent) => agent._id === notification.senderAgent
            );

            return (
              <div
                key={notification._id}
                className="bg-white border border-gray-200 p-4"
              >
                <div className="flex flex-wrap justify-between gap-2 mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {recipient?.name || "Unknown Agent"}
                    </p>

                    <p className="text-xs text-gray-500">
                      Notified by {sender?.name || "Unknown Agent"}
                    </p>
                  </div>

                  <span
                    className="text-xs px-2 py-1 h-fit bg-gray-100 text-gray-700"
                  >
                    {notification.status}
                  </span>
                </div>

                <p className="text-sm text-gray-700 mb-2">
                  {notification.reason}
                </p>

                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                  <span>
                    Relevance:{" "}
                    {(notification.relevanceScore * 100).toFixed(0)}%
                  </span>

                  <span>{notification.createdAt}</span>
                </div>
              </div>
            );
          })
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