import React from "react";
import "../Navbar/navbar.css";
import logo from '../../assets/images/logo.png'
import {Link} from "react-router-dom";


const Navbar = () => {
  return (
    <div>
      <div className="nav_bar">
        <div className="logo_cont">
          <img src={logo} alt="Matias Logo" />
        </div>
        <ul>
          <li>
            <Link to='/'>HOME</Link>
          </li>
          <li>
            <Link to='/about'>ABOUT</Link>
          </li>
          <li>
            <Link to='/Services'>SERVICES</Link>
          </li>
        </ul>
        <button>Let's Talk</button>
      </div>
    </div>
  );
};

export default Navbar;
