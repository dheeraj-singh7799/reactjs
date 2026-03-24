import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import Conatct from './pages/Conatct'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Men from './pages/Men'
import {Route, Routes} from 'react-router-dom'
import Women from './pages/Women'
import Kids from './pages/Kids'
import CourseDetail from './pages/CourseDetail'
import Navbar2 from './Components/Navbar2'


const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Navbar2 />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/courses' element={<Courses/>}/>
          <Route path='/courses/:courseid' element={<CourseDetail/>}/>

          <Route path='/contact' element={<Conatct/>}/>
          <Route path='/product' element={<Product/>}>
          <Route path='men' element={<Men />}/>
          <Route path='women' element={<Women />}/>
          <Route  path='kids' element={<Kids />}/>
          </Route>

          <Route path='/*' element={<NotFound />}/>
        </Routes>
      <Footer />
    </div>
  )
}

export default App
