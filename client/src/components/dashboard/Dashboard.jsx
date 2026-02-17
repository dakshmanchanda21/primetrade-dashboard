import Sidebar from "../../components/layout/Sidebar";
import Topbar from "../../components/layout/Topbar";
import ProgressCard from "../../components/dashboard/ProgressCard";
import TimeTracker from "../../components/dashboard/TimeTracker";
import OnboardingPanel from "../../components/dashboard/OnboardingPanel";
import CalendarCard from "../../components/dashboard/CalendarCard";
import DetailSections from "../../components/dashboard/DetailSections";
import "../../styles/dashboard-layout.css";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user")) || { 
    name: "Daksh Manchanda",
    email: "daksh@primetrade.ai"
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar />

      <div className="dashboard-main">
        <Topbar user={user} />

        {/* Welcome Section with Stats - ALL IN ONE LINE */}
        <div className="welcome-section">
          <div className="welcome-header">
            <h1>Welcome in, {user?.name || "User"}</h1>
          </div>

          <div className="stats-bar">
            {/* Left Stats Pills */}
            <div className="stat-pill dark">
              <span>Interviews</span>
              <span>6%</span>
            </div>
            
            <div className="stat-pill yellow">
              <span>Hired</span>
              <span>15%</span>
            </div>
            
            <div className="stat-pill striped">
              <span>Project Time</span>
              <span>60%</span>
            </div>

            {/* Divider */}
            <div className="stat-divider"></div>

            {/* Middle Stat */}
            <div className="stat-pill light">
              <span>Output</span>
              <span>10%</span>
            </div>

            {/* Divider */}
            <div className="stat-divider"></div>

            {/* Right Stats - Employee, Hirings, Projects */}
            <div className="stat-item">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <span className="stat-label">Employee</span>
                <span className="stat-value">78</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">🎯</div>
              <div className="stat-info">
                <span className="stat-label">Hirings</span>
                <span className="stat-value">56</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">📁</div>
              <div className="stat-info">
                <span className="stat-label">Projects</span>
                <span className="stat-value">203</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="dashboard-layout">
          <div className="card-progress">
            <ProgressCard />
          </div>

          <div className="card-timer">
            <TimeTracker />
          </div>

          <div className="card-onboarding">
            <OnboardingPanel />
          </div>

          <div className="card-calendar">
            <CalendarCard />
          </div>
        </div>

        {/* Detail sections that show when sidebar items are clicked */}
        <DetailSections />
      </div>
    </div>
  );
};

export default Dashboard;