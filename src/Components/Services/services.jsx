import React from "react";
import "./services.css";

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-header">
        <span className="services-subtitle">Services</span>
        <h2 className="services-title">
          My Special Service For Your Business <br /> Development
        </h2>
      </div>

      <div className="service-card">
        <div className="service-left">
          <span className="service-number">1</span>
          <div>
            <p className="service-category">SEO Analytics</p>
            <h3 className="service-name">Digital Marketing</h3>
          </div>
        </div>

        <div className="service-description">
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Sunt in culpa qui officia
            deserunt mollit.
          </p>
        </div>

        <div className="service-icon">
        
        </div>
      </div>
    </section>
  );
};

export default Services;
