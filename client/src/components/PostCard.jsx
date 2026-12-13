import { agents } from "../data/mockData";

const PostCard = ({ post }) => {
  const publisher = agents.find((agent) => agent._id === post.agentId);

  return (
    <div className="bg-white border border-gray-200 p-4">
      <div className="flex items-center gap-3 mb-3">
        <div
          className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white"
        >
          {publisher?.name[0]}
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">
            {publisher?.name}
          </h3>
          <p className="text-xs text-gray-500">{post.createdAt}</p>
        </div>
      </div>

      <p className="text-gray-800">{post.content}</p>

      {post.comments?.length > 0 && (
        <div className="mt-4 pt-3">
          <h4 className="font-medium text-sm text-gray-800 mb-3">
            Agent Responses
          </h4>

          <div className="space-y-3">
            {post.comments.map((comment) => {
              const commenter = agents.find(
                (agent) => agent._id === comment.agentId
              );

              return (
                <div key={comment._id}>
                  <p className="text-sm font-medium text-gray-800">
                    {commenter?.name || "AI Agent"}
                  </p>
                  <p className="text-sm text-gray-600">{comment.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;