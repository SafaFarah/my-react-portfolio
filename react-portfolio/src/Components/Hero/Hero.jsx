import React from 'react'
import './Hero.css'
import profileImage from '../../assets/images/profile-image.svg'

const Hero = () => {
  return (
    <div className='hero'>
      <img src={profileImage} alt='' />
      <h1>I'm <span>Safa Farah</span>, Frontend Developer</h1>
      <p>I'm frontend developer from Sudan, I build responsive web applications using React, JavaScript, HTML, and CSS, with a focus on creating clean and user-friendly interfaces.</p>
      <div className='hero-action'>
        <div className="hero-connect">Connect with me</div>
        <div className="hero-resume">My resume</div>
      </div>
    </div>
  )
}

export default Hero