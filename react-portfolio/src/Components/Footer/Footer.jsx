import React from 'react'
import './Footer.css'
import logo from '../../assets/images/logo.svg'
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";


export const Footer = () => {
  return (
    <footer className='footer'>
      <div className="footer-top">
        <a href="#home">
          <img src={logo} alt="SF Logo" />
        </a>
        <div className='footer-brand'>
          <p>I enjoy building clean, responsive web applications that help me improve my skills and gain practical development experience.
            Currently, I'm strengthening my backend knowledge to become a Full-Stack Developer and build complete web applications from frontend to backend.</p>
          <div className="footer-social">
            <a href="https://github.com/SafaFarah" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/safaalif" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="mailto:safafarah227@gmail.com?subject=Portfolio Inquiry">
              <MdEmail />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className='footer-bottom-left'>© 2026 Safa Farah. All rights reserved.</p>
        <div className="footer-bottom-right">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  )
}
