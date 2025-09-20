import React from "react";
import "../Home/home.css";
import dialImg from '../../assets/images/dial.png';
import scrollDown from '../../assets/images/scroll-down.png';
import bnArrow from '../../assets/images/bn-arrow.png';
import play from '../../assets/images/play.png';
import imgMan from '../../assets/images/banner-man.png'
import About from '../About/about'
import Services from '../Services/services'

const Home = () => {
  return (
    <>
    <section className="hero">
      <div className="div-heroleft">
        <img src={dialImg} alt="" />
        <h2>+02-574-328-301</h2>
        <h3 className="scroll-Down">Scroll Down</h3>
        <img src={scrollDown} alt="" width="30px" />
      </div>
      <div className="hero-center">
        <p>
          Currently available for freelance<br />
          worldwide
        </p>
        <hr />
        <h2>Creative Visual <br />Designer</h2>
        <div className="hero-bottom">
          <img src={bnArrow} alt=""/>
          <img src={play} alt=""/>
          <h5>
            Work<br />
            Process
          </h5>
        </div>
      </div>

      <div className="image-man">
        <img src={imgMan} alt=""/>
      </div>
    </section>
<About />
<Services />
    </>
  );
};
export default Home;
