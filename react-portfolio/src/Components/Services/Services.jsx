import React from 'react'
import './Services.css'
import { servicesData } from '../../assets/assets-data'
import { HiOutlineArrowLongRight } from "react-icons/hi2";

export const Services = () => {
  return (
    <div className='services' id="services">
      <div className="services-title">
        <h1>My Services</h1>
      </div>
      <div className="services-container">
        {servicesData.map((services) => (
          <div key={services.id} className="services-format">
            <h3>{services.id}</h3>
            <h2>{services.title}</h2>
            <p>{services.description}</p>
            <div className="services-readmore">
              <p>Read More</p>
              <HiOutlineArrowLongRight />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
