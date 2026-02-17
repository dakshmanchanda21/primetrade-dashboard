import { useState } from "react";
import "./Topbar.css";

const Topbar = ({ user }) => {
  const [activeTab, setActiveTab] = useState("People");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const menuItems = [
    "People",
    "Hiring",
    "Devices",
    "Apps",
    "Salary",
    "Calendar"
  ];

  return (
    <div className="topbar-container glass">
      <div className="topbar-content">
        
        {/* Logo */}
        <div className="topbar-logo">
          <h3>Primetrade.ai</h3>
        </div>

        {/* Navigation */}
        <nav className="topbar-nav">
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${activeTab === item ? "active" : ""}`}
              onClick={() => setActiveTab(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Right Side */}
        <div className="topbar-actions">
          <span className="user-name">
            {user?.name || "Daksh"}
          </span>

          <button 
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
};

export default Topbar;
