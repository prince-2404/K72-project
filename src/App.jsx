
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Project from './pages/Project'
import Agence from './pages/Agence'
import FullScreenNav from './component/navbar/FullScreenNav'
import React, { useContext } from "react";
import { NavbarContext } from './component/context/navContext'
import Navbar from './component/navbar/Navbar'




function App() {
   const [navOpen] = useContext(NavbarContext);

  return (
  <div className='overflow-hidden'>
     {!navOpen &&  <Navbar/>}
     {navOpen && <FullScreenNav />}
  
   
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/project' element={<Project/>}/>
      <Route path='/agence' element={<Agence/>}/>
     
    </Routes>
  </div>
  )
}

export default App
