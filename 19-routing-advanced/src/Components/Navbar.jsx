import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center py-4 px-8 bg-cyan-800 justify-between'>
      <h2 className='text-2xl font-bold'>Sheryians</h2>
      <div className='flex gap-10'>
        <Link className='text-lg font-medium' to='/'>Home</Link>
        <Link className='text-lg font-medium' to='/about'>About</Link>
        <Link className='text-lg font-medium' to='/courses'>Courses</Link>
        <Link className='text-lg font-medium' to='/contact'>Contact</Link>
        <Link className='text-lg font-medium' to='/product'>Product</Link>


        {/* <a className='text-lg font-medium' href="/">Home</a>
        <a className='text-lg font-medium' href="/about">About</a>
        <a className='text-lg font-medium' href="/contact">Contact</a>
        <a className='text-lg font-medium' href="/product">Product</a> */}
        {/* <a className='text-lg font-medium' href="/men">Men</a> */}
        {/* <a className='text-lg font-medium' href="/women">Women</a> */}

      </div>
    </div>
  )
}

export default Navbar
