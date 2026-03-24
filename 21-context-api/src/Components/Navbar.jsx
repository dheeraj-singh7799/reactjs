import React from 'react'
import Nav2 from './Nav2'
import { useContext } from 'react'
import { ThemeDataContext } from '../Context/ThemeContext'
// import { useContext } from 'react'
// import { ThemeDataContext } from '../Context/ThemeContext'

const Navbar = () => {

    // const data = useContext(ThemeDataContext)

    // console.log(data);

    const [theme] = useContext(ThemeDataContext)

  return (
    <div className={{theme}}>
      {/* <h2>{data}</h2> */}
      {/* <Nav2 theme={props.theme} /> */}

        <h2>Sheryians</h2>
      

      <Nav2 />
    </div>
  )
}

export default Navbar
