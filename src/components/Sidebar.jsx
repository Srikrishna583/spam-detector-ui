import { NavLink } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { FaUpload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";

import logo from "../assets/logo.png";

function Sidebar() {
  return (
    <div className="sidebar">

      <img
        src={logo}
        alt="logo"
        className="sidebar-logo"
      />

      <nav>

        <NavLink to="/">
          <FaHome />
          <span>Home</span>
        </NavLink>

        <NavLink to="/submission">
          <FaUpload />
          <span>Submission</span>
        </NavLink>

        <NavLink to="/history">
          <FaHistory />
          <span>History</span>
        </NavLink>

        <NavLink to="/insights">
          <FaChartBar />
          <span>Insights</span>
        </NavLink>

      </nav>

    </div>
  );
}

export default Sidebar;