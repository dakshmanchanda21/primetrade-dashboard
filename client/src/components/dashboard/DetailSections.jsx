import './DetailSections.css';

const DetailSections = () => {
  return (
    <div className="detail-sections">
      {/* Pension Section */}
      <section id="pension-section" className="detail-section card-box">
        <h2>Pension Contributions</h2>
        <div className="pension-details">
          <div className="detail-grid">
            <div className="detail-card">
              <div className="detail-icon">👤</div>
              <h3>Employee Contribution</h3>
              <p className="detail-percentage">5%</p>
              <p className="detail-amount">$60.00 / month</p>
              <p className="detail-description">
                Your contribution is automatically deducted from your monthly salary
              </p>
            </div>
            
            <div className="detail-card">
              <div className="detail-icon">🏢</div>
              <h3>Employer Contribution</h3>
              <p className="detail-percentage">3%</p>
              <p className="detail-amount">$36.00 / month</p>
              <p className="detail-description">
                Company match to help grow your retirement savings
              </p>
            </div>
            
            <div className="detail-card highlight">
              <div className="detail-icon">💰</div>
              <h3>Total Monthly</h3>
              <p className="detail-percentage">8%</p>
              <p className="detail-amount">$96.00 / month</p>
              <p className="detail-description">
                Combined contributions building your future
              </p>
            </div>
          </div>
          
          <div className="pension-projection">
            <h3>Projected Growth</h3>
            <div className="projection-chart">
              <div className="projection-bar" style={{height: '30%'}}>
                <span>Year 1</span>
                <strong>$1,152</strong>
              </div>
              <div className="projection-bar" style={{height: '50%'}}>
                <span>Year 5</span>
                <strong>$6,240</strong>
              </div>
              <div className="projection-bar" style={{height: '75%'}}>
                <span>Year 10</span>
                <strong>$13,680</strong>
              </div>
              <div className="projection-bar" style={{height: '100%'}}>
                <span>Year 20</span>
                <strong>$32,400</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compensation Section */}
      <section id="compensation-section" className="detail-section card-box">
        <h2>Compensation Summary</h2>
        <div className="compensation-details">
          <div className="compensation-breakdown">
            <div className="comp-item">
              <div className="comp-header">
                <h3>Base Salary</h3>
                <span className="comp-badge primary">Fixed</span>
              </div>
              <p className="comp-amount">$72,000</p>
              <p className="comp-frequency">Annual</p>
              <div className="comp-bar">
                <div className="comp-fill" style={{width: '70%'}}></div>
              </div>
            </div>
            
            <div className="comp-item">
              <div className="comp-header">
                <h3>Performance Bonus</h3>
                <span className="comp-badge variable">Variable</span>
              </div>
              <p className="comp-amount">$8,000</p>
              <p className="comp-frequency">Annual (Target)</p>
              <div className="comp-bar">
                <div className="comp-fill bonus" style={{width: '8%'}}></div>
              </div>
            </div>
            
            <div className="comp-item">
              <div className="comp-header">
                <h3>Stock Options</h3>
                <span className="comp-badge equity">Equity</span>
              </div>
              <p className="comp-amount">$5,000</p>
              <p className="comp-frequency">Vested Value</p>
              <div className="comp-bar">
                <div className="comp-fill equity" style={{width: '5%'}}></div>
              </div>
            </div>
          </div>
          
          <div className="total-compensation">
            <h3>Total Annual Compensation</h3>
            <p className="total-amount">$85,000</p>
            <div className="comp-chart">
              <div className="chart-segment base" style={{width: '84.7%'}} title="Base: $72,000">
                <span>Base</span>
              </div>
              <div className="chart-segment bonus" style={{width: '9.4%'}} title="Bonus: $8,000">
                <span>Bonus</span>
              </div>
              <div className="chart-segment equity" style={{width: '5.9%'}} title="Equity: $5,000">
                <span>Equity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits-section" className="detail-section card-box">
        <h2>Employee Benefits</h2>
        <div className="benefits-details">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">🏥</div>
                <h3>Health Insurance</h3>
              </div>
              <p className="benefit-plan">Premium Plan - Full Coverage</p>
              <ul className="benefit-features">
                <li>✓ $0 Deductible</li>
                <li>✓ 100% Preventive Care</li>
                <li>✓ $10 Copay Specialist</li>
                <li>✓ Family Coverage Available</li>
              </ul>
              <p className="benefit-value">Value: $8,400/year</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">🦷</div>
                <h3>Dental Insurance</h3>
              </div>
              <p className="benefit-plan">Standard Plan</p>
              <ul className="benefit-features">
                <li>✓ 2 Cleanings/Year</li>
                <li>✓ X-rays Covered</li>
                <li>✓ 80% Major Work</li>
                <li>✓ Orthodontics Available</li>
              </ul>
              <p className="benefit-value">Value: $1,200/year</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">👁️</div>
                <h3>Vision Insurance</h3>
              </div>
              <p className="benefit-plan">Basic Plan</p>
              <ul className="benefit-features">
                <li>✓ Annual Eye Exam</li>
                <li>✓ Frames Allowance</li>
                <li>✓ Contact Lens Coverage</li>
                <li>✓ Lens Enhancements</li>
              </ul>
              <p className="benefit-value">Value: $600/year</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">🏖️</div>
                <h3>Paid Time Off</h3>
              </div>
              <p className="benefit-plan">20 Days Annually</p>
              <ul className="benefit-features">
                <li>✓ Flexible Scheduling</li>
                <li>✓ Rollover Available</li>
                <li>✓ 10 Public Holidays</li>
                <li>✓ Sick Leave Separate</li>
              </ul>
              <p className="benefit-value">Value: $5,500/year</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">🎓</div>
                <h3>Learning Budget</h3>
              </div>
              <p className="benefit-plan">$2,000 Per Year</p>
              <ul className="benefit-features">
                <li>✓ Online Courses</li>
                <li>✓ Conferences</li>
                <li>✓ Books & Materials</li>
                <li>✓ Certifications</li>
              </ul>
              <p className="benefit-value">Value: $2,000/year</p>
            </div>
            
            <div className="benefit-card">
              <div className="benefit-header">
                <div className="benefit-icon-large">🏋️</div>
                <h3>Wellness Program</h3>
              </div>
              <p className="benefit-plan">Full Access</p>
              <ul className="benefit-features">
                <li>✓ Gym Membership</li>
                <li>✓ Mental Health Support</li>
                <li>✓ Wellness Workshops</li>
                <li>✓ Health Screenings</li>
              </ul>
              <p className="benefit-value">Value: $1,800/year</p>
            </div>
          </div>
          
          <div className="benefits-total">
            <h3>Total Benefits Package Value</h3>
            <p className="benefits-total-amount">$19,500 / year</p>
            <p className="benefits-note">In addition to your compensation package</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DetailSections;