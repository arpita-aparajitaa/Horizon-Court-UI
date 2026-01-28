import React from 'react'

const Navbar = () => {
  return (
    <div className='nav'>
      <h2 className='logo'>Horizon Courts</h2>

      <ul className='items'>
        <li className='about'>About us</li>
        <li>Services</li>
        <li>Coaches</li>
        <li>Events</li>
        <li>Contacts</li>
      </ul>

    <button className='btn'>Book now <i className="ri-arrow-right-up-long-line"></i></button>
    </div>
  )
}

export default Navbar
