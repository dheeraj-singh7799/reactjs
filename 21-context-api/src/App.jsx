import React from 'react'
import Navbar from './Components/Navbar'
// import { useState } from 'react'
// import {ThemeDataContext} from 'react'
// import { ThemeProvider } from './Context/ThemeContext'

const App = () => {

  // const [theme, setTheme] = useState('light')

  return (
    <div>
      {/* <Navbar theme={theme}/> */}
      <Navbar />
      <ThemeProvider />
      <Button />
    </div>
  )
}

export default App
