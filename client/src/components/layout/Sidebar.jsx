import { useState } from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const [expandedSections, setExpandedSections] = useState({
    pension: false,
    devices: false,
    compensation: false,
    benefits: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Scroll to a section when clicked
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sidebar glass">
      {/* Logo */}
      <div className="sidebar-logo">
        <h4>Primetrade.ai</h4>
      </div>
      
      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-image">
          <img 
            src="/newpic.jpg" 
            alt="Profile"
            onError={(e) => {
              // Fallback to default image if newpic.jpg doesn't load
              e.target.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop";
            }}
          />
        </div>
        <div className="profile-info">
          <h3>Daksh Manchanda</h3>
          <p className="profile-role">Front-End Developer</p>
        </div>
        <div className="profile-salary">
          <span className="salary-badge">$1,200</span>
        </div>
      </div>

      {/* Expandable Sections */}
      <div className="sidebar-sections">
        {/* Pension Contributions */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => {
              toggleSection('pension');
              scrollToSection('pension-section');
            }}
          >
            <span>Pension contributions</span>
            <svg 
              className={`chevron ${expandedSections.pension ? 'expanded' : ''}`}
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none"
            >
              <path 
                d="M4 6L8 10L12 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {expandedSections.pension && (
            <div className="section-content">
              <div className="pension-item">
                <span>Employee: 5%</span>
                <span className="amount">$60.00</span>
              </div>
              <div className="pension-item">
                <span>Employer: 3%</span>
                <span className="amount">$36.00</span>
              </div>
              <div className="pension-total">
                <span>Total Monthly</span>
                <span className="amount">$96.00</span>
              </div>
            </div>
          )}
        </div>

        {/* Devices */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => toggleSection('devices')}
          >
            <span>Devices</span>
            <svg 
              className={`chevron ${expandedSections.devices ? 'expanded' : ''}`}
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none"
            >
              <path 
                d="M4 6L8 10L12 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {expandedSections.devices && (
            <div className="section-content">
              <div className="device-item">
                <div className="device-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="device-info">
                  <h4>MacBook Air</h4>
                  <p>Version M1</p>
                </div>
                <button className="device-menu">⋮</button>
              </div>
            </div>
          )}
        </div>

        {/* Compensation Summary */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => {
              toggleSection('compensation');
              scrollToSection('compensation-section');
            }}
          >
            <span>Compensation Summary</span>
            <svg 
              className={`chevron ${expandedSections.compensation ? 'expanded' : ''}`}
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none"
            >
              <path 
                d="M4 6L8 10L12 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {expandedSections.compensation && (
            <div className="section-content">
              <div className="compensation-item">
                <span>Base Salary</span>
                <span className="amount">$72,000</span>
              </div>
              <div className="compensation-item">
                <span>Bonus</span>
                <span className="amount">$8,000</span>
              </div>
              <div className="compensation-item">
                <span>Stock Options</span>
                <span className="amount">$5,000</span>
              </div>
              <div className="compensation-total">
                <span>Total Annual</span>
                <span className="amount">$85,000</span>
              </div>
            </div>
          )}
        </div>

        {/* Employee Benefits */}
        <div className="sidebar-section">
          <div 
            className="section-header"
            onClick={() => {
              toggleSection('benefits');
              scrollToSection('benefits-section');
            }}
          >
            <span>Employee Benefits</span>
            <svg 
              className={`chevron ${expandedSections.benefits ? 'expanded' : ''}`}
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none"
            >
              <path 
                d="M4 6L8 10L12 6" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
          {expandedSections.benefits && (
            <div className="section-content">
              <div className="benefit-item">
                <div className="benefit-icon">🏥</div>
                <div className="benefit-details">
                  <h4>Health Insurance</h4>
                  <p>Premium Plan - Full Coverage</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">🦷</div>
                <div className="benefit-details">
                  <h4>Dental Insurance</h4>
                  <p>Standard Plan</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">👁️</div>
                <div className="benefit-details">
                  <h4>Vision Insurance</h4>
                  <p>Basic Plan</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">🏖️</div>
                <div className="benefit-details">
                  <h4>Paid Time Off</h4>
                  <p>20 days annually</p>
                </div>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">🎓</div>
                <div className="benefit-details">
                  <h4>Learning Budget</h4>
                  <p>$2,000 per year</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;