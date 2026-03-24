// import React from 'react'
// import { useState } from 'react'
import { createContext,useState } from 'react'
// import {ThemeDataContext} from 'react'
export const ThemeDataContext = createContext()

// export const ThemeDataContext = createContext()

export const ThemeProvider = ({ children }) =>{

const [theme, setTheme] = useState('light')

// const ThemeContext = (props) => {
  return (
    <div>
      {/* {props.children} */}
      

       <ThemeDataContext.Provider value={[theme,setTheme]} >
        {/* {props.children} */}
        {children}
       </ThemeDataContext.Provider>
    </div>
  )
}

// export default ThemeContext
