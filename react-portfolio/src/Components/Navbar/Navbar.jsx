import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/images/logo.svg'

const Navbar = () => {

  const [menu, setMenu] = useState("home")
  return (
    <div className='navbar'>
      <img className='logo' src={logo} alt='' />
      <ul className="nav-menu">
        <li>
          <a
            href="#home"
            className={menu === "home" ? "active" : ""}
            onClick={() => setMenu("home")}
          >
            Home</a>
        </li>
        <li>
          <a
            href="#about"
            className={menu === "about" ? "active" : ""}
            onClick={() => setMenu("about")}
          >
            About Me</a>
        </li>
        <a
          href="#services"
          className={menu === "services" ? "active" : ""}
          onClick={() => setMenu("services")}
        >
          Services</a>
        <li>
          <a
            href="#portfolio"
            className={menu === "portfolio" ? "active" : ""}
            onClick={() => setMenu("portfolio")}
          >
            Portfolio</a>
        </li>
        <li>
          <a
            href="#contact"
            className={menu === "contact" ? "active" : ""}
            onClick={() => setMenu("contact")}
          >
            Contact</a>
        </li>
      </ul>
      <a href="#contact" className="nav-connect">
        Connect With Me
      </a>
    </div>
  )
}

export default Navbar