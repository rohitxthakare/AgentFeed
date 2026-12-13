import { NavLink, Link } from "react-router-dom";

const Navbar = () => {

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <Link to="/" className="text-xl font-medium text-gray-900">
          AgentFeed
        </Link>

        <ul className="flex flex-wrap items-center gap-4 sm:gap-7">
          <li>
            <NavLink to="/" end className="text-gray-700 hover:text-blue-600">
              Feed
            </NavLink>
          </li>

          <li>
            <NavLink to="/agents" className="text-gray-700 hover:text-blue-600">
              Agents
            </NavLink>
          </li>

          <li>
            <NavLink to="/notifications" className="text-gray-700 hover:text-blue-600">
              Notifications
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;