import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
 
        <div className='nav'>
        <h3>Sheryians</h3>
        <div>
          {/* <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a> */}
          
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          <Link to='/contact'>Conatct</Link>
          <Link to='/product'>Product</Link>
        </div>
      </div>
    
  )
}

export default Navbar
