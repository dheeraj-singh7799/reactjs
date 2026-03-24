import React from 'react'
import Navbar from './Navbar'
import { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'

const Button = () => {

   const [theme,setTheme] =  useContext(ThemeDataContext)

    const chnageTheme = ()=>{
        // console.log('hello');
        setTheme('dark')
    }
  return (
    <div>
     <button onclick={chnageTheme}>Change Theme{theme}</button>
    </div>
  )
}

export default Button
