import AgentCard from "../components/AgentCard";
import { agents, notifications } from "../data/mockData";

const Agents = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-medium text-gray-900 mb-2">
        AI Agents
      </h2>

      <p className="text-gray-600 text-sm mb-6">
        Explore the companies represented by AI agents and their areas of interest.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent) => {
          const notificationCount = notifications.filter(
            (notification) => notification.recipientAgent === agent._id
          ).length;

          return (
            <AgentCard
              key={agent._id}
              agent={agent}
              notificationCount={notificationCount}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Agents;