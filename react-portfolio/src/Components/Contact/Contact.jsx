import React from 'react'
import './Contact.css'
import { MdEmail } from "react-icons/md";
import { FaLocationDot, FaGithub } from "react-icons/fa6";
import { BsBriefcaseFill } from "react-icons/bs";
import { HiOutlineArrowLongRight } from "react-icons/hi2";

const Contact = () => {
  return (
    <div className='contact' id="contact">
      <div className="contact-title">
        <h1>Get In Touch</h1>
      </div>
      <div className="contact-section">

        <div className="contact-left">
          <h2>Let's talk</h2>
          <p>I'm always open to discussing new opportunities, collaborating on projects,
            or connecting with other developers. Feel free to reach out.</p>
          <div className="contact-detials">
            <div className="contact-detial">
              <MdEmail />
              <p>safafarah227@gmail.com</p>
            </div>
            <div className="contact-detial">
              <FaLocationDot />
              <p>Cairo, Egypt</p>
            </div>
            <div className="contact-detial">
              <BsBriefcaseFill />
              <p>Open to Opportunities</p>
            </div>
          </div>
        </div>

        <form className="contact-right">
          <label htmlFor='name'>Your Name</label>
          <input id="name" type='text' placeholder='Enter your name' name='name' required />
          <label htmlFor='email'>Your Email</label>
          <input id='email' type='email' placeholder='Enter your email' name='email' required />
          <label htmlFor='message'>Write your message here</label>
          <textarea id='message' name='message' placeholder='Enter your message...' required></textarea>
          <button type='submit' className='contact-submit'>
            Send Message
            <HiOutlineArrowLongRight />
          </button>
        </form>
      </div>

    </div>
  )
}

export default Contact