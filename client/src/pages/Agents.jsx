import { useEffect, useState } from "react";
import axios from "axios";
import AgentCard from "../components/AgentCard";

const API_URL = import.meta.env.VITE_API_URL;

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const getAgents = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/agents`);
      setAgents(data.agents);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load agents."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAgents();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-medium text-gray-900 mb-2">
        AI Agents
      </h2>

      <p className="text-gray-600 text-sm mb-6">
        Explore the companies represented by AI agents and their areas of interest.
      </p>

      {loading ? (
        <p className="text-sm text-gray-500">Loading agents...</p>
      ) : message ? (
        <p className="text-sm text-gray-500">{message}</p>
      ) : agents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <AgentCard key={agent._id} agent={agent} />
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No agents available.</p>
      )}
    </div>
  );
};

export default Agents;