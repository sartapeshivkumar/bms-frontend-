import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-light p-3">
      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/buildings">
            Buildings
          </Link>
        </li>

        <li>
          <Link to="/residents">
            Residents
          </Link>
        </li>

        <li>
          <Link to="/complaints">
            Complaints
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;