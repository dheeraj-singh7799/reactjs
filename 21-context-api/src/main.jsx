import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeContext from './Context/ThemeContext.jsx'
// import  ThemeDataContext  from './Context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>
  <ThemeContext>
    <App />
  </ThemeContext>
)
