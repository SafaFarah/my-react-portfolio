import React from 'react'
import './About.css'

import { FaHtml5, FaJs, FaReact, FaGitAlt, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiMongodb, SiPostgresql } from "react-icons/si";
import { TbApi } from "react-icons/tb";

import ProfileImage from '../../assets/images/profile-image.svg'

const About = () => {
  return (
    <div className='about' id="about">
      <div className='about-title'>
        <h1>About me</h1>
      </div>
      <div className='about-sections'>
        <div className='about-left'>
          <img src={ProfileImage} alt='' />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>I enjoy building web applications that improve my skills and help me gain real-world development experience.</p>
            <p>I'm currently expanding my backend knowledge with Node.js, Express.js, and databases as I work toward becoming a Full-Stack Developer.</p>
          </div>

          <div className="about-skills">
            <div className="about-skill">
              <div className="skill-info">
                <FaHtml5 />
                <p>HTML5 & CSS3</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "95%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <FaJs />
                <p>JavaScript (ES6+)</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "85%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <FaReact />
                <p>React.js</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "85%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <SiTailwindcss />
                <p>Tailwind CSS</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "75%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <FaGitAlt />
                <p>Git & GitHub</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "90%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <TbApi />
                <p>REST APIs</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "80%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <FaNodeJs />
                <p>Node.js & Express.js</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "60%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <SiMongodb />
                <p>MongoDB</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "90%" }}></div>
              </div>
            </div>
            <div className="about-skill">
              <div className="skill-info">
                <SiPostgresql />
                <p>PostgreSQL</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: "50%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About