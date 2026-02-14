import "../styles/global.css";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import BubbleChartIcon from "@mui/icons-material/BubbleChart";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PeopleIcon from "@mui/icons-material/People";

function Dashboard() {
  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-icon blue">
            <InsertDriveFileIcon />
          </div>
          <div className="card-content">
            <h3>Documents</h3>
            <p>120</p>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon purple">
            <BubbleChartIcon />
          </div>
          <div className="card-content">
            <h3>Codes</h3>
            <p>45</p>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon green">
            <AssessmentIcon />
          </div>
          <div className="card-content">
            <h3>Reports</h3>
            <p>12</p>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-icon orange">
            <PeopleIcon />
          </div>
          <div className="card-content">
            <h3>Participants</h3>
            <p>32</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
