import React from 'react'
import './MyWork.css'
import { myWork } from '../../assets/assets-data'

const MyWork = () => {
  return (
    <div className="my-work"  id="portfolio">
      <div className="my-work-title">
        <h1>My Latest Work</h1>
      </div>
      <div className="my-work-container">
        {myWork.map((work) => (
          <div key={work.id} className="work-card">
            <img src={work.image} alt={work.title} className="work-image" />
            <div className="work-overlay">
              <h3>{work.title}</h3>
              <div className="work-buttons">
                <a href={work.live} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
                <a href={work.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyWork;