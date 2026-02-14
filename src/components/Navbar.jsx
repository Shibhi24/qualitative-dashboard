import { NavLink } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import CodeIcon from "@mui/icons-material/Code";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import BarChartIcon from "@mui/icons-material/BarChart";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  return (
    <>
      <div className="mobile-header">
        <MenuIcon onClick={() => setSidebarOpen(!sidebarOpen)} />
        <h3>Qualitative AI</h3>
      </div>

      <div className={sidebarOpen ? "sidebar open" : "sidebar"}>
        <div className="logo">Qualitative AI</div>

        <div className="sidebar-links">
          <NavLink to="/" end>
            <DashboardIcon className="nav-icon" />
            Dashboard
          </NavLink>

          <NavLink to="/import">
            <UploadFileIcon className="nav-icon" />
            Import Data
          </NavLink>

          <NavLink to="/coding">
            <CodeIcon className="nav-icon" />
            Coding
          </NavLink>

          <NavLink to="/compare">
            <CompareArrowsIcon className="nav-icon" />
            Compare
          </NavLink>

          <NavLink to="/visualize">
            <BarChartIcon className="nav-icon" />
            Visualize
          </NavLink>
        </div>
      </div>
    </>
  );
}

export default Navbar;
