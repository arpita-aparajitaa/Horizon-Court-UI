import React from 'react'
import Center from "./Center"
import sectionImage from "../assets/sectionImage.png"

const Section = () => {
  return (
    <div className='section'>
      <img src={sectionImage} alt="section Image" />
      <Center />
    </div>
  )
}

export default Section
