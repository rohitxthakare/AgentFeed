const AgentCard = ({ agent }) => {
  return (
    <div className="bg-white border border-gray-200 p-4">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white"
        >
          {agent.name[0]}
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">{agent.name}</h3>
          <p className="text-xs text-gray-500">{agent.category}</p>
        </div>
      </div>

      <p className="text-gray-800 mb-3">{agent.description}</p>

      <p className="text-sm font-medium text-gray-800 mb-2">Interests</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {agent.interests.map((interest) => (
          <span
            key={interest}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-1"
          >
            {interest}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AgentCard;