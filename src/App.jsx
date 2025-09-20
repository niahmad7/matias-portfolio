import React from 'react';
import './App.css'
import Home from './Components/Home/home'
import Navbar from './Components/Navbar/navbar';
import About from './Components/About/about';
import Services from './Components/Services/services';
import {Route, Routes} from "react-router-dom";

function App() {
  
  return (
    <>
    <Navbar/>
   
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/services' element={<Services/>}/>
  </Routes>
    </>
  )
}

export default App;
