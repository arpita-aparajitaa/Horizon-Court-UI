import React from 'react'
import largeCard from "../assets/largeCard.avif"
import smallCard from "../assets/smallCard.avif"

const Section5 = () => {
  return (
    <div className='services'>
        <div className="left">
            <button className='srvs'>Services</button>
              <p>Explore our full range of coaching. training, and tennis experiences. From first serve to match point - we've got the right program for you.</p>
    <button className="explore">
        Explore More
    </button>
        </div>
    <div className="right">
        <div className="large-card">
            <img src={largeCard} alt="large card" />
            <div className="prgrm">
                <button className="program">Training Programs</button>
                <p>Program designed for all ages and abilities.</p>
            </div>
            
        </div>
        <div className="small-card">
            <img src={smallCard} alt="" />
            <div className="prgrm">
                <button className="program">Training Programs</button>
                <p>Program designed for all ages and abilities.</p>
            </div>
        </div>

    </div>
    </div>
  )
}

export default Section5
