import React from "react";
import "./about.css";
import personalThumb from "../../assets/images/personal-infothumb.png";

const About = () => {
  return (
    <>
      <section className="about_section">
        <div>
          <i className="fa-thin fa-star-of-life"></i>
          <h2 className="abt_para">
            I'm David Matias, I'm a Branad & Webflow Designer, Currently
            residing in the lush Victoria Street London, Matias operates
            globally and is ready to take on any design challenge.
          </h2>
        </div>
        <div className="abt_buttons">
          <button className="abt_btn">ABOUT ME</button>
          <button className="abt_btn">EXPERIENCE</button>
          <button className="abt_btn">EDUCATION</button>
          <button className="abt_btn">SKILLS</button>
        </div>
        <div className="persnal_info">
          <div className="img_box">
            <img src={personalThumb} width={400} alt="" />
          </div>
          <div className="right_column">
            <h3>Personal Information</h3>
            <p>
              Neque porro quisquam est, qui dolorem ipsum quia dolor sit
              consectetur, aliquam quaerats voluptatem. Ut enim ad minima
              veniam, exercitationem laboriosam, nisi ut aliquid ex ea autem
              velit esse quam nihil
            </p>
            <div className="contact_info1">
                <div>
                    <h4>Email</h4>
                    <p>matias999@gmail.com</p>
                </div>
                <div>
                    <h4>Phone</h4>
                    <p>+(2) 871 382 023</p>
                </div>
            </div>
            <div className="contact_info2">
                <div>
                    <h4>Email</h4>
                    <p>matias999@gmail.com</p>
                </div>
                <div>
                    <h4>Email</h4>
                    <p>matias999@gmail.com</p>
                </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
